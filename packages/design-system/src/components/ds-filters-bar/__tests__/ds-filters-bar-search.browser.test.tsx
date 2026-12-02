import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { DsFiltersBar } from '../index';
import type {
	DsFilterCondition,
	DsFilterDocument,
	DsFilterField,
	DsFiltersBarProps,
} from '../ds-filters-bar.types';

const FIELDS: ReadonlyArray<DsFilterField> = [
	{
		type: 'enum',
		id: 'status',
		label: 'Status',
		operators: [{ value: '=', label: 'equals' }],
		options: [
			{ value: 'active', label: 'Active' },
			{ value: 'pending', label: 'Pending' },
		],
	},
];

const AAA: DsFilterCondition = { kind: 'search', id: 'search-1', text: 'AAA' };
const STATUS_ACTIVE: DsFilterCondition = {
	kind: 'field',
	id: 'status-1',
	field: 'status',
	operator: '=',
	value: ['active'],
};

const withAAA: DsFilterDocument = { conditions: [AAA] };

const SearchBar = (props: DsFiltersBarProps) => <DsFiltersBar defaultExpanded fields={FIELDS} {...props} />;

const searchInput = (name = 'Search') => page.getByRole('textbox', { name });
const clearButton = (name = 'Clear search') => page.getByRole('button', { name, exact: true });
const chip = (text: string) => page.getByRole('button', { name: text, exact: true });
const removeChip = (text: string) =>
	page.getByRole('button', { name: `Remove filter: ${text}`, exact: true });

const applyButton = () => page.getByRole('button', { name: 'Apply search', exact: true });

const submit = async (text: string) => {
	await searchInput().fill(text);
	await userEvent.keyboard('{Enter}');
};

describe('DsFiltersBar search applied value', () => {
	it('applies the trimmed text on Enter as the one search condition and keeps it in the field', async () => {
		const onValueChange = vi.fn<(value: DsFilterDocument) => void>();

		await page.render(<SearchBar onValueChange={onValueChange} />);

		await submit('  AAA  ');

		expect(onValueChange).toHaveBeenCalledExactlyOnceWith({
			conditions: [{ kind: 'search', id: expect.any(String) as string, text: 'AAA' }],
		});
		await expect.element(searchInput()).toHaveValue('AAA');
		await expect.element(chip('AAA')).not.toBeInTheDocument();
	});

	it('changes nothing while typing, and applies with the Apply button', async () => {
		const onValueChange = vi.fn<(value: DsFilterDocument) => void>();

		await page.render(<SearchBar onValueChange={onValueChange} />);

		await expect.element(applyButton()).not.toBeInTheDocument();

		await searchInput().fill('AAA');

		expect(onValueChange).not.toHaveBeenCalled();

		await applyButton().click();

		expect(onValueChange).toHaveBeenCalledExactlyOnceWith({
			conditions: [expect.objectContaining({ kind: 'search', text: 'AAA' })],
		});
		await expect.element(applyButton()).not.toBeInTheDocument();
	});

	it('applies nothing when the field loses focus', async () => {
		const onValueChange = vi.fn<(value: DsFilterDocument) => void>();

		await page.render(<SearchBar onValueChange={onValueChange} />);

		await searchInput().fill('AAA');
		await userEvent.tab();

		expect(onValueChange).not.toHaveBeenCalled();
		await expect.element(searchInput()).toHaveValue('AAA');
		await expect.element(applyButton()).toBeVisible();
	});

	it('replaces the applied search in place instead of adding another', async () => {
		const onValueChange = vi.fn<(value: DsFilterDocument) => void>();

		await page.render(
			<SearchBar defaultValue={{ conditions: [AAA, STATUS_ACTIVE] }} onValueChange={onValueChange} />,
		);

		await expect.element(searchInput()).toHaveValue('AAA');

		await submit('BBB');

		expect(onValueChange).toHaveBeenCalledExactlyOnceWith({
			conditions: [{ ...AAA, text: 'BBB' }, STATUS_ACTIVE],
		});
	});

	it('does nothing when the text is already applied, or blank with no search', async () => {
		const onValueChange = vi.fn<(value: DsFilterDocument) => void>();

		const { rerender } = await page.render(
			<SearchBar defaultValue={withAAA} onValueChange={onValueChange} />,
		);

		await submit('AAA ');

		await rerender(<SearchBar key="empty" onValueChange={onValueChange} />);
		await submit('   ');

		expect(onValueChange).not.toHaveBeenCalled();
	});

	it('shows no search chip', async () => {
		await page.render(<SearchBar defaultValue={withAAA} />);

		await expect.element(searchInput()).toHaveValue('AAA');
		await expect.element(chip('AAA')).not.toBeInTheDocument();
		await expect.element(removeChip('AAA')).not.toBeInTheDocument();
	});

	it('shows the applied text again when the search changes elsewhere', async () => {
		const onValueChange = vi.fn<(value: DsFilterDocument) => void>();
		const { rerender } = await page.render(<SearchBar value={withAAA} onValueChange={onValueChange} />);

		await searchInput().fill('draft');
		await rerender(
			<SearchBar value={{ conditions: [{ ...AAA, text: 'BBB' }] }} onValueChange={onValueChange} />,
		);

		await expect.element(searchInput()).toHaveValue('BBB');
		await expect.element(applyButton()).not.toBeInTheDocument();
	});
});

