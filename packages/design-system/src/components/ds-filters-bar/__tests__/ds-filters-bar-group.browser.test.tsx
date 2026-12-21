import { isValidElement, useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { DsFiltersBar, emptyFilterDocument } from '../index';
import type {
	DsFilterConditionOption,
	DsFilterDocument,
	DsFilterField,
	DsFilterFieldCondition,
	DsFilterGroupField,
	DsFilterGroupValue,
	DsFilterOption,
	DsFilterOptionsLoader,
	DsFiltersBarProps,
} from '../ds-filters-bar.types';

const FIREWALL_AUDIT: DsFilterOption = { value: 'firewall-audit', label: 'Firewall audit' };
const VPN_ROTATION: DsFilterOption = { value: 'vpn-rotation', label: 'VPN key rotation' };
const ROUTE_AUDIT: DsFilterOption = { value: 'route-audit', label: 'Route audit' };

const NAMES_BY_CATEGORY: Readonly<Record<string, ReadonlyArray<DsFilterOption>>> = {
	routing: [ROUTE_AUDIT],
	security: [FIREWALL_AUDIT, VPN_ROTATION],
};

const VERSIONS: ReadonlyArray<DsFilterOption> = [
	{ value: '1.0', label: '1.0' },
	{ value: '2.0', label: '2.0' },
];

const workflowsOf = (draft: DsFilterDocument): DsFilterGroupValue => {
	const condition = draft.conditions.find(
		(item): item is DsFilterFieldCondition => item.kind === 'field' && item.field === 'workflows',
	);

	return (condition?.value ?? {}) as DsFilterGroupValue;
};

const loadNames = vi.fn<DsFilterOptionsLoader>((_search, draft) => {
	const category = workflowsOf(draft).category?.value ?? [];
	const categories = typeof category === 'string' ? [category] : category;

	return Promise.resolve(categories.flatMap((item) => NAMES_BY_CATEGORY[item] ?? []));
});

const loadVersions = vi.fn<DsFilterOptionsLoader>(() => Promise.resolve(VERSIONS));

interface Loaders {
	names?: DsFilterOptionsLoader;
	versions?: DsFilterOptionsLoader;
}

const workflowsField = ({
	names = loadNames,
	versions = loadVersions,
}: Loaders = {}): DsFilterGroupField => ({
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
		{ id: 'name', label: 'Workflow name', type: 'single-select', dependsOn: 'category', loadOptions: names },
		{ id: 'version', label: 'Version', type: 'enum', dependsOn: 'name', loadOptions: versions },
	],
});

const TEAM_FIELD: DsFilterField = {
	type: 'enum',
	id: 'team',
	label: 'Team',
	options: [
		{ value: 'core', label: 'Core' },
		{ value: 'edge', label: 'Edge' },
	],
};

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
	{ ...FIREWALL_AUDIT, part: 'name' },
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

const lastDocument = (onValueChange: ReturnType<typeof vi.fn>) =>
	onValueChange.mock.lastCall?.[0] as DsFilterDocument | undefined;

interface ControlledBarProps extends Omit<DsFiltersBarProps, 'value' | 'onValueChange'> {
	initialValue?: DsFilterDocument;
	onValueChange: (value: DsFilterDocument) => void;
}

const ControlledBar = ({
	initialValue = emptyFilterDocument,
	onValueChange,
	...props
}: ControlledBarProps) => {
	const [value, setValue] = useState(initialValue);

	return (
		<DsFiltersBar
			defaultExpanded
			value={value}
			onValueChange={(next) => {
				onValueChange(next);
				setValue(next);
			}}
			{...props}
		/>
	);
};

interface PendingRequest {
	draft: DsFilterDocument;
	signal: AbortSignal;
	resolve: (options: ReadonlyArray<DsFilterOption>) => void;
}

/**
 * A server whose every request waits until the test settles it
 */
const createServer = () => {
	const requests: PendingRequest[] = [];
	const loadOptions = vi.fn<DsFilterOptionsLoader>(
		(_search, draft, signal) =>
			new Promise((resolve) => {
				requests.push({ draft, signal, resolve });
			}),
	);

	const request = async (index: number) => {
		await expect.poll(() => requests.length).toBeGreaterThan(index);

		return requests[index] as PendingRequest;
	};

	return { loadOptions, request };
};

const SAVED_SEGMENTS = [
	'Depth = Direct',
	'Relationship = Children',
	'Category = Security',
	'Workflow name = Firewall audit',
];
const SAVED_CHIP_TEXT = `Embedded workflows ${SAVED_SEGMENTS.join(', ')}`;

