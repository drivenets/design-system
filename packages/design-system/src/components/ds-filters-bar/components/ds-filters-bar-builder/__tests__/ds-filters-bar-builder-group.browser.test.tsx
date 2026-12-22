import { describe, expect, it, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { DsFiltersBar } from '../../../ds-filters-bar';
import type {
	DsFilterConditionOption,
	DsFilterDocument,
	DsFilterFieldCondition,
	DsFilterGroupField,
	DsFilterGroupValue,
	DsFilterOption,
	DsFilterOptionsLoader,
	DsFilterTreeNode,
	DsFiltersBarProps,
} from '../../../ds-filters-bar.types';

const NAMES: ReadonlyArray<DsFilterOption> = [
	{ value: 'firewall-audit', label: 'Firewall audit' },
	{ value: 'vpn-rotation', label: 'VPN key rotation' },
];

const VERSIONS: ReadonlyArray<DsFilterOption> = [
	{ value: '1.0', label: '1.0' },
	{ value: '2.0', label: '2.0' },
];

const workflowsField = (): DsFilterGroupField => ({
	type: 'group',
	id: 'workflows',
	label: 'Embedded workflows',
	parts: [
		{
			id: 'depth',
			label: 'Depth',
			type: 'single-select',
			required: true,
			defaultValue: 'direct',
			options: [
				{ value: 'direct', label: 'Direct' },
				{ value: 'all', label: 'All levels' },
			],
		},
		{
			id: 'relationship',
			label: 'Relationship',
			type: 'single-select',
			required: true,
			options: [
				{ value: 'children', label: 'Children' },
				{ value: 'parents', label: 'Parents' },
			],
		},
		{ id: 'uuid', label: 'UUID', type: 'text' },
		{
			id: 'category',
			label: 'Category',
			type: 'tree',
			nodes: [
				{
					value: 'network',
					label: 'Network infra',
					children: [
						{ value: 'routing', label: 'Routing' },
						{ value: 'switching', label: 'Switching' },
					],
				},
				{ value: 'security', label: 'Security' },
			],
		},
		{
			id: 'name',
			label: 'Workflow name',
			type: 'single-select',
			dependsOn: 'category',
			loadOptions: vi.fn<DsFilterOptionsLoader>(() => Promise.resolve(NAMES)),
		},
		{
			id: 'version',
			label: 'Version',
			type: 'enum',
			dependsOn: 'name',
			loadOptions: vi.fn<DsFilterOptionsLoader>(() => Promise.resolve(VERSIONS)),
		},
	],
});

const SAVED_VALUE: DsFilterGroupValue = {
	depth: { operator: '=', value: 'direct' },
	relationship: { operator: '=', value: 'children' },
	category: { operator: '=', value: ['security'] },
	name: { operator: '=', value: 'firewall-audit' },
};

const SAVED_OPTIONS: ReadonlyArray<DsFilterConditionOption> = [
	{ value: 'direct', label: 'Direct', part: 'depth' },
	{ value: 'children', label: 'Children', part: 'relationship' },
	{ value: 'security', label: 'Security', part: 'category' },
	{ value: 'firewall-audit', label: 'Firewall audit', part: 'name' },
];

const workflowsCondition = (
	value: DsFilterGroupValue = SAVED_VALUE,
	options: ReadonlyArray<DsFilterConditionOption> = SAVED_OPTIONS,
): DsFilterFieldCondition => ({
	kind: 'field',
	id: 'workflows-1',
	field: 'workflows',
	operator: '=',
	value,
	options,
});

const conditions = (...items: DsFilterFieldCondition[]): DsFilterDocument => ({ conditions: items });

const savedDocument = (onValueChange: ReturnType<typeof vi.fn>) =>
	onValueChange.mock.lastCall?.[0] as DsFilterDocument;

const Harness = (props: DsFiltersBarProps) => (
	<DsFiltersBar fields={[workflowsField()]} defaultExpanded defaultView="builder" {...props} />
);

const dialog = () => page.getByRole('dialog', { name: 'Query builder' });
const button = (name: string) => page.getByRole('button', { name, exact: true });
const chip = () => page.getByRole('button', { name: /^Embedded workflows / });
const chipRemoveButtons = () => page.getByRole('button', { name: /^Remove filter: / });
const partBox = (text: string) => dialog().getByRole('button', { name: text, exact: true });
const confirmButton = () => button('Confirm');
const radioGroup = (partLabel: string) => dialog().getByRole('radiogroup', { name: partLabel, exact: true });
const radio = (partLabel: string, name: string) =>
	radioGroup(partLabel).getByRole('radio', { name, exact: true });
const pickRadio = (partLabel: string, name: string) =>
	radioGroup(partLabel).getByText(name, { exact: true }).click();
const categoryNode = (name: string) =>
	dialog().getByRole('tree', { name: 'Category' }).getByRole('checkbox', { name, exact: true });
const valueSearch = () => dialog().getByRole('textbox', { name: 'Search value', exact: true });

const openGroupStep = async () => {
	await button('Add filter').click();
	await button('Embedded workflows').click();
	await expect.element(partBox('Depth: Direct')).toBeVisible();
};

const segment = (text: string) => chip().getByText(text, { exact: true });

const MANY_NODES: ReadonlyArray<DsFilterTreeNode> = Array.from({ length: 40 }, (_, index) => ({
	value: `category-${String(index)}`,
	label: `Category ${String(index)}`,
}));

const withManyCategories = (field: DsFilterGroupField): DsFilterGroupField => ({
	...field,
	parts: field.parts.map((part) =>
		part.type === 'tree' ? { ...part, nodes: [...(part.nodes ?? []), ...MANY_NODES] } : part,
	),
});

const scrollParent = (element: Element): HTMLElement => {
	const parent = element.parentElement;

	if (!parent) {
		throw new Error('No scroll container');
	}

	return getComputedStyle(parent).overflowY === 'auto' ? parent : scrollParent(parent);
};

const openFromChip = async () => {
	await chip().getByText('Embedded workflows', { exact: true }).click();
	await expect.element(dialog()).toBeVisible();
};

describe('DsFiltersBar builder group step', () => {
	it('shows a box per required part and adds one group condition on Confirm', async () => {
		const onValueChange = vi.fn();

		await page.render(<Harness onValueChange={onValueChange} />);

		await openGroupStep();

		await expect.element(partBox('Depth: Direct')).toHaveAttribute('aria-pressed', 'true');
		await expect.element(partBox('Relationship: Select…')).toHaveAttribute('aria-pressed', 'false');
		expect(dialog().getByRole('button', { pressed: true }).elements()).toHaveLength(1);
		await expect.element(radio('Depth', 'Direct')).toBeChecked();
		await expect.element(radio('Depth', 'All levels')).not.toBeChecked();
		await expect.element(radioGroup('Relationship')).not.toBeInTheDocument();
		await expect.element(confirmButton()).toBeDisabled();

		await partBox('Relationship: Select…').click();

		await expect.element(partBox('Relationship: Select…')).toHaveAttribute('aria-pressed', 'true');
		await expect.element(partBox('Depth: Direct')).toHaveAttribute('aria-pressed', 'false');
		await expect.element(radioGroup('Depth')).not.toBeInTheDocument();

		await pickRadio('Relationship', 'Children');

		await expect.element(partBox('Relationship: Children')).toBeVisible();
		await expect.element(confirmButton()).toBeEnabled();

		await confirmButton().click();

		expect(onValueChange).toHaveBeenCalledOnce();
		expect(savedDocument(onValueChange)).toEqual(
			conditions(
				expect.objectContaining({
					kind: 'field',
					field: 'workflows',
					operator: '=',
					value: {
						depth: { operator: '=', value: 'direct' },
						relationship: { operator: '=', value: 'children' },
					},
				}) as DsFilterFieldCondition,
			),
		);
		await expect.element(dialog()).not.toBeInTheDocument();
		await expect
			.element(chip())
			.toHaveAccessibleName('Embedded workflows Depth = Direct, Relationship = Children');
		expect(chipRemoveButtons().elements()).toHaveLength(1);
	});

	it('offers a remove button on optional parts only', async () => {
		await page.render(<Harness defaultValue={conditions(workflowsCondition())} />);

		await openFromChip();

		await expect.element(button('Remove Category')).toBeVisible();
		await expect.element(button('Remove Workflow name')).toBeVisible();
		await expect.element(partBox('Depth: Direct')).toBeVisible();
		await expect.element(partBox('Relationship: Children')).toBeVisible();
		await expect.element(button('Remove Depth')).not.toBeInTheDocument();
		await expect.element(button('Remove Relationship')).not.toBeInTheDocument();
	});

	describe('adding a missing optional part', () => {
		it('lists more than 2 missing parts in the Add part menu, disabling those whose parent is empty', async () => {
			await page.render(<Harness />);

			await openGroupStep();

			await expect.element(button('Add UUID')).not.toBeInTheDocument();

			await button('Add part').click();

			const item = (name: string) => page.getByRole('menuitem', { name, exact: true });

			await expect.element(item('UUID')).not.toHaveAttribute('aria-disabled', 'true');
			await expect.element(item('Category')).not.toHaveAttribute('aria-disabled', 'true');
			await expect.element(item('Workflow name')).toHaveAttribute('aria-disabled', 'true');
			await expect.element(item('Version')).toHaveAttribute('aria-disabled', 'true');

			await item('Category').click();

			await expect.element(partBox('Category: Select…')).toHaveAttribute('aria-pressed', 'true');
			await expect.element(partBox('Depth: Direct')).toHaveAttribute('aria-pressed', 'false');
			await expect.element(categoryNode('Security')).not.toBeChecked();
			await expect.element(button('Remove Category')).toBeVisible();
		});

		it('shows one tag per part when 2 or fewer are missing', async () => {
			await page.render(<Harness defaultValue={conditions(workflowsCondition())} />);

			await openFromChip();

			await expect.element(button('Add part')).not.toBeInTheDocument();
			await expect.element(button('Add UUID')).toBeVisible();
			await expect.element(button('Add Version')).toBeVisible();
			await expect.element(button('Add Category')).not.toBeInTheDocument();

			await button('Add Version').click();

			await expect.element(partBox('Version: Select…')).toHaveAttribute('aria-pressed', 'true');
			await expect.element(button('Add Version')).not.toBeInTheDocument();
			await expect
				.element(dialog().getByRole('group', { name: 'Version' }).getByRole('checkbox', { name: '1.0' }))
				.not.toBeChecked();
		});
	});

	it('edits a part from its box and updates the same chip in place on Confirm', async () => {
		const onValueChange = vi.fn();

		await page.render(
			<Harness defaultValue={conditions(workflowsCondition())} onValueChange={onValueChange} />,
		);

		await openFromChip();

		await expect.element(partBox('Depth: Direct')).toHaveAttribute('aria-pressed', 'true');
		await expect.element(partBox('Category: Security')).toBeVisible();
		await expect.element(partBox('Workflow name: Firewall audit')).toBeVisible();
		await expect.element(dialog().getByRole('button', { name: /^UUID: / })).not.toBeInTheDocument();
		await expect.element(dialog().getByRole('button', { name: /^Version: / })).not.toBeInTheDocument();

		await partBox('Relationship: Children').click();

		await expect.element(partBox('Relationship: Children')).toHaveAttribute('aria-pressed', 'true');
		await expect.element(partBox('Depth: Direct')).toHaveAttribute('aria-pressed', 'false');

		await pickRadio('Relationship', 'Parents');

		await expect.element(partBox('Relationship: Parents')).toBeVisible();

		await confirmButton().click();

		expect(onValueChange).toHaveBeenCalledOnce();
		expect(savedDocument(onValueChange)).toEqual(
			conditions(
				expect.objectContaining({
					id: 'workflows-1',
					field: 'workflows',
					value: { ...SAVED_VALUE, relationship: { operator: '=', value: 'parents' } },
				}) as DsFilterFieldCondition,
			),
		);
		await expect.element(dialog()).not.toBeInTheDocument();
		await expect
			.element(chip())
			.toHaveAccessibleName(
				'Embedded workflows Depth = Direct, Relationship = Parents, Category = Security, Workflow name = Firewall audit',
			);
		expect(chipRemoveButtons().elements()).toHaveLength(1);
	});

	it('clears the dependent parts when a part changes, and their optional boxes leave the row', async () => {
		const onValueChange = vi.fn();

		await page.render(
			<Harness
				defaultValue={conditions(
					workflowsCondition({ ...SAVED_VALUE, version: { operator: '=', value: ['1.0'] } }, [
						...SAVED_OPTIONS,
						{ value: '1.0', label: '1.0', part: 'version' },
					]),
				)}
				onValueChange={onValueChange}
			/>,
		);

		await openFromChip();

		await expect.element(partBox('Workflow name: Firewall audit')).toBeVisible();
		await expect.element(partBox('Version: 1.0')).toBeVisible();

		await partBox('Category: Security').click();
		await categoryNode('Security').click();
		await categoryNode('Network infra').click();

		await expect.element(partBox('Category: Network infra')).toBeVisible();
		await expect.element(dialog().getByRole('button', { name: /^Workflow name: / })).not.toBeInTheDocument();
		await expect.element(dialog().getByRole('button', { name: /^Version: / })).not.toBeInTheDocument();
		await expect.element(partBox('Depth: Direct')).toBeVisible();
		await expect.element(partBox('Relationship: Children')).toBeVisible();

		await confirmButton().click();

		const [condition] = savedDocument(onValueChange).conditions as DsFilterFieldCondition[];

		expect(condition?.value).toEqual({
			depth: { operator: '=', value: 'direct' },
			relationship: { operator: '=', value: 'children' },
			category: { operator: '=', value: ['network', 'routing', 'switching'] },
		});
	});

	it('removes an optional part and the parts that depend on it with its remove button', async () => {
		const onValueChange = vi.fn();

		await page.render(
			<Harness defaultValue={conditions(workflowsCondition())} onValueChange={onValueChange} />,
		);

		await openFromChip();

		await partBox('Category: Security').click();
		await button('Remove Category').click();

		await expect.element(dialog().getByRole('button', { name: /^Category: / })).not.toBeInTheDocument();
		await expect.element(dialog().getByRole('button', { name: /^Workflow name: / })).not.toBeInTheDocument();
		await expect.element(partBox('Depth: Direct')).toHaveAttribute('aria-pressed', 'true');

		await confirmButton().click();

		expect(savedDocument(onValueChange)).toEqual(
			conditions(
				expect.objectContaining({
					id: 'workflows-1',
					value: {
						depth: { operator: '=', value: 'direct' },
						relationship: { operator: '=', value: 'children' },
					},
				}) as DsFilterFieldCondition,
			),
		);
		await expect
			.element(chip())
			.toHaveAccessibleName('Embedded workflows Depth = Direct, Relationship = Children');
	});

	it('edits a text part in a text input without the value search', async () => {
		const onValueChange = vi.fn();

		await page.render(
			<Harness defaultValue={conditions(workflowsCondition())} onValueChange={onValueChange} />,
		);

		await openFromChip();

		await expect.element(valueSearch()).toBeVisible();

		await button('Add UUID').click();

		const uuid = dialog().getByRole('textbox', { name: 'UUID', exact: true });

		await expect.element(uuid).toBeVisible();
		await expect.element(valueSearch()).not.toBeInTheDocument();

		await uuid.fill('wf-0042');

		await expect.element(partBox('UUID: wf-0042')).toBeVisible();

		await confirmButton().click();

		expect(savedDocument(onValueChange)).toEqual(
			conditions(
				expect.objectContaining({
					id: 'workflows-1',
					value: { ...SAVED_VALUE, uuid: { operator: '=', value: 'wf-0042' } },
				}) as DsFilterFieldCondition,
			),
		);
	});

	describe('opening from a chip', () => {
		it('opens with the part active whose segment was clicked', async () => {
			const onValueChange = vi.fn();

			await page.render(
				<Harness defaultValue={conditions(workflowsCondition())} onValueChange={onValueChange} />,
			);

			await segment('Category = Security').click();

			await expect.element(dialog()).toBeVisible();
			await expect.element(partBox('Category: Security')).toHaveAttribute('aria-pressed', 'true');
			await expect.element(partBox('Depth: Direct')).toHaveAttribute('aria-pressed', 'false');
			await expect.element(categoryNode('Security')).toBeChecked();
			expect(onValueChange).not.toHaveBeenCalled();

			await button('Close').click();
			await segment('Relationship = Children').click();

			await expect.element(partBox('Relationship: Children')).toHaveAttribute('aria-pressed', 'true');
			await expect.element(radio('Relationship', 'Children')).toBeChecked();

			await pickRadio('Relationship', 'Parents');
			await confirmButton().click();

			expect(savedDocument(onValueChange)).toEqual(
				conditions(
					expect.objectContaining({
						id: 'workflows-1',
						value: { ...SAVED_VALUE, relationship: { operator: '=', value: 'parents' } },
					}) as DsFilterFieldCondition,
				),
			);
		});

		it('opens with the first required part active from the group label', async () => {
			await page.render(<Harness defaultValue={conditions(workflowsCondition())} />);

			await openFromChip();

			await expect.element(partBox('Depth: Direct')).toHaveAttribute('aria-pressed', 'true');
			await expect.element(partBox('Category: Security')).toHaveAttribute('aria-pressed', 'false');
		});

		it('adds no tab stop per segment and opens the group from the keyboard', async () => {
			await page.render(<Harness defaultValue={conditions(workflowsCondition())} />);

			chip().element().focus();
			await userEvent.tab();

			await expect
				.element(page.getByRole('button', { name: /^Remove filter: Embedded workflows / }))
				.toHaveFocus();

			chip().element().focus();
			await userEvent.keyboard('{Enter}');

			await expect.element(dialog()).toBeVisible();
			await expect.element(partBox('Depth: Direct')).toHaveAttribute('aria-pressed', 'true');
		});

		it('scrolls a long tree part inside the part, keeping the dialog height', async () => {
			await page.render(
				<Harness
					fields={[withManyCategories(workflowsField())]}
					defaultValue={conditions(workflowsCondition())}
				/>,
			);

			await segment('Category = Security').click();

			const tree = dialog().getByRole('tree', { name: 'Category' });

			await expect.element(tree).toBeVisible();

			const scroller = scrollParent(tree.element());
			const dialogElement = dialog().element();

			expect(scroller.scrollHeight).toBeGreaterThan(scroller.clientHeight);
			expect(dialogElement.scrollHeight).toBeLessThanOrEqual(dialogElement.clientHeight);
		});
	});
});