describe('DsFiltersBar search field after other changes', () => {
	const clearAll = () => page.getByRole('button', { name: 'Clear all', exact: true });

	it('empties typed text on Clear all, even with no search applied', async () => {
		await page.render(<SearchBar defaultValue={{ conditions: [STATUS_ACTIVE] }} />);

		await searchInput().fill('draft');
		await clearAll().click();

		await expect.element(searchInput()).toHaveValue('');
		await expect.element(applyButton()).not.toBeInTheDocument();
	});

	it('shows the text of a loaded saved filter, then nothing after Clear all', async () => {
		await page.render(
			<SearchBar
				savedFilters={{
					items: [{ id: 'saved', name: 'Saved', document: withAAA }],
					onSaveAs: () => 'new',
					onUpdate: () => undefined,
					onRename: () => undefined,
					onDelete: () => undefined,
				}}
			/>,
		);

		await searchInput().fill('draft');
		await page.getByRole('button', { name: 'Saved filters', exact: true }).click();
		await page.getByRole('button', { name: 'bookmark Saved' }).click();

		await expect.element(searchInput()).toHaveValue('AAA');

		await clearAll().click();

		await expect.element(searchInput()).toHaveValue('');
	});

	it('reports the emptied field to a controlled slotProps.search.value on Clear all', async () => {
		const onSearchChange = vi.fn();

		const ControlledSearchBar = () => {
			const [value, setValue] = useState('');

			return (
				<SearchBar
					slotProps={{
						search: {
							value,
							onValueChange: (next) => {
								onSearchChange(next);
								setValue(next);
							},
						},
					}}
				/>
			);
		};

		await page.render(<ControlledSearchBar />);

		await submit('AAA');
		await clearAll().click();

		expect(onSearchChange).toHaveBeenLastCalledWith('');
		await expect.element(searchInput()).toHaveValue('');
	});

	it('keeps the applied text over slotProps.search.defaultValue after collapsing and expanding', async () => {
		await page.render(<SearchBar slotProps={{ search: { defaultValue: 'AA' } }} />);

		await submit('BBB');
		await page.getByRole('button', { name: 'Hide filters', exact: true }).click();
		await page.getByRole('button', { name: 'Show filters', exact: true }).click();

		await expect.element(searchInput()).toHaveValue('BBB');
		await expect.element(applyButton()).not.toBeInTheDocument();
	});
});

