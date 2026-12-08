import { describe, expect, it, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { DsFiltersBar } from '../index';
import type {
	DsFilterCondition,
	DsFilterDocument,
	DsFilterField,
	DsFilterOption,
	DsFiltersBarProps,
	DsFiltersBarSavedFiltersConfig,
	DsFiltersBarSearchSlotProps,
} from '../ds-filters-bar.types';

const FIELDS: ReadonlyArray<DsFilterField> = [
	{
		type: 'enum',
		id: 'status',
		label: 'Status',
		options: [{ value: 'active', label: 'Active' }],
	},
];

const SCOPES: ReadonlyArray<DsFilterOption> = [
	{ value: 'basic', label: 'Basic' },
	{ value: 'inputs', label: 'Inputs' },
];

const FOO_IN_INPUTS: DsFilterCondition = { kind: 'search', id: 'search-1', text: 'foo', scopes: ['inputs'] };

interface ScopedBarProps extends DsFiltersBarProps {
	search?: DsFiltersBarSearchSlotProps;
}

const ScopedBar = ({ search, ...props }: ScopedBarProps) => (
	<DsFiltersBar
		defaultExpanded
		fields={FIELDS}
		slotProps={{ search: { scopes: SCOPES, ...search } }}
		{...props}
	/>
);

const searchInput = () => page.getByRole('textbox', { name: 'Search' });
const scopeTrigger = (label: string) =>
	page.getByRole('button', { name: `Search in: ${label}`, exact: true });
const scope = (label: string) => page.getByRole('checkbox', { name: label, exact: true });
const clearAll = () => page.getByRole('button', { name: 'Clear all', exact: true });

describe('DsFiltersBar search scopes', () => {
	it('shows the first scope by default and stores the checked scopes with the text', async () => {
		const onValueChange = vi.fn<(value: DsFilterDocument) => void>();

		await page.render(<ScopedBar onValueChange={onValueChange} />);

		await expect.element(scopeTrigger('Basic').getByText('Basic:', { exact: true })).toBeVisible();

		await searchInput().fill('foo');
		await userEvent.keyboard('{Enter}');

		expect(onValueChange).toHaveBeenCalledExactlyOnceWith({
			conditions: [{ kind: 'search', id: expect.any(String) as string, text: 'foo', scopes: ['basic'] }],
		});
	});

	it('shows the scopes of the applied search, joined by +', async () => {
		await page.render(
			<ScopedBar defaultValue={{ conditions: [{ ...FOO_IN_INPUTS, scopes: ['inputs', 'basic'] }] }} />,
		);

		await expect
			.element(scopeTrigger('Basic + Inputs').getByText('Basic + Inputs:', { exact: true }))
			.toBeVisible();
	});

	it('leaves a search without scopes plain', async () => {
		const onValueChange = vi.fn<(value: DsFilterDocument) => void>();

		await page.render(<DsFiltersBar defaultExpanded fields={FIELDS} onValueChange={onValueChange} />);

		await searchInput().click();

		await expect.element(page.getByRole('button', { name: /^Search in/ })).not.toBeInTheDocument();
		await expect.element(page.getByRole('checkbox')).not.toBeInTheDocument();

		await userEvent.keyboard('foo{Enter}');

		expect(onValueChange).toHaveBeenCalledExactlyOnceWith({
			conditions: [{ kind: 'search', id: expect.any(String) as string, text: 'foo' }],
		});
	});
});

describe('DsFiltersBar search scope popover', () => {
	it('opens when the empty field gets focus, keeps focus in the input, and closes on the first typed character', async () => {
		await page.render(<ScopedBar />);

		await searchInput().click();

		await expect.element(scope('Basic')).toBeChecked();
		await expect.element(page.getByText('Search in', { exact: true })).toBeVisible();
		await expect.element(searchInput()).toHaveFocus();

		await userEvent.keyboard('f');

		await expect.element(scope('Basic')).not.toBeInTheDocument();
		await expect.element(searchInput()).toHaveValue('f');
	});

	it('stays closed when the field with text gets focus, and opens from the scope trigger', async () => {
		await page.render(<ScopedBar defaultValue={{ conditions: [FOO_IN_INPUTS] }} />);

		await searchInput().click();

		await expect.element(scope('Inputs')).not.toBeInTheDocument();

		await scopeTrigger('Inputs').click();

		await expect.element(scope('Inputs')).toBeChecked();
		await expect.element(searchInput()).toHaveFocus();
	});

	it.each([
		['Escape', '{Escape}'],
		['Tab', '{Tab}'],
	])('closes on %s', async (_key, keys) => {
		await page.render(<ScopedBar />);

		await searchInput().click();
		await expect.element(scope('Basic')).toBeVisible();

		await userEvent.keyboard(keys);

		await expect.element(scope('Basic')).not.toBeInTheDocument();
	});

	it('closes on a click outside', async () => {
		await page.render(
			<>
				<button type="button">Outside</button>
				<ScopedBar />
			</>,
		);

		await searchInput().click();
		await expect.element(scope('Basic')).toBeVisible();

		await page.getByRole('button', { name: 'Outside', exact: true }).click();

		await expect.element(scope('Basic')).not.toBeInTheDocument();
	});

	it('moves focus to the scopes on ArrowDown, and back to the input on Escape', async () => {
		await page.render(<ScopedBar />);

		await searchInput().click();
		await userEvent.keyboard('{ArrowDown}');

		await expect.element(scope('Inputs')).toHaveFocus();

		await userEvent.keyboard('{Escape}');

		await expect.element(scope('Inputs')).not.toBeInTheDocument();
		await expect.element(searchInput()).toHaveFocus();
	});

	it('stretches each scope row to the full width of the list', async () => {
		await page.render(<ScopedBar />);

		await searchInput().click();

		const list = page.getByRole('group', { name: 'Search in' }).element();
		const row = scope('Basic').element().closest('label');

		expect(row?.getBoundingClientRect().width).toBe(list.getBoundingClientRect().width);
	});
});

describe('DsFiltersBar search scope popover, other cases', () => {
	it('opens after the Clear button empties the field', async () => {
		await page.render(<ScopedBar defaultValue={{ conditions: [FOO_IN_INPUTS] }} />);

		await page.getByRole('button', { name: 'Clear search', exact: true }).click();

		await expect.element(scope('Inputs')).toBeChecked();
		await expect.element(searchInput()).toHaveFocus();
	});

	it('stays closed while disabled', async () => {
		await page.render(<ScopedBar search={{ disabled: true }} />);

		await expect.element(scopeTrigger('Basic')).toBeDisabled();

		await scopeTrigger('Basic').click({ force: true });

		await expect.element(scope('Basic')).not.toBeInTheDocument();
	});

	it('takes its strings from locale.search', async () => {
		await page.render(
			<ScopedBar locale={{ search: { scopesCaption: 'Look in', lastScopeHint: 'Keep one' } }} />,
		);

		await page.getByRole('button', { name: 'Look in: Basic', exact: true }).click();

		await expect.element(page.getByRole('group', { name: 'Look in' })).toBeVisible();

		await page.getByText('Basic', { exact: true }).hover();

		await expect.element(page.getByText('Keep one')).toBeVisible();
	});
});

describe('DsFiltersBar search scope changes', () => {
	it('applies a scope change to the applied search at once', async () => {
		const onValueChange = vi.fn<(value: DsFilterDocument) => void>();
		const onScopesChange = vi.fn();

		await page.render(
			<ScopedBar
				defaultValue={{ conditions: [FOO_IN_INPUTS] }}
				search={{ onScopesChange }}
				onValueChange={onValueChange}
			/>,
		);

		await scopeTrigger('Inputs').click();
		await scope('Basic').click();

		expect(onValueChange).toHaveBeenCalledExactlyOnceWith({
			conditions: [{ ...FOO_IN_INPUTS, scopes: ['basic', 'inputs'] }],
		});
		expect(onScopesChange).toHaveBeenCalledExactlyOnceWith(['basic', 'inputs']);
		await expect.element(scopeTrigger('Basic + Inputs')).toBeVisible();
		await expect.element(searchInput()).toHaveFocus();
	});

	it('only reports the scopes while no search is applied', async () => {
		const onValueChange = vi.fn<(value: DsFilterDocument) => void>();
		const onScopesChange = vi.fn();

		await page.render(<ScopedBar search={{ onScopesChange }} onValueChange={onValueChange} />);

		await searchInput().click();
		await scope('Inputs').click();

		expect(onScopesChange).toHaveBeenCalledExactlyOnceWith(['basic', 'inputs']);
		expect(onValueChange).not.toHaveBeenCalled();

		await userEvent.keyboard('foo{Enter}');

		expect(onValueChange).toHaveBeenCalledExactlyOnceWith({
			conditions: [expect.objectContaining({ text: 'foo', scopes: ['basic', 'inputs'] })],
		});
	});

	it('keeps the last checked scope on, with a hint', async () => {
		const onScopesChange = vi.fn();

		await page.render(<ScopedBar search={{ onScopesChange }} />);

		await searchInput().click();

		await expect.element(scope('Basic')).toBeDisabled();
		await expect.element(scope('Inputs')).toBeEnabled();

		await scope('Basic').click({ force: true });

		await expect.element(scope('Basic')).toBeChecked();
		expect(onScopesChange).not.toHaveBeenCalled();

		await page.getByText('Basic', { exact: true }).hover();

		await expect.element(page.getByText('At least one scope stays on')).toBeVisible();
	});

	it('keeps the scopes of a cleared search', async () => {
		const onScopesChange = vi.fn();

		await page.render(
			<ScopedBar defaultValue={{ conditions: [FOO_IN_INPUTS] }} search={{ onScopesChange }} />,
		);

		await page.getByRole('button', { name: 'Clear search', exact: true }).click();

		await expect.element(scopeTrigger('Inputs')).toBeVisible();
		expect(onScopesChange).not.toHaveBeenCalled();
	});

	it('clears the text and checks the default scopes again on Clear all', async () => {
		const onValueChange = vi.fn<(value: DsFilterDocument) => void>();
		const onScopesChange = vi.fn();

		await page.render(
			<ScopedBar
				defaultValue={{ conditions: [FOO_IN_INPUTS] }}
				search={{ defaultScopes: ['basic'], onScopesChange }}
				onValueChange={onValueChange}
			/>,
		);

		await clearAll().click();

		expect(onValueChange).toHaveBeenCalledExactlyOnceWith({ conditions: [] });
		expect(onScopesChange).toHaveBeenCalledExactlyOnceWith(['basic']);
		await expect.element(searchInput()).toHaveValue('');
		await expect.element(scopeTrigger('Basic')).toBeVisible();
	});
});

describe('DsFiltersBar search scopes in saved filters', () => {
	const savedFilters: DsFiltersBarSavedFiltersConfig = {
		items: [{ id: 'inputs', name: 'In inputs', document: { conditions: [FOO_IN_INPUTS] } }],
		onSaveAs: () => 'new',
		onUpdate: () => undefined,
		onRename: () => undefined,
		onDelete: () => undefined,
	};

	it('restores the text and the scopes, and marks the filter dirty once the scopes change', async () => {
		const onScopesChange = vi.fn();

		await page.render(<ScopedBar savedFilters={savedFilters} search={{ onScopesChange }} />);

		await page.getByRole('button', { name: 'Saved filters', exact: true }).click();
		await page
			.getByRole('dialog', { name: 'Saved filters' })
			.getByRole('button', { name: 'bookmark In inputs' })
			.click();

		await expect.element(searchInput()).toHaveValue('foo');
		await expect.element(scopeTrigger('Inputs')).toBeVisible();
		expect(onScopesChange).toHaveBeenCalledExactlyOnceWith(['inputs']);

		await scopeTrigger('Inputs').click();
		await scope('Basic').click();

		await expect
			.element(page.getByRole('button', { name: 'In inputs, Unsaved changes', exact: true }))
			.toBeVisible();
	});
});
