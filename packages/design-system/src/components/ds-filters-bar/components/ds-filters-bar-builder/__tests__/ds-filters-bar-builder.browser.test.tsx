import { describe, expect, it, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { DsFiltersBar } from '../../../ds-filters-bar';
import type {
	DsFilterCondition,
	DsFilterDocument,
	DsFilterField,
	DsFiltersBarProps,
} from '../../../ds-filters-bar.types';

const FIELDS: ReadonlyArray<DsFilterField> = [
	{
		type: 'compound',
		id: 'input',
		label: 'Input',
		subfields: [
			{
				type: 'text',
				id: 'name',
				label: 'Name',
				operators: [
					{ value: '~', label: 'Contains' },
					{ value: '=', label: 'Equal' },
				],
			},
			{
				type: 'text',
				id: 'vendor',
				label: 'Vendor',
				operators: [
					{ value: '~', label: 'Contains' },
					{ value: '=', label: 'Equal' },
				],
			},
			{ type: 'number', id: 'size', label: 'Size', operators: [{ value: '>', label: 'greater than' }] },
		],
	},
	{ type: 'text', id: 'output', label: 'Output', operators: [{ value: '=', label: 'Equal' }] },
	{
		type: 'enum',
		id: 'status',
		label: 'Status',
		operators: [
			{ value: '=', label: 'equals' },
			{ value: '!=', label: 'not equals', symbol: '≠' },
		],
		options: [
			{ value: 'active', label: 'Active' },
			{ value: 'pending', label: 'Pending' },
		],
	},
	{ type: 'number', id: 'parents', label: 'Parents', operators: [{ value: '>', label: 'greater than' }] },
	{
		type: 'date',
		id: 'lastRun',
		label: 'Last run',
		operators: [{ value: '=', label: 'is' }],
		presets: [{ value: 'today', label: 'Today' }],
	},
];

const INPUT_NAME: DsFilterCondition = {
	kind: 'field',
	id: 'input-1',
	field: 'input',
	subfield: 'name',
	operator: '~',
	value: 'AAA',
};
const STATUS_BOTH: DsFilterCondition = {
	kind: 'field',
	id: 'status-1',
	field: 'status',
	operator: '!=',
	value: ['active', 'pending'],
};
const SEARCH: DsFilterCondition = { kind: 'search', id: 'search-1', text: 'BBB' };

const dialog = () => page.getByRole('dialog', { name: 'Query builder' });
const choice = (name: string) => page.getByRole('button', { name, exact: true });
const field = () => page.getByRole('textbox', { name: 'Search field' });
const valueInput = () => page.getByRole('textbox', { name: 'Value' });
const addFilterButton = () => page.getByRole('button', { name: 'Add filter', exact: true });
// A chip's own name is its field path; the operator and remove buttons inside it have their own.
const chip = (label: string) => page.getByRole('button', { name: label, exact: true });
const removeButton = (description: string) =>
	page.getByRole('button', { name: `Remove filter: ${description}`, exact: true });
const pathSegment = (text: string) => dialog().getByText(text, { exact: true });
const viewItem = (name: string) => page.getByRole('radio', { name, exact: true });

// Ark renders the radio as a visually hidden input outside the viewport, so fire a native click
// on the element directly instead of a Playwright pointer click.
const selectView = async (name: string) => {
	await expect.element(viewItem(name)).toBeInTheDocument();
	(viewItem(name).element() as HTMLElement).click();
};

const conditions = (...items: DsFilterCondition[]): DsFilterDocument => ({ conditions: items });

const Harness = (props: DsFiltersBarProps) => (
	<DsFiltersBar
		fields={FIELDS}
		defaultExpanded
		defaultView="builder"
		slotProps={{ builder: { suggestedFields: ['input', 'status'] } }}
		{...props}
	/>
);

describe('DsFiltersBar builder view', () => {
	it('shows the add button and the field chips without opening the dialog when switched to', async () => {
		const onViewChange = vi.fn();

		await page.render(
			<Harness
				defaultView="filters"
				defaultValue={conditions(INPUT_NAME, SEARCH)}
				onViewChange={onViewChange}
			/>,
		);

		await selectView('Query builder');

		await expect.element(viewItem('Query builder')).toBeChecked();
		expect(onViewChange).toHaveBeenCalledExactlyOnceWith('builder');
		await expect.element(dialog()).not.toBeInTheDocument();
		await expect.element(addFilterButton()).toBeVisible();
		await expect.element(chip('Input › Name').getByText('AAA', { exact: true })).toBeVisible();
		await expect.element(removeButton('BBB')).not.toBeInTheDocument();
		await expect.element(page.getByRole('textbox', { name: 'Search' })).toHaveValue('BBB');
	});

	it('removes a condition with its chip remove button', async () => {
		const onValueChange = vi.fn();

		await page.render(
			<Harness defaultValue={conditions(INPUT_NAME, STATUS_BOTH)} onValueChange={onValueChange} />,
		);

		await removeButton('Input Name Contains AAA').click();

		expect(onValueChange).toHaveBeenCalledExactlyOnceWith(conditions(STATUS_BOTH));
		await expect.element(chip('Input › Name')).not.toBeInTheDocument();
	});

	it('switches a chip operator in place', async () => {
		const onValueChange = vi.fn();

		await page.render(<Harness defaultValue={conditions(STATUS_BOTH)} onValueChange={onValueChange} />);

		await page.getByRole('button', { name: 'Status operator', exact: true }).click();
		await page.getByRole('menuitem', { name: '= (equals)', exact: true }).click();

		expect(onValueChange).toHaveBeenCalledExactlyOnceWith(conditions({ ...STATUS_BOTH, operator: '=' }));
		await expect.element(dialog()).not.toBeInTheDocument();
	});
});

describe('DsFiltersBar builder adding a condition', () => {
	it('opens an empty dialog from the add button, offering suggested fields and searching the others', async () => {
		await page.render(<Harness defaultValue={conditions(INPUT_NAME)} />);

		await addFilterButton().click();

		await expect.element(dialog()).toBeVisible();
		await expect.element(page.getByRole('button', { name: 'Clear selection' })).not.toBeInTheDocument();
		await expect.element(choice('Input')).toBeVisible();
		await expect.element(choice('Status')).toBeVisible();
		await expect.element(choice('Output')).not.toBeInTheDocument();

		await field().fill('out');

		await expect.element(choice('Output')).toBeVisible();
		await expect.element(choice('Input')).not.toBeInTheDocument();
	});

	it.each([
		{ suggestedFields: ['status', 'input'], offered: ['Status', 'Input'] },
		{ suggestedFields: undefined, offered: ['Input', 'Output', 'Status', 'Parents', 'Last run'] },
	])('offers $offered first for suggestedFields $suggestedFields', async ({ suggestedFields, offered }) => {
		await page.render(<Harness slotProps={{ builder: { suggestedFields } }} />);

		await addFilterButton().click();

		const choices = page.getByRole('group', { name: 'Select a field' }).getByRole('button').elements();

		expect(choices.map((element) => element.textContent)).toEqual(offered);
	});

	it('adds a compound condition as a chip and closes, staying in the builder view', async () => {
		const onValueChange = vi.fn();
		const onViewChange = vi.fn();

		await page.render(
			<Harness defaultValue={conditions(SEARCH)} onValueChange={onValueChange} onViewChange={onViewChange} />,
		);

		await addFilterButton().click();
		await choice('Input').click();
		await choice('Name').click();
		await choice('Contains').click();
		await valueInput().fill('AAA');
		await choice('Save query').click();

		expect(onValueChange).toHaveBeenCalledOnce();
		expect(onValueChange.mock.calls[0]?.[0]).toEqual(
			conditions(
				SEARCH,
				expect.objectContaining({
					kind: 'field',
					field: 'input',
					subfield: 'name',
					operator: '~',
					value: 'AAA',
				}) as DsFilterCondition,
			),
		);
		await expect.element(dialog()).not.toBeInTheDocument();
		await expect.element(chip('Input › Name').getByText('AAA', { exact: true })).toBeVisible();
		await expect.element(viewItem('Query builder')).toBeChecked();
		expect(onViewChange).not.toHaveBeenCalled();
	});

	it('saves an enum option without asking for an operator', async () => {
		const onValueChange = vi.fn();

		await page.render(<Harness onValueChange={onValueChange} />);

		await addFilterButton().click();
		await choice('Status').click();

		await expect.element(choice('equals')).not.toBeInTheDocument();
		await expect.element(page.getByText('Select a value')).toBeVisible();

		await choice('Active').click();
		await choice('Save query').click();

		expect(onValueChange.mock.calls[0]?.[0]).toEqual(
			conditions(
				expect.objectContaining({ field: 'status', operator: '=', value: ['active'] }) as DsFilterCondition,
			),
		);
	});

	it('keeps save disabled until a number is complete, including when submitted with Enter', async () => {
		const onValueChange = vi.fn();

		await page.render(<Harness onValueChange={onValueChange} />);

		await addFilterButton().click();
		await field().fill('parents');
		await userEvent.keyboard('{Enter}');
		await choice('greater than').click();

		await valueInput().fill('12.');
		await expect.element(choice('Save query')).toBeDisabled();

		await valueInput().fill('3');
		await userEvent.keyboard('{Enter}');

		expect(onValueChange.mock.calls[0]?.[0]).toEqual(
			conditions(expect.objectContaining({ field: 'parents', operator: '>', value: 3 }) as DsFilterCondition),
		);
		await expect.element(dialog()).not.toBeInTheDocument();
	});

	it('saves a date preset by its value', async () => {
		const onValueChange = vi.fn();

		await page.render(<Harness onValueChange={onValueChange} />);

		await addFilterButton().click();
		await field().fill('last');
		await choice('Last run').click();
		await choice('is').click();
		await choice('Today').click();

		await expect.element(valueInput()).toHaveValue('Today');
		await choice('Save query').click();

		expect(onValueChange.mock.calls[0]?.[0]).toEqual(
			conditions(
				expect.objectContaining({ field: 'lastRun', operator: '=', value: 'today' }) as DsFilterCondition,
			),
		);
	});
});

describe('DsFiltersBar builder editing a condition', () => {
	it('opens the dialog filled from a field chip and replaces that condition on save', async () => {
		const onValueChange = vi.fn();

		await page.render(
			<Harness defaultValue={conditions(INPUT_NAME, SEARCH)} onValueChange={onValueChange} />,
		);

		// The middle of this chip is its operator menu, so click the label.
		await chip('Input › Name').getByText('Input › Name', { exact: true }).click();

		await expect.element(dialog()).toBeVisible();
		for (const segment of ['Input', 'Name', 'Contains', 'AAA']) {
			await expect.element(pathSegment(segment)).toBeVisible();
		}
		await expect.element(valueInput()).toHaveValue('AAA');

		await valueInput().fill('CCC');
		await choice('Save query').click();

		expect(onValueChange).toHaveBeenCalledExactlyOnceWith(
			conditions({ ...INPUT_NAME, value: 'CCC' }, SEARCH),
		);
		await expect.element(dialog()).not.toBeInTheDocument();
		await expect.element(chip('Input › Name').getByText('CCC', { exact: true })).toBeVisible();
		expect(page.getByRole('button', { name: /^Remove filter: / }).elements()).toHaveLength(1);
	});

	it('opens a chip with several enum values at the value step and replaces it on save', async () => {
		const onValueChange = vi.fn();

		await page.render(<Harness defaultValue={conditions(STATUS_BOTH)} onValueChange={onValueChange} />);

		await chip('Status').click();

		await expect.element(dialog()).toBeVisible();
		await expect.element(page.getByText('Select a value')).toBeVisible();
		await expect.element(pathSegment('Status')).toBeVisible();
		await expect.element(choice('Active')).not.toHaveAttribute('aria-pressed', 'true');
		await expect.element(choice('Save query')).toBeDisabled();

		await choice('Pending').click();
		await choice('Save query').click();

		expect(onValueChange).toHaveBeenCalledExactlyOnceWith(
			conditions({ ...STATUS_BOTH, value: ['pending'], options: [{ value: 'pending', label: 'Pending' }] }),
		);
		await expect.element(dialog()).not.toBeInTheDocument();
		await expect.element(chip('Status').getByText('Pending', { exact: true })).toBeVisible();
		expect(page.getByRole('button', { name: /^Remove filter: / }).elements()).toHaveLength(1);
	});

	it('does not open the dialog from a chip whose field is missing from fields', async () => {
		await page.render(
			<Harness
				defaultValue={conditions({
					kind: 'field',
					id: 'gone-1',
					field: 'owner',
					operator: '=',
					value: ['me'],
				})}
			/>,
		);

		await chip('owner').click();

		await expect.element(dialog()).not.toBeInTheDocument();
	});
});

describe('DsFiltersBar builder changing a step from the path', () => {
	const segmentButton = (name: string) => dialog().getByRole('button', { name, exact: true });
	const caption = (text: string) => dialog().getByText(text, { exact: true });

	const openInputChip = async (onValueChange = vi.fn()) => {
		await page.render(<Harness defaultValue={conditions(INPUT_NAME)} onValueChange={onValueChange} />);
		await chip('Input › Name').getByText('Input › Name', { exact: true }).click();
		await expect.element(dialog()).toBeVisible();

		return onValueChange;
	};

	it('changes the subfield of a chip, keeps the operator and value, and replaces the chip on save', async () => {
		const onValueChange = await openInputChip();

		await segmentButton('Change subfield: Name').click();

		await expect.element(caption('Select a subfield')).toBeVisible();
		await expect.element(segmentButton('Change subfield: Name')).toHaveAttribute('aria-current', 'step');
		await expect.element(choice('Name')).toHaveAttribute('aria-pressed', 'true');

		await choice('Vendor').click();

		await expect.element(segmentButton('Change subfield: Vendor')).not.toHaveAttribute('aria-current');
		await expect.element(segmentButton('Change operator: Contains')).toBeVisible();
		await expect.element(valueInput()).toHaveValue('AAA');

		await choice('Save query').click();

		expect(onValueChange).toHaveBeenCalledExactlyOnceWith(conditions({ ...INPUT_NAME, subfield: 'vendor' }));
		await expect.element(chip('Input › Vendor').getByText('AAA', { exact: true })).toBeVisible();
		expect(page.getByRole('button', { name: /^Remove filter: / }).elements()).toHaveLength(1);
	});

	it('changes the operator and keeps the value', async () => {
		const onValueChange = await openInputChip();

		await segmentButton('Change operator: Contains').click();

		await expect.element(caption('Select an operator')).toBeVisible();

		await choice('Equal').click();

		await expect.element(valueInput()).toHaveValue('AAA');

		await choice('Save query').click();

		expect(onValueChange).toHaveBeenCalledExactlyOnceWith(conditions({ ...INPUT_NAME, operator: '=' }));
	});

	it('drops the operator and value for a subfield of another type', async () => {
		await openInputChip();

		await segmentButton('Change subfield: Name').click();
		await choice('Size').click();

		await expect.element(caption('Select an operator')).toBeVisible();
		await expect.element(pathSegment('AAA')).not.toBeInTheDocument();
		await expect.element(choice('Save query')).toBeDisabled();
	});

	it('starts over from a different top field', async () => {
		const onValueChange = await openInputChip();

		await segmentButton('Change field: Input').click();

		await expect.element(caption('Select a field')).toBeVisible();
		await expect.element(choice('Input')).toHaveAttribute('aria-pressed', 'true');
		await expect.element(choice('Save query')).toBeEnabled();

		await choice('Status').click();

		await expect.element(segmentButton('Change subfield: Name')).not.toBeInTheDocument();
		await expect.element(pathSegment('AAA')).not.toBeInTheDocument();
		await expect.element(caption('Select a value')).toBeVisible();
		await expect.element(choice('Save query')).toBeDisabled();
		expect(onValueChange).not.toHaveBeenCalled();
	});

	it('goes back to the value step with everything kept when the same choice is made', async () => {
		await openInputChip();

		await segmentButton('Change subfield: Name').click();
		await choice('Name').click();

		await expect.element(valueInput()).toHaveValue('AAA');
		await expect.element(segmentButton('Change subfield: Name')).not.toHaveAttribute('aria-current');
	});

	it('reaches the segments with Tab and opens a step with Enter or Space', async () => {
		await openInputChip();

		(segmentButton('Change field: Input').element() as HTMLElement).focus();

		await userEvent.tab();
		await expect.element(segmentButton('Change subfield: Name')).toHaveFocus();
		await userEvent.tab();
		await expect.element(segmentButton('Change operator: Contains')).toHaveFocus();
		await userEvent.tab();
		await expect.element(segmentButton('Clear selection')).toHaveFocus();

		await userEvent.tab({ shift: true });
		await userEvent.keyboard('{Enter}');
		await expect.element(caption('Select an operator')).toBeVisible();

		(segmentButton('Change subfield: Name').element() as HTMLElement).focus();
		await userEvent.keyboard(' ');
		await expect.element(caption('Select a subfield')).toBeVisible();
	});

	it('names the segments through locale.builder', async () => {
		await page.render(
			<Harness
				defaultValue={conditions(INPUT_NAME)}
				locale={{
					builder: {
						changeField: (label) => `Edit ${label}`,
						changeSubfield: (label) => `Edit sub ${label}`,
						changeOperator: (label) => `Edit op ${label}`,
					},
				}}
			/>,
		);
		await chip('Input › Name').getByText('Input › Name', { exact: true }).click();

		for (const name of ['Edit Input', 'Edit sub Name', 'Edit op Contains']) {
			await expect.element(segmentButton(name)).toBeVisible();
		}
	});
});

describe('DsFiltersBar builder closing', () => {
	it.each([
		['the close button', () => choice('Close').click()],
		['Escape', () => userEvent.keyboard('{Escape}')],
	])('closes on %s, staying in the builder view and dropping the draft', async (_name, close) => {
		const onValueChange = vi.fn();
		const onViewChange = vi.fn();

		await page.render(<Harness onValueChange={onValueChange} onViewChange={onViewChange} />);

		await addFilterButton().click();
		await choice('Input').click();
		await expect.element(choice('Name')).toBeVisible();

		await close();

		await expect.element(dialog()).not.toBeInTheDocument();
		await expect.element(viewItem('Query builder')).toBeChecked();
		expect(onViewChange).not.toHaveBeenCalled();
		expect(onValueChange).not.toHaveBeenCalled();

		await addFilterButton().click();

		await expect.element(choice('Input')).toBeVisible();
		await expect.element(choice('Name')).not.toBeInTheDocument();
	});

	it('clears the selection in progress', async () => {
		await page.render(<Harness />);

		await addFilterButton().click();
		await choice('Input').click();
		await page.getByRole('button', { name: 'Clear selection' }).click();

		await expect.element(choice('Name')).not.toBeInTheDocument();
		await expect.element(choice('Input')).toBeVisible();
	});
});

describe('DsFiltersBar builder locale', () => {
	it('words the dialog through locale.builder and the chips through locale.chips', async () => {
		await page.render(
			<Harness
				defaultValue={conditions(STATUS_BOTH)}
				locale={{
					builder: { title: 'Build a condition', save: 'Add condition', close: 'Dismiss' },
					chips: {
						addFilter: 'New condition',
						removeCondition: (condition) => `Drop ${condition}`,
						operator: (fieldLabel) => `Change ${fieldLabel} operator`,
					},
				}}
			/>,
		);

		await expect.element(choice('Drop Status not equals Active, Pending')).toBeVisible();
		await expect.element(choice('Change Status operator')).toBeVisible();

		await choice('New condition').click();

		await expect.element(page.getByRole('dialog', { name: 'Build a condition' })).toBeVisible();
		await expect.element(choice('Add condition')).toBeVisible();
		await expect.element(choice('Dismiss')).toBeVisible();
	});
});