describe('DsFiltersBar search clear button', () => {
	it('shows only while the field has text, and clears the search and refocuses the input', async () => {
		const onValueChange = vi.fn<(value: DsFilterDocument) => void>();

		await page.render(
			<SearchBar defaultValue={{ conditions: [AAA, STATUS_ACTIVE] }} onValueChange={onValueChange} />,
		);

		await clearButton().click();

		expect(onValueChange).toHaveBeenCalledExactlyOnceWith({ conditions: [STATUS_ACTIVE] });
		await expect.element(searchInput()).toHaveValue('');
		await expect.element(searchInput()).toHaveFocus();
		await expect.element(clearButton()).not.toBeInTheDocument();
	});

	it('only empties the field while nothing is applied', async () => {
		const onValueChange = vi.fn<(value: DsFilterDocument) => void>();

		await page.render(<SearchBar onValueChange={onValueChange} />);

		await searchInput().fill('draft');
		await clearButton().click();

		expect(onValueChange).not.toHaveBeenCalled();
		await expect.element(searchInput()).toHaveValue('');
	});
});

describe('DsFiltersBar search `/` shortcut', () => {
	it('focuses the input without typing the slash', async () => {
		await page.render(<SearchBar />);

		await userEvent.keyboard('/');

		await expect.element(searchInput()).toHaveFocus();
		await expect.element(searchInput()).toHaveValue('');
	});

	it('leaves the slash to another text field', async () => {
		await page.render(
			<>
				<input aria-label="Other" />
				<SearchBar />
			</>,
		);

		const other = page.getByRole('textbox', { name: 'Other' });

		await other.click();
		await userEvent.keyboard('/');

		await expect.element(other).toHaveValue('/');
		await expect.element(searchInput()).not.toHaveFocus();
	});

	it('ignores the slash inside a dialog', async () => {
		await page.render(
			<>
				<div role="dialog" aria-label="Help">
					<button type="button">Got it</button>
				</div>
				<SearchBar />
			</>,
		);

		await page.getByRole('button', { name: 'Got it', exact: true }).click();
		await userEvent.keyboard('/');

		await expect.element(searchInput()).not.toHaveFocus();
	});

	it('ignores the slash with a modifier key', async () => {
		await page.render(<SearchBar />);

		await userEvent.keyboard('{Control>}/{/Control}');

		await expect.element(searchInput()).not.toHaveFocus();
	});

	it('does nothing while disabled', async () => {
		await page.render(<SearchBar slotProps={{ search: { disabled: true } }} />);

		await userEvent.keyboard('/');

		await expect.element(searchInput()).not.toHaveFocus();
	});
});

describe('DsFiltersBar search disabled', () => {
	it('is disabled by slotProps.search.disabled', async () => {
		await page.render(<SearchBar slotProps={{ search: { disabled: true } }} />);

		await expect.element(searchInput()).toBeDisabled();
	});
});

describe('DsFiltersBar search typed text', () => {
	it('starts from slotProps.search.defaultValue while uncontrolled and reports changes', async () => {
		const onSearchChange = vi.fn();

		await page.render(
			<SearchBar slotProps={{ search: { defaultValue: 'AA', onValueChange: onSearchChange } }} />,
		);

		await expect.element(searchInput()).toHaveValue('AA');
		await expect.element(applyButton()).toBeVisible();

		await searchInput().click();
		await userEvent.keyboard('{End}A');

		expect(onSearchChange).toHaveBeenLastCalledWith('AAA');
	});

	it('follows slotProps.search.value while controlled, and reports the applied text', async () => {
		const onSearchChange = vi.fn();
		const onValueChange = vi.fn<(value: DsFilterDocument) => void>();

		const ControlledSearchBar = () => {
			const [value, setValue] = useState('');

			return (
				<SearchBar
					onValueChange={onValueChange}
					slotProps={{
						search: {
							value,
							onValueChange: (next) => {
								onSearchChange(next);
								setValue(next.toUpperCase());
							},
						},
					}}
				/>
			);
		};

		await page.render(<ControlledSearchBar />);

		await searchInput().fill('aaa ');
		await expect.element(searchInput()).toHaveValue('AAA ');

		await userEvent.keyboard('{Enter}');

		expect(onSearchChange).toHaveBeenLastCalledWith('AAA');
		expect(onValueChange).toHaveBeenLastCalledWith({
			conditions: [expect.objectContaining({ kind: 'search', text: 'AAA' })],
		});
	});
});