const button = (name: string) => page.getByRole('button', { name, exact: true });
const chip = () => page.getByRole('button', { name: /^Embedded workflows / });
const filtersDialog = () => page.getByRole('dialog', { name: 'Filters' });
const fieldTab = (label: string) => page.getByRole('tab', { name: new RegExp(`^${label}(\\s|$)`) });
const radio = (name: string) => filtersDialog().getByRole('radio', { name, exact: true });
const radioLabel = (name: string) => filtersDialog().getByText(name, { exact: true });
// A required part's hidden control label repeats its text; the header comes first.
const partHeader = (text: string) => filtersDialog().getByText(text, { exact: true }).first();
const workflowName = () => filtersDialog().getByRole('combobox', { name: 'Workflow name', exact: true });
const option = (name: string) => page.getByRole('option', { name, exact: true });
const versionList = () => filtersDialog().getByRole('group', { name: 'Version' });
const categoryNode = (name: string) =>
	page.getByRole('tree', { name: 'Category' }).getByRole('checkbox', { name, exact: true });
const saveButton = () => button('Save filters');

const settle = () =>
	Promise.all(
		filtersDialog()
			.element()
			.getAnimations({ subtree: true })
			.map((animation) => animation.finished),
	);

const openFromChip = async () => {
	await chip().getByText('Embedded workflows', { exact: true }).click();
	await expect.element(filtersDialog()).toBeVisible();
};

