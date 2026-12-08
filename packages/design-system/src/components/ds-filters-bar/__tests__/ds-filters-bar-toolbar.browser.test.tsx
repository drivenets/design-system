import { describe, expect, it } from 'vitest';
import { page, type Locator } from 'vitest/browser';
import { DsFiltersBar } from '../index';
import type {
	DsFilterField,
	DsFiltersBarProps,
	DsFiltersBarSavedFiltersConfig,
} from '../ds-filters-bar.types';

const CONTROL_HEIGHT = 28;
const VIEW_SWITCH_HEIGHT = 32;
const LAYOUT_TOLERANCE_PX = 1;

const FIELDS: ReadonlyArray<DsFilterField> = [
	{
		type: 'enum',
		id: 'status',
		label: 'Status',
		options: [
			{ value: 'active', label: 'Active' },
			{ value: 'failed', label: 'Failed' },
		],
	},
];

const CHIP_FIELDS: ReadonlyArray<DsFilterField> = [
	...FIELDS,
	{ type: 'number', id: 'ports', label: 'Ports' },
];

const SAVED_FILTERS: DsFiltersBarSavedFiltersConfig = {
	items: [{ id: 'night', name: 'Night shift', document: { conditions: [] } }],
	onSaveAs: () => 'new',
	onUpdate: () => undefined,
	onRename: () => undefined,
	onDelete: () => undefined,
};

const ToolbarBar = (props: DsFiltersBarProps) => (
	<DsFiltersBar fields={FIELDS} savedFilters={SAVED_FILTERS} {...props} />
);

const region = () => page.getByRole('region', { name: 'Filters' });
const disclosure = () => page.getByRole('button', { name: /^(Show|Hide) filters$/ });
const savedFiltersTrigger = () => page.getByRole('button', { name: 'Saved filters', exact: true });
const searchField = () => page.getByRole('textbox', { name: 'Search' });
const viewSwitch = () => page.getByRole('radiogroup', { name: 'Filter view' });
const addFilterButton = () => page.getByRole('button', { name: 'Add filter', exact: true });
const summaryLabel = () => page.getByText(/^Search:?$/);
const chip = (label: string) => page.getByRole('button', { name: label, exact: true });

// The bar renders its parts as direct children, so the part holding a located element is its child of the region.
const partOf = (locator: Locator): HTMLElement => {
	const root = region().element();
	let element = locator.element() as HTMLElement;

	while (element.parentElement && element.parentElement !== root) {
		element = element.parentElement;
	}

	return element;
};

// The search field's item in the toolbar is the visible control; the bare input is shorter.
const searchControl = (): HTMLElement => {
	const control = searchField().element().closest<HTMLElement>('[data-part="toolbar"] > *');

	if (!control) {
		throw new Error('Search is not an item of the toolbar');
	}

	return control;
};

const rectOf = (target: Locator | HTMLElement) =>
	(target instanceof HTMLElement ? target : target.element()).getBoundingClientRect();

const centerOf = (target: Locator | HTMLElement) => {
	const rect = rectOf(target);

	return rect.top + rect.height / 2;
};

const expectCenteredOn = (target: Locator | HTMLElement, center: number) =>
	expect(Math.abs(centerOf(target) - center)).toBeLessThanOrEqual(LAYOUT_TOLERANCE_PX);

describe('DsFiltersBar toolbar sizing', () => {
	it('renders saved filters, search, the add button and the disclosure button 28 px high', async () => {
		await page.render(<ToolbarBar defaultExpanded />);

		await expect.element(searchField()).toBeVisible();

		expect(rectOf(disclosure()).height).toBe(CONTROL_HEIGHT);
		expect(rectOf(savedFiltersTrigger()).height).toBe(CONTROL_HEIGHT);
		expect(rectOf(searchControl()).height).toBe(CONTROL_HEIGHT);
		expect(rectOf(addFilterButton()).height).toBe(CONTROL_HEIGHT);
	});

	it('renders the view switch 32 px high', async () => {
		await page.render(<ToolbarBar defaultExpanded style={{ width: 1200 }} />);

		await expect.element(viewSwitch()).toBeVisible();

		expect(rectOf(viewSwitch()).height).toBe(VIEW_SWITCH_HEIGHT);
	});

	it('centers every toolbar control on the disclosure button', async () => {
		await page.render(<ToolbarBar defaultExpanded style={{ width: 1200 }} />);

		await expect.element(searchField()).toBeVisible();

		const center = centerOf(disclosure());

		expectCenteredOn(savedFiltersTrigger(), center);
		expectCenteredOn(searchControl(), center);
		expectCenteredOn(viewSwitch(), center);
		expectCenteredOn(addFilterButton(), center);
	});

	it('centers the summary on the disclosure button in the collapsed bar', async () => {
		await page.render(<ToolbarBar defaultValue={{ conditions: [{ kind: 'search', text: 'router' }] }} />);

		await expect.element(summaryLabel()).toBeVisible();

		expect(rectOf(disclosure()).height).toBe(CONTROL_HEIGHT);
		expectCenteredOn(partOf(summaryLabel()), centerOf(disclosure()));
	});

	it('renders a chip with an operator menu as high as a chip without one', async () => {
		await page.render(
			<ToolbarBar
				fields={CHIP_FIELDS}
				defaultExpanded
				defaultValue={{
					conditions: [
						{ kind: 'field', field: 'status', operator: '=', value: ['active'] },
						{ kind: 'field', field: 'ports', operator: '=', value: { from: 1, to: 5 } },
					],
				}}
			/>,
		);

		await expect.element(page.getByRole('button', { name: 'Status operator' })).toBeVisible();

		expect(rectOf(chip('Status')).height).toBe(rectOf(chip('Ports')).height);
	});
});