describe('DsFiltersBar search with applyMode change', () => {
	const SHORT_DELAY = 50;
	const LONG_DELAY = 60_000;

	it('applies the trimmed text once the user stops typing, with no Apply button', async () => {
		const onValueChange = vi.fn<(value: DsFilterDocument) => void>();

		await page.render(
			<SearchBar
				slotProps={{ search: { applyMode: 'change', applyDelay: SHORT_DELAY } }}
				onValueChange={onValueChange}
			/>,
		);

		await searchInput().fill(' AAA');

		await expect.element(applyButton()).not.toBeInTheDocument();
		await expect
			.poll(() => onValueChange.mock.lastCall?.[0])
			.toEqual({ conditions: [expect.objectContaining({ kind: 'search', text: 'AAA' })] });
		expect(onValueChange).toHaveBeenCalledOnce();
	});

	it('applies only the last text while the user keeps typing', async () => {
		const onValueChange = vi.fn<(value: DsFilterDocument) => void>();

		await page.render(
			<SearchBar
				slotProps={{ search: { applyMode: 'change', applyDelay: SHORT_DELAY * 4 } }}
				onValueChange={onValueChange}
			/>,
		);

		await searchInput().click();
		await userEvent.keyboard('A');
		await userEvent.keyboard('B');
		await userEvent.keyboard('C');

		await expect.poll(() => onValueChange.mock.calls.length).toBe(1);
		expect(onValueChange).toHaveBeenCalledWith({
			conditions: [expect.objectContaining({ kind: 'search', text: 'ABC' })],
		});
	});

	it('keeps a typed space when the text applies during a pause', async () => {
		const onValueChange = vi.fn<(value: DsFilterDocument) => void>();

		await page.render(
			<SearchBar
				slotProps={{ search: { applyMode: 'change', applyDelay: SHORT_DELAY } }}
				onValueChange={onValueChange}
			/>,
		);

		await searchInput().fill('foo ');
		await expect.poll(() => onValueChange.mock.calls.length).toBe(1);
		await userEvent.keyboard('bar');

		await expect.element(searchInput()).toHaveValue('foo bar');
		await expect
			.poll(() => onValueChange.mock.lastCall?.[0])
			.toEqual({ conditions: [expect.objectContaining({ kind: 'search', text: 'foo bar' })] });
	});

	it('applies at once on Enter, without waiting for the delay', async () => {
		const onValueChange = vi.fn<(value: DsFilterDocument) => void>();

		await page.render(
			<SearchBar
				slotProps={{ search: { applyMode: 'change', applyDelay: LONG_DELAY } }}
				onValueChange={onValueChange}
			/>,
		);

		await submit('AAA');

		expect(onValueChange).toHaveBeenCalledExactlyOnceWith({
			conditions: [expect.objectContaining({ kind: 'search', text: 'AAA' })],
		});
	});
});

describe('DsFiltersBar search locale', () => {
	it('takes its strings from locale.search', async () => {
		await page.render(
			<SearchBar
				locale={{
					search: { label: 'Find', placeholder: 'Press ‘/’ to find', clear: 'Reset', apply: 'Go' },
				}}
				slotProps={{ search: { defaultValue: 'x' } }}
			/>,
		);

		await expect.element(searchInput('Find')).toHaveAttribute('placeholder', 'Press ‘/’ to find');
		await expect.element(clearButton('Reset')).toBeVisible();
		await expect.element(page.getByRole('button', { name: 'Go', exact: true })).toBeVisible();
	});
});