describe('DsFiltersBar group field', () => {
	describe('chip', () => {
		it('shows one segment per filled part and lists each part in a tooltip', async () => {
			const names = vi.fn<DsFilterOptionsLoader>();
			const versions = vi.fn<DsFilterOptionsLoader>();
			await page.render(
				<DsFiltersBar
					defaultExpanded
					fields={[workflowsField({ names, versions })]}
					defaultValue={conditions(workflowsCondition())}
				/>,
			);

			await expect.element(button(SAVED_CHIP_TEXT)).toBeVisible();
			await expect.element(chip().getByText('Embedded workflows', { exact: true })).toBeVisible();

			for (const segment of SAVED_SEGMENTS) {
				await expect.element(chip().getByText(segment, { exact: true })).toBeVisible();
			}

			await expect.element(chip()).not.toMatchTextContent(/UUID|Version/);

			await chip()
				.getByText(SAVED_SEGMENTS[0] as string, { exact: true })
				.hover();

			const tooltip = page.getByRole('tooltip');

			for (const segment of SAVED_SEGMENTS) {
				await expect.element(tooltip.getByText(segment, { exact: true })).toBeVisible();
			}

			await expect.element(tooltip).not.toMatchTextContent(/UUID|Version/);
			expect(names).not.toHaveBeenCalled();
			expect(versions).not.toHaveBeenCalled();
		});

		it('shows a segment for a filled optional part', async () => {
			await page.render(
				<DsFiltersBar
					defaultExpanded
					fields={[workflowsField()]}
					defaultValue={conditions(
						workflowsCondition({ ...SAVED_VALUE, uuid: { operator: '=', value: 'wf-0042' } }),
					)}
				/>,
			);

			await expect.element(chip().getByText('UUID = wf-0042', { exact: true })).toBeVisible();
			await expect.element(chip()).toHaveAccessibleName(/, UUID = wf-0042, /);
		});

		it('opens the filters dialog on the group tab, with the parts stacked in schema order', async () => {
			await page.render(
				<DsFiltersBar
					defaultExpanded
					fields={[TEAM_FIELD, workflowsField()]}
					defaultValue={conditions(workflowsCondition())}
				/>,
			);

			await openFromChip();

			await expect.element(fieldTab('Embedded workflows')).toHaveAttribute('aria-selected', 'true');
			await expect.element(fieldTab('Team')).toHaveAttribute('aria-selected', 'false');

			const headers = [
				partHeader('Depth'),
				partHeader('Relationship'),
				partHeader('UUID (optional)'),
				partHeader('Category (optional)'),
				partHeader('Workflow name (optional)'),
				partHeader('Version (optional)'),
			];

			for (const header of headers) {
				await expect.element(header).toBeVisible();
			}

			const tops = headers.map((header) => header.element().getBoundingClientRect().top);

			expect(tops).toEqual([...tops].sort((a, b) => a - b));
			expect(new Set(tops).size).toBe(headers.length);
			expect(filtersDialog().getByText('(optional)', { exact: true }).all()).toHaveLength(4);

			await expect.element(radio('Direct')).toBeChecked();
			await expect.element(radio('Children')).toBeChecked();
			await expect.element(categoryNode('Security')).toBeChecked();
			await expect.element(workflowName()).toMatchTextContent('Firewall audit');
		});

		it('opens the filters dialog on the group tab from a part segment', async () => {
			const onValueChange = vi.fn();

			await page.render(
				<DsFiltersBar
					defaultExpanded
					fields={[TEAM_FIELD, workflowsField()]}
					defaultValue={conditions(workflowsCondition())}
					onValueChange={onValueChange}
				/>,
			);

			await chip().getByText('Category = Security', { exact: true }).click();

			await expect.element(filtersDialog()).toBeVisible();
			await expect.element(fieldTab('Embedded workflows')).toHaveAttribute('aria-selected', 'true');
			await expect.element(categoryNode('Security')).toBeChecked();
			expect(onValueChange).not.toHaveBeenCalled();
		});

		it('opens the tree part with the ancestors of its checked nodes expanded, also after an earlier open', async () => {
			const field = workflowsField();
			const onValueChange = vi.fn();
			const { rerender } = await page.render(
				<DsFiltersBar
					defaultExpanded
					fields={[field]}
					value={conditions(workflowsCondition())}
					onValueChange={onValueChange}
				/>,
			);

			await openFromChip();
			await filtersDialog().getByRole('button', { name: 'Close', exact: true }).click();
			await expect.element(filtersDialog()).not.toBeInTheDocument();

			await rerender(
				<DsFiltersBar
					defaultExpanded
					fields={[field]}
					value={conditions(
						workflowsCondition({ ...SAVED_VALUE, category: { operator: '=', value: ['routing'] } }, [
							...SAVED_OPTIONS,
							{ value: 'routing', label: 'Routing', parent: 'network', part: 'category' },
						]),
					)}
					onValueChange={onValueChange}
				/>,
			);
			await openFromChip();

			await expect.element(categoryNode('Routing')).toBeChecked();
		});

		it('removes the whole group condition from the ×', async () => {
			const onValueChange = vi.fn();
			await page.render(
				<ControlledBar
					fields={[workflowsField()]}
					initialValue={conditions(workflowsCondition())}
					onValueChange={onValueChange}
				/>,
			);

			await button(`Remove filter: ${SAVED_CHIP_TEXT}`).click();

			expect(onValueChange).toHaveBeenCalledExactlyOnceWith(emptyFilterDocument);
			await expect.element(chip()).not.toBeInTheDocument();
		});
	});

	describe('in the filters dialog', () => {
		it('starts from the defaults, blocks Save until every required part is set, and saves one condition', async () => {
			const onValueChange = vi.fn();
			await page.render(<ControlledBar fields={[workflowsField()]} onValueChange={onValueChange} />);

			await button('Add filter').click();

			await expect.element(radio('Direct')).toBeChecked();
			await expect.element(radio('All levels')).not.toBeChecked();
			await expect.element(radio('Children')).not.toBeChecked();

			await page.getByRole('textbox', { name: 'UUID', exact: true }).fill('wf-0042');

			await expect.element(saveButton()).toBeDisabled();

			await radioLabel('Children').click();

			await expect.element(saveButton()).toBeEnabled();

			await saveButton().click();

			expect(onValueChange).toHaveBeenCalledExactlyOnceWith(
				conditions({
					kind: 'field',
					id: expect.any(String) as string,
					field: 'workflows',
					operator: '=',
					value: {
						depth: { operator: '=', value: 'direct' },
						relationship: { operator: '=', value: 'children' },
						uuid: { operator: '=', value: 'wf-0042' },
					},
					options: [
						{ value: 'direct', label: 'Direct', part: 'depth' },
						{ value: 'children', label: 'Children', part: 'relationship' },
					],
				}),
			);
			await expect
				.element(chip())
				.toHaveAccessibleName('Embedded workflows Depth = Direct, Relationship = Children, UUID = wf-0042');
		});

		it('names the empty required part next to the disabled Save, and enables Save again once the group is back to its defaults', async () => {
			await page.render(<ControlledBar fields={[workflowsField()]} onValueChange={vi.fn()} />);

			await button('Add filter').click();

			const uuid = filtersDialog().getByRole('textbox', { name: 'UUID', exact: true });
			await uuid.fill('w');

			await expect.element(saveButton()).toBeDisabled();
			await expect
				.element(saveButton())
				.toHaveAccessibleDescription('Fill in Relationship in Embedded workflows to save.');

			await uuid.clear();

			await expect.element(saveButton()).toBeEnabled();
			await expect.element(filtersDialog().getByText(/^Fill in/)).not.toBeInTheDocument();
		});

		it('clears the parts that depend on a changed part and disables them until it is set again', async () => {
			const onValueChange = vi.fn();
			await page.render(
				<ControlledBar
					fields={[workflowsField()]}
					initialValue={conditions(
						workflowsCondition({ ...SAVED_VALUE, version: { operator: '=', value: ['2.0'] } }, [
							...SAVED_OPTIONS,
							{ value: '2.0', label: '2.0', part: 'version' },
						]),
					)}
					onValueChange={onValueChange}
				/>,
			);

			await openFromChip();

			await expect.element(workflowName()).toMatchTextContent('Firewall audit');
			await expect.element(versionList().getByRole('checkbox', { name: '2.0' })).toBeChecked();

			await categoryNode('Security').click();

			await expect.element(categoryNode('Security')).not.toBeChecked();
			await expect.element(filtersDialog().getByText('Select Category first', { exact: true })).toBeVisible();
			await expect
				.element(filtersDialog().getByText('Select Workflow name first', { exact: true }))
				.toBeVisible();
			await expect.element(workflowName()).toBeDisabled();
			await expect.element(workflowName()).not.toMatchTextContent('Firewall audit');
			await expect.element(versionList()).not.toBeInTheDocument();

			await saveButton().click();

			expect(lastDocument(onValueChange)?.conditions).toEqual([
				expect.objectContaining({
					value: {
						depth: { operator: '=', value: 'direct' },
						relationship: { operator: '=', value: 'children' },
					},
				}),
			]);
			await expect
				.element(chip())
				.toHaveAccessibleName('Embedded workflows Depth = Direct, Relationship = Children');
		});

		it('passes a dependent part’s loader the draft without its own value, and loads again when its parent changes', async () => {
			const server = createServer();
			await page.render(
				<DsFiltersBar
					defaultExpanded
					fields={[workflowsField({ names: server.loadOptions })]}
					defaultValue={conditions(workflowsCondition())}
				/>,
			);

			await openFromChip();

			const first = await server.request(0);

			expect(first.draft.conditions).toEqual([
				expect.objectContaining({
					id: 'workflows-1',
					field: 'workflows',
					operator: '=',
					value: {
						depth: { operator: '=', value: 'direct' },
						relationship: { operator: '=', value: 'children' },
						category: { operator: '=', value: ['security'] },
					},
				}),
			]);

			first.resolve([FIREWALL_AUDIT, VPN_ROTATION]);

			await expect.element(workflowName()).toMatchTextContent('Firewall audit');

			await categoryNode('Network infra').click();

			const second = await server.request(1);
			const reloaded = workflowsOf(second.draft);

			expect(reloaded.category?.value).toEqual(expect.arrayContaining(['network', 'security']));
			expect(reloaded).not.toHaveProperty('name');

			second.resolve([ROUTE_AUDIT, FIREWALL_AUDIT, VPN_ROTATION]);

			await expect.element(workflowName()).not.toMatchTextContent('Firewall audit');

			await workflowName().click();

			await expect.element(option('Firewall audit')).toBeVisible();
			await expect.element(option('VPN key rotation')).toBeVisible();

			await option('Route audit').click();

			await expect.element(workflowName()).toMatchTextContent('Route audit');
		});

		it('clears an optional single-select part from its clear button, with the parts that depend on it', async () => {
			const onValueChange = vi.fn();
			await page.render(
				<ControlledBar
					fields={[workflowsField()]}
					initialValue={conditions(
						workflowsCondition({ ...SAVED_VALUE, version: { operator: '=', value: ['2.0'] } }, [
							...SAVED_OPTIONS,
							{ value: '2.0', label: '2.0', part: 'version' },
						]),
					)}
					onValueChange={onValueChange}
				/>,
			);

			await openFromChip();

			await expect.element(workflowName()).toMatchTextContent('Firewall audit');
			await expect.element(versionList().getByRole('checkbox', { name: '2.0' })).toBeChecked();

			// The clear button shows on hover or while the list is open; hover depends on where the dialog lands.
			await workflowName().click();
			await expect.element(option('Firewall audit')).toBeVisible();
			await filtersDialog().getByRole('button', { name: 'Clear value', exact: true }).click();

			await expect.element(workflowName()).not.toMatchTextContent('Firewall audit');
			await expect.element(workflowName()).toBeEnabled();
			await expect
				.element(filtersDialog().getByText('Select Workflow name first', { exact: true }))
				.toBeVisible();
			await expect.element(versionList()).not.toBeInTheDocument();

			// The list stays open after clearing and can cover Save once the dialog shrinks.
			await workflowName().click();
			await expect.element(option('Firewall audit')).not.toBeInTheDocument();

			await saveButton().click();

			expect(lastDocument(onValueChange)?.conditions).toEqual([
				expect.objectContaining({
					value: {
						depth: { operator: '=', value: 'direct' },
						relationship: { operator: '=', value: 'children' },
						category: { operator: '=', value: ['security'] },
					},
					options: [
						{ value: 'direct', label: 'Direct', part: 'depth' },
						{ value: 'children', label: 'Children', part: 'relationship' },
						{ value: 'security', label: 'Security', part: 'category' },
					],
				}),
			]);
			await expect
				.element(chip())
				.toHaveAccessibleName(
					'Embedded workflows Depth = Direct, Relationship = Children, Category = Security',
				);
		});
	});

	describe('with renderParts', () => {
		const laidOutField = (overrides: Partial<DsFilterGroupField> = {}): DsFilterGroupField => ({
			...workflowsField(),
			renderParts: (parts) => (
				<div>
					<div style={{ display: 'flex', gap: 16 }}>
						<div style={{ flex: 1 }}>{parts.depth}</div>
						<div style={{ flex: 1 }}>{parts.relationship}</div>
					</div>
					{parts.uuid}
					<div style={{ display: 'flex', gap: 16 }}>
						<div style={{ flex: 1 }}>{parts.category}</div>
						<div style={{ flex: 1 }}>{parts.name}</div>
						<div style={{ flex: 1 }}>{parts.version}</div>
					</div>
				</div>
			),
			...overrides,
		});

		const rectOf = (text: string) => partHeader(text).element().getBoundingClientRect();

		it('passes every part, rendered, by part id', async () => {
			const renderParts = vi.fn<NonNullable<DsFilterGroupField['renderParts']>>(() => null);
			await page.render(
				<DsFiltersBar
					defaultExpanded
					fields={[laidOutField({ renderParts })]}
					defaultValue={emptyFilterDocument}
				/>,
			);

			await button('Add filter').click();
			await expect.element(filtersDialog()).toBeVisible();

			const parts = renderParts.mock.lastCall?.[0] ?? {};

			expect(Object.keys(parts)).toEqual(['depth', 'relationship', 'uuid', 'category', 'name', 'version']);
			expect(Object.values(parts).every((part) => isValidElement(part))).toBe(true);
		});

		it('places the parts in rows and columns', async () => {
			await page.render(
				<DsFiltersBar
					defaultExpanded
					fields={[laidOutField()]}
					defaultValue={conditions(workflowsCondition())}
				/>,
			);

			await openFromChip();
			await expect.element(partHeader('Depth')).toBeVisible();
			await settle();

			const depth = rectOf('Depth');
			const relationship = rectOf('Relationship');
			const uuid = rectOf('UUID (optional)');
			const category = rectOf('Category (optional)');
			const name = rectOf('Workflow name (optional)');
			const version = rectOf('Version (optional)');

			expect(relationship.top).toBe(depth.top);
			expect(relationship.left).toBeGreaterThan(depth.left);
			expect(uuid.top).toBeGreaterThan(depth.top);
			expect(uuid.left).toBe(depth.left);
			expect(category.top).toBeGreaterThan(uuid.top);
			expect([name.top, version.top]).toEqual([category.top, category.top]);
			expect(category.left).toBeLessThan(name.left);
			expect(name.left).toBeLessThan(version.left);

			const partRect = (text: string) =>
				partHeader(text).element().parentElement?.getBoundingClientRect() ?? new DOMRect();

			expect(partRect('UUID (optional)').width).toBeCloseTo(
				partRect('Relationship').right - partRect('Depth').left,
				0,
			);
		});

		it('shows only the parts the layout places', async () => {
			const field = laidOutField({
				renderParts: (parts) => (
					<>
						{parts.depth}
						{parts.relationship}
					</>
				),
			});
			await page.render(<DsFiltersBar defaultExpanded fields={[field]} defaultValue={emptyFilterDocument} />);

			await button('Add filter').click();

			await expect.element(radio('Direct')).toBeVisible();
			await expect.element(radio('Children')).toBeVisible();
			await expect
				.element(filtersDialog().getByRole('textbox', { name: 'UUID', exact: true }))
				.not.toBeInTheDocument();
			await expect.element(filtersDialog().getByRole('tree', { name: 'Category' })).not.toBeInTheDocument();
		});

		it('applies the values of the laid-out parts together, and keeps their dependencies', async () => {
			const onValueChange = vi.fn();
			await page.render(
				<ControlledBar
					fields={[laidOutField()]}
					initialValue={conditions(workflowsCondition())}
					onValueChange={onValueChange}
				/>,
			);

			await openFromChip();

			await radioLabel('All levels').click();
			await filtersDialog().getByRole('textbox', { name: 'UUID', exact: true }).fill('wf-0042');
			await categoryNode('Security').click();

			await expect.element(workflowName()).toBeDisabled();

			await categoryNode('Security').click();
			await workflowName().click();
			await option('VPN key rotation').click();
			await saveButton().click();

			expect(onValueChange).toHaveBeenCalledOnce();
			expect(workflowsOf(lastDocument(onValueChange) ?? emptyFilterDocument)).toEqual({
				depth: { operator: '=', value: 'all' },
				relationship: { operator: '=', value: 'children' },
				uuid: { operator: '=', value: 'wf-0042' },
				category: { operator: '=', value: ['security'] },
				name: { operator: '=', value: 'vpn-rotation' },
			});
		});

		it('lays parts out as columns, each scrolling its own list', async () => {
			const field: DsFilterGroupField = {
				type: 'group',
				id: 'lastEdited',
				label: 'Last edited',
				parts: [
					{
						id: 'editor',
						label: 'Editor',
						type: 'enum',
						options: Array.from({ length: 20 }, (_, index) => ({
							value: `editor-${String(index)}`,
							label: `Editor ${String(index)}`,
						})),
					},
					{
						id: 'time',
						label: 'Time',
						type: 'single-select',
						required: true,
						defaultValue: 'week',
						options: [
							{ value: 'day', label: 'Last 24 hours' },
							{ value: 'week', label: 'Last 7 days' },
						],
					},
				],
				renderParts: (parts) => (
					<div style={{ display: 'flex', gap: 16 }}>
						<div style={{ flex: 1 }}>{parts.editor}</div>
						<div style={{ flex: 1 }}>{parts.time}</div>
					</div>
				),
			};
			await page.render(<DsFiltersBar defaultExpanded fields={[field]} defaultValue={emptyFilterDocument} />);

			await button('Add filter').click();
			await expect.element(filtersDialog()).toBeVisible();
			await settle();

			const editor = rectOf('Editor (optional)');
			const time = rectOf('Time');

			expect(time.top).toBe(editor.top);
			expect(time.left).toBeGreaterThan(editor.left);

			const list = filtersDialog().getByRole('group', { name: 'Editor' }).element();

			expect(list.scrollHeight).toBeGreaterThan(list.clientHeight);
			await expect.element(radio('Last 7 days')).toBeChecked();
		});

		it('moves focus through the parts in layout order with Tab', async () => {
			await page.render(
				<DsFiltersBar
					defaultExpanded
					fields={[laidOutField()]}
					defaultValue={conditions(workflowsCondition())}
				/>,
			);

			await openFromChip();
			radio('Direct').element().focus();

			await userEvent.tab();
			await expect.element(radio('Children')).toHaveFocus();

			await userEvent.tab();
			await expect.element(filtersDialog().getByRole('textbox', { name: 'UUID', exact: true })).toHaveFocus();
		});
	});

	describe('slotProps.conditions.dialog', () => {
		it('forwards slotProps.conditions.dialog to the filters dialog', async () => {
			await page.render(
				<DsFiltersBar
					defaultExpanded
					fields={[workflowsField()]}
					defaultValue={emptyFilterDocument}
					slotProps={{ conditions: { dialog: { className: 'wide-dialog', style: { inlineSize: '800px' } } } }}
				/>,
			);

			await button('Add filter').click();
			await expect.element(filtersDialog()).toBeVisible();
			await settle();

			await expect.element(filtersDialog()).toHaveClass('wide-dialog');
			expect(filtersDialog().element().getBoundingClientRect().width).toBeCloseTo(800, 0);
		});
	});
});
