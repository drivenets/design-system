import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo, useRef, useState, type ReactNode } from 'react';
import { DsButtonV3 } from '../ds-button-v3';
import { DsDivider } from '../ds-divider';
import { DsStack } from '../ds-stack';
import { DsStatusBadgeV2 } from '../ds-status-badge-v2';
import { DsTable, type DsColumnDef } from '../ds-table';
import { DsTree, createDsTreeCollection, type DsTreeNode } from '../ds-tree';
import { DsTypography } from '../ds-typography';
import styles from './ds-filters-bar.stories.module.scss';
import {
	DsFiltersBar,
	emptyFilterDocument,
	filtersBarViews,
	normalizeFilterTreeValue,
	useFilteredRows,
	type DsFilterCondition,
	type DsFilterFieldCondition,
	type DsFilterDocument,
	type DsFilterField,
	type DsFilterGroupField,
	type DsFilterGroupValue,
	type DsFilterOption,
	type DsFilterPin,
	type DsFilterTreeNode,
	type DsFiltersBarSavedFilter,
} from './index';

const meta: Meta<typeof DsFiltersBar> = {
	title: 'Components/FiltersBar',
	component: DsFiltersBar,
	tags: ['visual'],
	parameters: {
		layout: 'padded',
		docs: {
			description: {
				component: `
Filters a table or list. One component renders every part: the collapsed summary, and when expanded
the saved-filters picker, search, view switch, the active view (filter chips or query builder),
save and clear all, with the pinned row below. Both views edit one **Filter document**,
\`{ conditions }\`, checked against \`fields\`.

A field lists \`operators\` only to narrow its type's built-in set, by value; their words come from
\`locale.operators\`. A date field lists built-in \`presets\` such as \`'last7Days'\` by value. A
document you pass in may leave out condition ids; the bar always reports full ones.

The bar never filters rows. Evaluate the document yourself, or with \`useFilteredRows\` for data held
on the client, and pass back \`resultCount\` and \`getPinCount\`. Persist **Saved filters** through
the \`savedFilters\` callbacks; the bar loads, counts and marks them dirty. Every state prop is
controlled or uncontrolled (\`default…\`). Strings go in the nested \`locale\`, per-part props in
\`slotProps\`.
				`,
			},
		},
	},
	argTypes: {
		view: { control: 'select', options: filtersBarViews },
		defaultView: { control: 'select', options: filtersBarViews },
		views: { control: 'check', options: filtersBarViews },
		className: { table: { disable: true } },
		style: { table: { disable: true } },
		ref: { table: { disable: true } },
	},
};

export default meta;
type Story = StoryObj<typeof DsFiltersBar>;

/**
 * The full bar. It keeps the **Filter document** itself; the story only persists the **Saved
 * filters** it hands back. Load one, edit it to make it dirty, then update it or save a new one.
 * The result count is fixed here; **With Table** computes it.
 */
export const Default: Story = {
	parameters: {
		docs: { source: { type: 'code' } },
	},
	render: function Render() {
		const [savedFilters, setSavedFilters] = useState<ReadonlyArray<DsFiltersBarSavedFilter>>([
			{
				id: 'saved-core',
				name: 'Active core',
				document: {
					conditions: [
						{ kind: 'field', field: 'status', operator: '=', value: ['active'] },
						{ kind: 'field', field: 'role', operator: 'IN', value: ['core'] },
					],
				},
			},
			{
				id: 'saved-attention',
				name: 'Needs attention',
				document: {
					conditions: [
						{ kind: 'field', field: 'status', operator: '=', value: ['inactive'] },
						{ kind: 'field', field: 'ports', operator: '>', value: 40 },
					],
				},
			},
		]);

		return (
			<DsFiltersBar
				fields={[
					{ type: 'text', id: 'name', label: 'Name' },
					{
						type: 'enum',
						id: 'status',
						label: 'Status',
						options: [
							{ value: 'active', label: 'Active' },
							{ value: 'inactive', label: 'Inactive' },
							{ value: 'deprecated', label: 'Deprecated' },
						],
					},
					{
						type: 'enum',
						id: 'role',
						label: 'Role',
						operators: ['IN', 'NOT IN'],
						options: [
							{ value: 'core', label: 'Core' },
							{ value: 'edge', label: 'Edge' },
						],
					},
					{ type: 'number', id: 'ports', label: 'Ports' },
					{ type: 'date', id: 'lastSeen', label: 'Last seen', presets: ['today', 'last7Days'] },
				]}
				defaultValue={{
					conditions: [
						{ kind: 'search', text: 'router' },
						{ kind: 'field', field: 'status', operator: '!=', value: ['deprecated'] },
					],
				}}
				defaultPins={[
					{ field: 'status', value: 'active' },
					{ field: 'role', value: 'core' },
				]}
				defaultExpanded
				resultCount={18}
				savedFilters={{
					items: savedFilters,
					onSaveAs: (name, document) => {
						const id = `saved-${String(Date.now())}`;

						setSavedFilters((items) => [...items, { id, name, document }]);

						return id;
					},
					onUpdate: (id, document) =>
						setSavedFilters((items) => items.map((item) => (item.id === id ? { ...item, document } : item))),
					onRename: (id, name) =>
						setSavedFilters((items) => items.map((item) => (item.id === id ? { ...item, name } : item))),
					onDelete: (id) => setSavedFilters((items) => items.filter((item) => item.id !== id)),
				}}
			/>
		);
	},
};

/**
 * The full loop, with the bar as a sibling above `DsTable`. The story controls the document and the
 * active toggles, and `useFilteredRows` turns them into the table's rows, the summary count and
 * each pin's count. Every edit — a chip, a builder condition, a search, a loaded **Saved
 * filter**, a pinned toggle, Clear all — changes the table.
 *
 * Keep the matcher's inputs stable: `fields`, the rows and `now` are memoized, the document and
 * toggles in state. The matcher resolves the built-in `lastSeen` presets itself, counting from
 * `now`, which is fixed here so the rows never change; omit it to count from the current time.
 */
export const WithTable: Story = {
	parameters: {
		docs: { source: { type: 'code' } },
	},
	render: function Render() {
		interface Device {
			id: string;
			name: string;
			status: string;
			role: string;
			hardware: { vendor: string; model: string };
			ports: number;
			lastSeen: string;
		}

		const fields = useMemo<DsFilterField[]>(
			() => [
				{ type: 'text', id: 'name', label: 'Name' },
				{
					type: 'enum',
					id: 'status',
					label: 'Status',
					options: [
						{ value: 'active', label: 'Active' },
						{ value: 'pending', label: 'Pending' },
						{ value: 'inactive', label: 'Inactive' },
						{ value: 'deprecated', label: 'Deprecated' },
					],
				},
				{
					type: 'enum',
					id: 'role',
					label: 'Role',
					operators: ['IN', 'NOT IN'],
					options: [
						{ value: 'core', label: 'Core' },
						{ value: 'edge', label: 'Edge' },
						{ value: 'access', label: 'Access' },
						{ value: 'aggregation', label: 'Aggregation' },
					],
				},
				{
					type: 'compound',
					id: 'hardware',
					label: 'Hardware',
					subfields: [
						{
							type: 'enum',
							id: 'vendor',
							label: 'Vendor',
							options: [
								{ value: 'atlas', label: 'Atlas' },
								{ value: 'orion', label: 'Orion' },
								{ value: 'vertex', label: 'Vertex' },
							],
						},
						{ type: 'text', id: 'model', label: 'Model', operators: ['~', '='] },
					],
				},
				{ type: 'number', id: 'ports', label: 'Ports' },
				{ type: 'date', id: 'lastSeen', label: 'Last seen', presets: ['today', 'last7Days', 'last30Days'] },
			],
			[],
		);

		const devices = useMemo(() => {
			const tuples: Array<[string, string, string, string, string, number, string]> = [
				['core-router-01', 'active', 'core', 'atlas', 'AT-9000', 64, '2026-05-20'],
				['core-router-02', 'active', 'core', 'atlas', 'AT-9000', 64, '2026-05-19'],
				['core-router-03', 'pending', 'core', 'orion', 'OR-7400', 48, '2026-05-17'],
				['core-router-04', 'deprecated', 'core', 'vertex', 'VX-500', 32, '2026-04-05'],
				['edge-router-01', 'active', 'edge', 'orion', 'OR-2200', 24, '2026-05-20'],
				['edge-router-02', 'active', 'edge', 'orion', 'OR-2200', 24, '2026-05-18'],
				['edge-router-03', 'inactive', 'edge', 'vertex', 'VX-320', 16, '2026-05-08'],
				['edge-router-04', 'active', 'edge', 'atlas', 'AT-4100', 32, '2026-05-15'],
				['edge-router-05', 'pending', 'edge', 'atlas', 'AT-4100', 32, '2026-05-20'],
				['edge-router-06', 'deprecated', 'edge', 'vertex', 'VX-320', 16, '2026-02-19'],
				['access-switch-01', 'active', 'access', 'vertex', 'VX-120', 48, '2026-05-20'],
				['access-switch-02', 'active', 'access', 'vertex', 'VX-120', 48, '2026-05-19'],
				['access-switch-03', 'active', 'access', 'orion', 'OR-1000', 24, '2026-05-14'],
				['access-switch-04', 'inactive', 'access', 'orion', 'OR-1000', 24, '2026-04-30'],
				['access-switch-05', 'pending', 'access', 'atlas', 'AT-1200', 12, '2026-05-16'],
				['access-switch-06', 'active', 'access', 'atlas', 'AT-1200', 12, '2026-05-20'],
				['access-switch-07', 'deprecated', 'access', 'vertex', 'VX-100', 8, '2026-01-20'],
				['access-switch-08', 'active', 'access', 'orion', 'OR-1000', 24, '2026-05-11'],
				['agg-switch-01', 'active', 'aggregation', 'atlas', 'AT-6000', 96, '2026-05-20'],
				['agg-switch-02', 'active', 'aggregation', 'atlas', 'AT-6000', 96, '2026-05-18'],
				['agg-switch-03', 'pending', 'aggregation', 'orion', 'OR-5200', 72, '2026-05-13'],
				['agg-switch-04', 'inactive', 'aggregation', 'vertex', 'VX-700', 48, '2026-04-17'],
				['agg-switch-05', 'active', 'aggregation', 'orion', 'OR-5200', 72, '2026-05-19'],
				['lab-router-01', 'inactive', 'edge', 'atlas', 'AT-4100', 32, '2026-03-21'],
				['lab-router-02', 'pending', 'core', 'vertex', 'VX-500', 32, '2026-05-06'],
				['lab-switch-01', 'active', 'access', 'vertex', 'VX-120', 48, '2026-05-17'],
				['lab-switch-02', 'deprecated', 'aggregation', 'orion', 'OR-5200', 72, '2025-11-01'],
				['dc-gateway-01', 'active', 'edge', 'orion', 'OR-7400', 48, '2026-05-20'],
				['dc-gateway-02', 'active', 'edge', 'orion', 'OR-7400', 48, '2026-05-19'],
				['dc-gateway-03', 'pending', 'edge', 'atlas', 'AT-9000', 64, '2026-04-25'],
			];

			return tuples.map(([name, status, role, vendor, model, ports, lastSeen], index): Device => ({
				id: `device-${String(index + 1)}`,
				name,
				status,
				role,
				hardware: { vendor, model },
				ports,
				lastSeen,
			}));
		}, []);

		const columns = useMemo<Array<DsColumnDef<Device>>>(() => {
			const labels: Record<string, string> = {
				active: 'Active',
				pending: 'Pending',
				inactive: 'Inactive',
				deprecated: 'Deprecated',
				core: 'Core',
				edge: 'Edge',
				access: 'Access',
				aggregation: 'Aggregation',
				atlas: 'Atlas',
				orion: 'Orion',
				vertex: 'Vertex',
			};

			return [
				{ accessorKey: 'name', header: 'Name' },
				{ accessorKey: 'status', header: 'Status', cell: (info) => labels[info.row.original.status] },
				{ accessorKey: 'role', header: 'Role', cell: (info) => labels[info.row.original.role] },
				{
					id: 'vendor',
					accessorFn: (row) => row.hardware.vendor,
					header: 'Vendor',
					cell: (info) => labels[info.row.original.hardware.vendor],
				},
				{ id: 'model', accessorFn: (row) => row.hardware.model, header: 'Model' },
				{ accessorKey: 'ports', header: 'Ports' },
				{ accessorKey: 'lastSeen', header: 'Last seen' },
			];
		}, []);

		const now = useMemo(() => new Date('2026-05-20T12:00:00Z'), []);

		const [value, setValue] = useState<DsFilterDocument>(emptyFilterDocument);
		const [activeToggles, setActiveToggles] = useState<ReadonlyArray<DsFilterPin>>([]);
		const [savedFilters, setSavedFilters] = useState<ReadonlyArray<DsFiltersBarSavedFilter>>([
			{
				id: 'saved-core',
				name: 'Active core',
				document: {
					conditions: [
						{ kind: 'field', field: 'status', operator: '=', value: ['active'] },
						{ kind: 'field', field: 'role', operator: 'IN', value: ['core'] },
					],
				},
			},
			{
				id: 'saved-recent-edge',
				name: 'Edge seen this week',
				document: {
					conditions: [
						{ kind: 'field', field: 'role', operator: 'IN', value: ['edge'] },
						{ kind: 'field', field: 'lastSeen', operator: '=', value: 'last7Days' },
					],
				},
			},
			{
				id: 'saved-attention',
				name: 'Needs attention',
				document: {
					conditions: [
						{ kind: 'field', field: 'status', operator: 'IN', value: ['inactive', 'pending'] },
						{ kind: 'field', field: 'ports', operator: '>', value: 40 },
					],
				},
			},
		]);

		const { rows, getPinCount } = useFilteredRows(devices, { fields, value, activeToggles, now });

		return (
			<DsStack direction="column" gap="var(--standard)">
				<DsFiltersBar
					fields={fields}
					value={value}
					activeToggles={activeToggles}
					defaultPins={[
						{ field: 'status', value: 'active' },
						{ field: 'status', value: 'pending' },
						{ field: 'role', value: 'core' },
						{ field: 'role', value: 'edge' },
					]}
					defaultExpanded
					resultCount={rows.length}
					getPinCount={getPinCount}
					savedFilters={{
						items: savedFilters,
						onSaveAs: (name, document) => {
							const id = `saved-${String(Date.now())}`;

							setSavedFilters((items) => [...items, { id, name, document }]);

							return id;
						},
						onUpdate: (id, document) =>
							setSavedFilters((items) =>
								items.map((item) => (item.id === id ? { ...item, document } : item)),
							),
						onRename: (id, name) =>
							setSavedFilters((items) => items.map((item) => (item.id === id ? { ...item, name } : item))),
						onDelete: (id) => setSavedFilters((items) => items.filter((item) => item.id !== id)),
					}}
					onValueChange={setValue}
					onActiveTogglesChange={setActiveToggles}
				/>

				<DsTable columns={columns} data={rows} stickyHeader bordered fullWidth />
			</DsStack>
		);
	},
};

/**
 * `locale` is nested by part. Each section is merged over its defaults, so set only the strings
 * you change. Strings that depend on a value, such as the result count, are functions. Operator
 * words go in `locale.operators` by field type, and built-in date preset labels in
 * `locale.datePresets`.
 */
export const Localized: Story = {
	parameters: {
		docs: { source: { type: 'code' } },
	},
	render: function Render() {
		const [savedFilters, setSavedFilters] = useState<ReadonlyArray<DsFiltersBarSavedFilter>>([
			{
				id: 'only-active',
				name: 'Only active',
				document: { conditions: [{ kind: 'field', field: 'status', operator: '=', value: ['active'] }] },
			},
		]);

		return (
			<DsFiltersBar
				fields={[
					{
						type: 'enum',
						id: 'status',
						label: 'Status',
						operators: ['=', '!='],
						options: [
							{ value: 'active', label: 'Active' },
							{ value: 'pending', label: 'Pending' },
						],
					},
					{ type: 'date', id: 'lastSeen', label: 'Last seen', presets: ['today', 'last7Days'] },
				]}
				defaultValue={{
					conditions: [
						{ kind: 'field', field: 'status', operator: '!=', value: ['pending'] },
						{ kind: 'field', field: 'lastSeen', operator: '=', value: 'last7Days' },
					],
				}}
				defaultPins={[
					{ field: 'status', value: 'active' },
					{ field: 'lastSeen', value: 'today' },
				]}
				defaultExpanded
				resultCount={3}
				savedFilters={{
					items: savedFilters,
					onSaveAs: (name, document) => {
						const id = `preset-${String(Date.now())}`;

						setSavedFilters((items) => [...items, { id, name, document }]);

						return id;
					},
					onUpdate: (id, document) =>
						setSavedFilters((items) => items.map((item) => (item.id === id ? { ...item, document } : item))),
					onRename: (id, name) =>
						setSavedFilters((items) => items.map((item) => (item.id === id ? { ...item, name } : item))),
					onDelete: (id) => setSavedFilters((items) => items.filter((item) => item.id !== id)),
				}}
				locale={{
					label: 'Refine results',
					expand: 'Show refinements',
					collapse: 'Hide refinements',
					summary: {
						resultCount: (count) => `${String(count)} matches`,
						activeSavedFilter: 'Preset',
						emptyLabel: 'Showing',
						emptyValue: 'Everything',
					},
					search: { label: 'Find', placeholder: 'Press ‘/’ to find', clear: 'Clear text' },
					viewSwitch: {
						label: 'Presentation',
						views: { filters: 'Quick filters', builder: 'Guided query' },
					},
					chips: { addFilter: 'Add refinement' },
					conditions: { title: 'Refinements', save: 'Apply' },
					builder: { title: 'Build a condition', save: 'Add condition' },
					savedFilters: {
						savedFilters: 'Presets',
						saveFilter: 'Save preset',
						saveAsNew: 'Save as a new preset',
					},
					clearAll: { label: 'Reset' },
					pinned: { label: 'Shortcuts' },
					operators: {
						enum: { '=': { label: 'matches' }, '!=': { label: 'excludes', symbol: '∌' } },
						date: { '=': { label: 'within' } },
					},
					datePresets: { today: 'Since midnight', last7Days: 'This past week' },
				}}
			/>
		);
	},
};

/**
 * Chips show `=`, `≠`, `>`, `≥`, `<` and `≤` as symbols, and `contains` and `does not contain` in
 * words. Set any operator's `symbol` through `locale.operators`, or with an operator object on the
 * field.
 */
export const OperatorWords: Story = {
	args: {
		fields: [
			{ type: 'text', id: 'name', label: 'Name' },
			{ type: 'text', id: 'description', label: 'Description' },
			{
				type: 'enum',
				id: 'status',
				label: 'Status',
				options: [
					{ value: 'active', label: 'Active' },
					{ value: 'deprecated', label: 'Deprecated' },
				],
			},
			{ type: 'number', id: 'ports', label: 'Ports' },
		],
		defaultValue: {
			conditions: [
				{ kind: 'field', field: 'name', operator: '~', value: 'core' },
				{ kind: 'field', field: 'description', operator: '!~', value: 'lab' },
				{ kind: 'field', field: 'status', operator: '!=', value: ['deprecated'] },
				{ kind: 'field', field: 'ports', operator: '>=', value: 24 },
			],
		},
		defaultExpanded: true,
		resultCount: 12,
	},
};

/**
 * Collapsed, the bar reads as one line: each condition as `Label operator: value;`, the search as
 * `Search: text;` (or `Scope: text;` with scopes), then `resultCount`. It starts collapsed unless
 * `defaultExpanded` is set.
 */
export const Collapsed: Story = {
	args: {
		fields: [
			{
				type: 'enum',
				id: 'status',
				label: 'Status',
				options: [
					{ value: 'active', label: 'Active' },
					{ value: 'deprecated', label: 'Deprecated' },
				],
			},
		],
		defaultValue: {
			conditions: [
				{ kind: 'search', text: 'router' },
				{ kind: 'field', field: 'status', operator: '!=', value: ['deprecated'] },
			],
		},
		resultCount: 12,
	},
};

/**
 * Without `fields`, the bar filters by free text only. The field holds the one applied search:
 * typing changes nothing until Enter or the Apply button, and the Clear button removes it. `/`
 * focuses the search from anywhere outside a text field or dialog.
 */
export const SearchOnly: Story = {
	args: {
		defaultExpanded: true,
		defaultValue: { conditions: [{ kind: 'search', text: 'router' }] },
	},
};

/**
 * `slotProps.search.scopes` names where the text is searched, for an API that searches in several
 * places. Focus the empty field or click the scope label to check scopes; at least one stays
 * checked, and each change applies at once. The search condition keeps `{ text, scopes }`, the
 * collapsed summary reads `Basic + Inputs: router`, and Clear all checks `defaultScopes` again.
 */
export const SearchScopes: Story = {
	args: {
		defaultExpanded: true,
		fields: [
			{
				type: 'enum',
				id: 'status',
				label: 'Status',
				options: [
					{ value: 'active', label: 'Active' },
					{ value: 'failed', label: 'Failed' },
				],
			},
		],
		defaultValue: {
			conditions: [{ kind: 'search', text: 'router', scopes: ['basic', 'inputs'] }],
		},
		slotProps: {
			search: {
				scopes: [
					{ value: 'basic', label: 'Basic' },
					{ value: 'inputs', label: 'Inputs' },
				],
				defaultScopes: ['basic'],
			},
		},
	},
};

/**
 * `slotProps.search.applyMode: 'change'` applies the search once the user stops typing for
 * `applyDelay` (300 ms by default), for data that filters fast. The field has no Apply button;
 * Enter applies at once.
 */
export const SearchAsYouType: Story = {
	parameters: {
		docs: { source: { type: 'code' } },
	},
	render: function Render(args) {
		const [value, setValue] = useState<DsFilterDocument>(emptyFilterDocument);
		const search = value.conditions.find((condition) => condition.kind === 'search');

		return (
			<DsStack direction="column" gap="var(--standard)">
				<DsFiltersBar
					{...args}
					defaultExpanded
					value={value}
					slotProps={{ search: { applyMode: 'change' } }}
					onValueChange={setValue}
				/>
				<DsTypography variant="body-sm-reg">Applied search: {search?.text ?? 'none'}</DsTypography>
			</DsStack>
		);
	},
};

/**
 * `views` limits the view switch to the listed views. With one view, as here, the switch is hidden.
 * With only the filters view, the add button shows a filter icon.
 */
export const Views: Story = {
	args: {
		defaultExpanded: true,
		views: ['filters'],
		fields: [
			{
				type: 'enum',
				id: 'status',
				label: 'Status',
				operators: ['='],
				options: [
					{ value: 'active', label: 'Active' },
					{ value: 'pending', label: 'Pending' },
				],
			},
		],
		defaultValue: {
			conditions: [{ kind: 'field', field: 'status', operator: '=', value: ['active'] }],
		},
	},
};

/**
 * `renderOption` draws an enum field's option rows, in the filters dialog and the query builder,
 * with a status badge. Chips, the collapsed summary and saved filters still show the
 * option's `label`.
 */
export const CustomOptionRows: Story = {
	parameters: {
		docs: { source: { type: 'code' } },
	},
	render: () => (
		<DsFiltersBar
			defaultExpanded
			fields={[
				{
					type: 'enum',
					id: 'result',
					label: 'Result',
					options: [
						{ value: 'passed', label: 'Passed' },
						{ value: 'warning', label: 'Warning' },
						{ value: 'failed', label: 'Failed' },
					],
					renderOption: (option) => (
						<DsStatusBadgeV2
							size="small"
							label={option.label}
							phase={
								option.value === 'passed'
									? 'result-succeeded'
									: option.value === 'warning'
										? 'result-warning'
										: 'result-failed'
							}
						/>
					),
				},
			]}
			defaultValue={{
				conditions: [{ kind: 'field', field: 'result', operator: 'IN', value: ['failed'] }],
			}}
		/>
	),
};

/**
 * Rules across fields act while the filters dialog or query builder is open, before Save.
 * `getDisabledReason` disables the Recurrence tab while Type is only Scheduled, and its tooltip
 * says why; `isOptionDisabled` disables single options the same way. `normalizeDraft` runs on open
 * and after each change: checking Regular or Moved sets Type to Recurrent.
 */
export const CoupledFields: Story = {
	parameters: {
		docs: { source: { type: 'code' } },
	},
	render: () => (
		<DsFiltersBar
			defaultExpanded
			fields={[
				{
					type: 'enum',
					id: 'type',
					label: 'Type',
					options: [
						{ value: 'scheduled', label: 'Scheduled' },
						{ value: 'recurrent', label: 'Recurrent' },
					],
				},
				{
					type: 'enum',
					id: 'recurrence',
					label: 'Recurrence',
					options: [
						{ value: 'regular', label: 'Regular' },
						{ value: 'moved', label: 'Moved' },
					],
					getDisabledReason: (draft) =>
						draft.conditions.some(
							(condition) =>
								condition.kind === 'field' &&
								condition.field === 'type' &&
								Array.isArray(condition.value) &&
								condition.value.length === 1 &&
								condition.value[0] === 'scheduled',
						)
							? 'Not available while Type is Scheduled'
							: undefined,
				},
			]}
			normalizeDraft={(draft) => {
				const { conditions } = draft;
				const isOnlyScheduled = (condition: DsFilterCondition) =>
					condition.kind === 'field' &&
					condition.field === 'type' &&
					Array.isArray(condition.value) &&
					condition.value.length === 1 &&
					condition.value[0] === 'scheduled';

				if (conditions.some(isOnlyScheduled)) {
					return {
						...draft,
						conditions: conditions.filter(
							(condition) => condition.kind !== 'field' || condition.field !== 'recurrence',
						),
					};
				}

				if (!conditions.some((condition) => condition.kind === 'field' && condition.field === 'recurrence')) {
					return draft;
				}

				const others = conditions.filter(
					(condition) => condition.kind !== 'field' || condition.field !== 'type',
				);
				return {
					...draft,
					conditions: [...others, { kind: 'field', field: 'type', operator: 'IN', value: ['recurrent'] }],
				};
			}}
		/>
	),
};

/**
 * `pins` build the pinned row below the bar: one group per field, one toggle per enum option or
 * date preset. Pin more from the filters dialog. `getPinCount` shows each toggle's count and
 * disables a toggle with none; see **With Table** for counts from `useFilteredRows`.
 */
export const Pinned: Story = {
	parameters: {
		docs: { source: { type: 'code' } },
	},
	render: () => (
		<DsFiltersBar
			fields={[
				{
					type: 'enum',
					id: 'status',
					label: 'Status',
					operators: ['='],
					options: [
						{ value: 'active', label: 'Active' },
						{ value: 'pending', label: 'Pending' },
						{ value: 'deprecated', label: 'Deprecated' },
					],
				},
				{
					type: 'date',
					id: 'lastSeen',
					label: 'Last seen',
					operators: ['='],
					presets: ['today', 'last7Days'],
				},
			]}
			defaultPins={[
				{ field: 'status', value: 'active' },
				{ field: 'status', value: 'deprecated' },
				{ field: 'lastSeen', value: 'today' },
			]}
			defaultActiveToggles={[{ field: 'status', value: 'active' }]}
			getPinCount={(pin) => (pin.value === 'deprecated' ? 0 : 8)}
		/>
	),
};

/**
 * Editors are searched on the server while the user types: `loadOptions` gets the search, the open
 * draft and an abort signal, and the bar shows loading, empty and error states. Here the mock server
 * answers after a short delay, narrows Editors to the Team checked in the same dialog, and fails
 * for the search `error`. Each condition keeps a snapshot of its selected options, so the chip below
 * shows names without a request, and the host reads each editor's instance ids from `data`.
 */
export const LoadedOptions: Story = {
	parameters: {
		docs: { source: { type: 'code' } },
	},
	render: function Render() {
		const [value, setValue] = useState<DsFilterDocument>({
			conditions: [
				{
					kind: 'field',
					id: 'editors-1',
					field: 'editors',
					operator: 'IN',
					value: ['u-1'],
					options: [
						{ value: 'u-1', label: 'Alice Moss', data: { team: 'core', instances: ['i-10', 'i-11'] } },
					],
				},
			],
		});
		const instances = value.conditions.flatMap((condition) =>
			condition.kind === 'field' && condition.field === 'editors'
				? (condition.options ?? []).flatMap((option) => (option.data as { instances: string[] }).instances)
				: [],
		);

		return (
			<DsStack direction="column" gap="var(--standard)">
				<DsFiltersBar
					fields={[
						{
							type: 'enum',
							id: 'team',
							label: 'Team',
							options: [
								{ value: 'core', label: 'Core' },
								{ value: 'edge', label: 'Edge' },
							],
						},
						{
							type: 'enum',
							id: 'editors',
							label: 'Editors',
							operators: ['IN', 'NOT IN'],
							loadOptions: (search, draft, signal) =>
								new Promise((resolve, reject) => {
									const timer = setTimeout(() => {
										if (search === 'error') {
											reject(new Error('The editors service is down'));

											return;
										}

										const teams = draft.conditions.flatMap((condition) =>
											condition.kind === 'field' && condition.field === 'team'
												? (condition.value as ReadonlyArray<string>)
												: [],
										);
										const editors = [
											{
												value: 'u-1',
												label: 'Alice Moss',
												data: { team: 'core', instances: ['i-10', 'i-11'] },
											},
											{ value: 'u-2', label: 'Bruno Hale', data: { team: 'core', instances: ['i-20'] } },
											{ value: 'u-3', label: 'Carla Reed', data: { team: 'edge', instances: ['i-30'] } },
											{ value: 'u-4', label: 'Dan Ortiz', data: { team: 'edge', instances: [] } },
										];

										resolve(
											editors.filter(
												(editor) =>
													editor.label.toLowerCase().includes(search.toLowerCase()) &&
													(!teams.length || teams.includes(editor.data.team)),
											),
										);
									}, 600);

									signal.addEventListener('abort', () => clearTimeout(timer));
								}),
						},
					]}
					value={value}
					defaultExpanded
					onValueChange={setValue}
				/>
				<DsTypography variant="body-sm-reg">Instances: {instances.join(', ') || 'none'}</DsTypography>
			</DsStack>
		);
	},
};

/**
 * A `tree` field picks nodes from a checkbox tree, with a search that narrows it to the matching
 * branches, in the filters dialog and in the query builder after `Category =`. Checking a parent
 * checks all its descendants and stores the parent with them; checking some children stores only
 * those children and leaves the parent indeterminate. The chip and the summary name only the
 * topmost fully checked nodes: here Routing and Security.
 */
export const TreeField: Story = {
	parameters: {
		docs: { source: { type: 'code' } },
	},
	render: () => (
		<DsFiltersBar
			defaultExpanded
			fields={[
				{
					type: 'tree',
					id: 'category',
					label: 'Category',
					nodes: [
						{
							value: 'network',
							label: 'Network infra',
							children: [
								{
									value: 'routing',
									label: 'Routing',
									children: [
										{ value: 'bgp', label: 'BGP' },
										{ value: 'ospf', label: 'OSPF' },
									],
								},
								{
									value: 'switching',
									label: 'Switching',
									children: [
										{ value: 'vlan', label: 'VLAN' },
										{ value: 'stp', label: 'STP' },
									],
								},
							],
						},
						{
							value: 'security',
							label: 'Security',
							children: [
								{ value: 'firewall', label: 'Firewall' },
								{ value: 'vpn', label: 'VPN' },
							],
						},
						{
							value: 'monitoring',
							label: 'Monitoring',
							children: [
								{ value: 'alerts', label: 'Alerts' },
								{ value: 'metrics', label: 'Metrics' },
							],
						},
					],
				},
			]}
			defaultValue={{
				conditions: [
					{
						kind: 'field',
						field: 'category',
						operator: '=',
						value: ['routing', 'bgp', 'ospf', 'security', 'firewall', 'vpn'],
					},
				],
			}}
		/>
	),
};

/**
 * A host binds its own side tree to the same controlled document: the side tree shows the Category
 * condition's value as its checked nodes, and writes back what `normalizeFilterTreeValue` makes of
 * its checks, the value the bar stores. Checking in either place updates the other.
 */
export const TreeSideTree: Story = {
	parameters: {
		docs: { source: { type: 'code' } },
	},
	render: function Render() {
		const nodes: ReadonlyArray<DsFilterTreeNode> = [
			{
				value: 'network',
				label: 'Network infra',
				children: [
					{
						value: 'routing',
						label: 'Routing',
						children: [
							{ value: 'bgp', label: 'BGP' },
							{ value: 'ospf', label: 'OSPF' },
						],
					},
					{
						value: 'switching',
						label: 'Switching',
						children: [
							{ value: 'vlan', label: 'VLAN' },
							{ value: 'stp', label: 'STP' },
						],
					},
				],
			},
			{
				value: 'security',
				label: 'Security',
				children: [
					{ value: 'firewall', label: 'Firewall' },
					{ value: 'vpn', label: 'VPN' },
				],
			},
			{
				value: 'monitoring',
				label: 'Monitoring',
				children: [
					{ value: 'alerts', label: 'Alerts' },
					{ value: 'metrics', label: 'Metrics' },
				],
			},
		];
		const [value, setValue] = useState<DsFilterDocument>({
			conditions: [{ kind: 'field', id: 'category-1', field: 'category', operator: '=', value: ['vlan'] }],
		});
		const isCategory = (condition: DsFilterCondition): condition is DsFilterFieldCondition =>
			condition.kind === 'field' && condition.field === 'category';
		const category = value.conditions.find(isCategory);
		const checked = (category?.value as ReadonlyArray<string> | undefined) ?? [];
		const toTreeNodes = (items: ReadonlyArray<DsFilterTreeNode>): DsTreeNode[] =>
			items.map((item) => ({
				id: item.value,
				name: item.label,
				...(item.children && { children: toTreeNodes(item.children) }),
			}));
		const collection = createDsTreeCollection(toTreeNodes(nodes));

		const handleCheckedChange = (next: string[]) => {
			const others = value.conditions.filter((condition) => !isCategory(condition));
			const normalized = normalizeFilterTreeValue(nodes, next);

			setValue({
				conditions: normalized.length
					? [
							...others,
							category
								? { ...category, value: normalized }
								: { kind: 'field', id: 'category-1', field: 'category', operator: '=', value: normalized },
						]
					: others,
			});
		};

		const renderNode = (node: DsTreeNode, indexPath: number[]): ReactNode => (
			<DsTree.NodeProvider key={node.id} node={node} indexPath={indexPath}>
				{node.children ? (
					<DsTree.Branch>
						<DsTree.BranchControl>
							<DsTree.BranchIndicator />
							<DsTree.NodeCheckbox />
							<DsTree.BranchText>{node.name}</DsTree.BranchText>
						</DsTree.BranchControl>
						<DsTree.BranchContent>
							{node.children.map((child, index) => renderNode(child, [...indexPath, index]))}
						</DsTree.BranchContent>
					</DsTree.Branch>
				) : (
					<DsTree.Item>
						<DsTree.ItemIndicator />
						<DsTree.NodeCheckbox />
						<DsTree.ItemText>{node.name}</DsTree.ItemText>
					</DsTree.Item>
				)}
			</DsTree.NodeProvider>
		);

		return (
			<DsStack direction="row" gap="var(--lg)" alignItems="flex-start">
				<DsStack width="240px" flex="none">
					<DsTree.Root
						collection={collection}
						checkedValue={[...checked]}
						defaultExpandedValue={['network', 'switching']}
						onCheckedChange={(details) => handleCheckedChange(details.checkedValue)}
					>
						<DsTree.Tree>
							{collection.rootNode.children?.map((node, index) => renderNode(node, [index]))}
						</DsTree.Tree>
					</DsTree.Root>
				</DsStack>
				<DsStack flex="1 1 0">
					<DsFiltersBar
						defaultExpanded
						fields={[{ type: 'tree', id: 'category', label: 'Category', nodes }]}
						value={value}
						onValueChange={setValue}
					/>
				</DsStack>
			</DsStack>
		);
	},
};

/**
 * A `group` field is one filter made of parts that always go together. Its condition holds
 * `{ [partId]: value }` for the filled parts; they combine with AND, and an empty optional part
 * means "any". It shows as one chip: hover it to see each part, or click a part to open the query
 * builder with that part selected.
 *
 * Depth and Relationship are required. Workflow name loads its options for the checked
 * categories, and Version for the chosen name, so changing Category clears both. In the filters
 * dialog `renderParts` places the parts: Depth and Relationship side by side, UUID on its own row,
 * then Category, Workflow name and Version in three columns, in a dialog widened through
 * `slotProps.conditions.dialog`. In the query builder each part is a box that can be edited, and the
 * optional ones added (`+ Version`) or removed.
 */
export const EmbeddedWorkflows: Story = {
	parameters: {
		docs: { source: { type: 'code' } },
	},
	render: function Render(args) {
		const workflowNames: Record<string, DsFilterOption[]> = {
			routing: [
				{ value: 'bgp-check', label: 'BGP session check' },
				{ value: 'route-audit', label: 'Route audit' },
			],
			switching: [{ value: 'vlan-sync', label: 'VLAN sync' }],
			security: [
				{ value: 'firewall-audit', label: 'Firewall audit' },
				{ value: 'vpn-rotation', label: 'VPN key rotation' },
			],
		};
		const workflowVersions: Record<string, string[]> = {
			'bgp-check': ['1.0', '1.1'],
			'route-audit': ['2.0'],
			'vlan-sync': ['1.0'],
			'firewall-audit': ['1.0', '1.1', '2.0'],
			'vpn-rotation': ['3.2'],
		};

		const partsOf = (draft: DsFilterDocument): DsFilterGroupValue => {
			const condition = draft.conditions.find(
				(item): item is DsFilterFieldCondition => item.kind === 'field' && item.field === 'workflows',
			);

			return (condition?.value ?? {}) as DsFilterGroupValue;
		};

		const workflows: DsFilterGroupField = {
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
					loadOptions: (search, draft) => {
						const category = partsOf(draft).category?.value ?? [];
						const categories = typeof category === 'string' ? [category] : category;

						return Promise.resolve(
							categories
								.flatMap((item) => workflowNames[item] ?? [])
								.filter((name) => name.label.toLowerCase().includes(search.toLowerCase())),
						);
					},
				},
				{
					id: 'version',
					label: 'Version',
					type: 'enum',
					dependsOn: 'name',
					loadOptions: (search, draft) => {
						const name = partsOf(draft).name?.value;
						const versions = typeof name === 'string' ? (workflowVersions[name] ?? []) : [];

						return Promise.resolve(
							versions
								.filter((version) => version.includes(search))
								.map((version) => ({ value: version, label: version })),
						);
					},
				},
			],
			renderParts: (parts) => {
				const cell = (part: ReactNode) => (
					<DsStack flex={1} className={styles.layoutCell}>
						{part}
					</DsStack>
				);

				return (
					<DsStack direction="column" gap="var(--md)">
						<DsStack direction="row" gap="var(--md)">
							{cell(parts.depth)}
							{cell(parts.relationship)}
						</DsStack>
						{parts.uuid}
						<DsStack direction="row" gap="var(--md)">
							{cell(parts.category)}
							{cell(parts.name)}
							{cell(parts.version)}
						</DsStack>
					</DsStack>
				);
			},
		};

		const [value, setValue] = useState<DsFilterDocument>({
			conditions: [
				{
					kind: 'field',
					id: 'workflows-1',
					field: 'workflows',
					operator: '=',
					value: {
						depth: { operator: '=', value: 'direct' },
						relationship: { operator: '=', value: 'children' },
						category: { operator: '=', value: ['security'] },
						name: { operator: '=', value: 'firewall-audit' },
					},
					options: [
						{ value: 'direct', label: 'Direct', part: 'depth' },
						{ value: 'children', label: 'Children', part: 'relationship' },
						{ value: 'security', label: 'Security', part: 'category' },
						{ value: 'firewall-audit', label: 'Firewall audit', part: 'name' },
					],
				},
			],
		});

		return (
			<DsStack direction="column" gap="var(--standard)">
				<DsFiltersBar
					{...args}
					fields={[workflows]}
					value={value}
					defaultExpanded
					slotProps={{ conditions: { dialog: { style: { inlineSize: 'min(800px, 90vw)' } } } }}
					onValueChange={setValue}
				/>
				<DsTypography variant="body-sm-reg">Value: {JSON.stringify(partsOf(value))}</DsTypography>
			</DsStack>
		);
	},
};

/**
 * `renderParts` lays out a group's parts in the filters dialog however the design needs. Here the
 * two parts of **Last edited** sit side by side as columns, split by a divider: each keeps its
 * title, and Editor searches and scrolls its own list. A part's label, control, value and
 * dependencies stay with the bar; the layout only places them.
 */
export const GroupColumns: Story = {
	parameters: {
		docs: { source: { type: 'code' } },
	},
	render: function Render(args) {
		const lastEdited: DsFilterGroupField = {
			type: 'group',
			id: 'lastEdited',
			label: 'Last edited',
			parts: [
				{
					id: 'editor',
					label: 'Editor',
					type: 'enum',
					options: [
						'Alex Morgan',
						'Blake Carter',
						'Casey Brooks',
						'Dana Ellis',
						'Drew Foster',
						'Emery Grant',
						'Finley Hayes',
						'Harper Irwin',
						'Jordan Kemp',
						'Morgan Lane',
					].map((name) => ({ value: name.toLowerCase().replace(' ', '-'), label: name })),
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
						{ value: 'month', label: 'Last 30 days' },
						{ value: 'any', label: 'Any time' },
					],
				},
			],
			renderParts: (parts) => (
				<DsStack direction="row" gap="var(--md)" alignItems="stretch">
					<DsStack flex={1} className={styles.layoutCell}>
						{parts.editor}
					</DsStack>
					<DsDivider orientation="vertical" />
					<DsStack flex={1} className={styles.layoutCell}>
						{parts.time}
					</DsStack>
				</DsStack>
			),
		};

		const [value, setValue] = useState<DsFilterDocument>({
			conditions: [
				{
					kind: 'field',
					id: 'last-edited-1',
					field: 'lastEdited',
					operator: '=',
					value: {
						editor: { operator: '=', value: ['blake-carter', 'dana-ellis'] },
						time: { operator: '=', value: 'week' },
					},
					options: [
						{ value: 'blake-carter', label: 'Blake Carter', part: 'editor' },
						{ value: 'dana-ellis', label: 'Dana Ellis', part: 'editor' },
						{ value: 'week', label: 'Last 7 days', part: 'time' },
					],
				},
			],
		});

		return (
			<DsFiltersBar
				{...args}
				fields={[lastEdited]}
				value={value}
				defaultExpanded
				slotProps={{ conditions: { dialog: { style: { inlineSize: 'min(760px, 90vw)' } } } }}
				onValueChange={setValue}
			/>
		);
	},
};

/**
 * A group part lists the `operators` it offers, like a scalar field; a part that lists none offers
 * only `=`. Workflow name offers `=`, `!=`, `contains` and `does not contain`, and Category offers
 * `=` and `!=`, so each shows an operator select next to its value in the filters dialog and the
 * query builder. The chip shows each part with its operator.
 */
export const GroupPartOperators: Story = {
	parameters: {
		docs: { source: { type: 'code' } },
	},
	render: function Render(args) {
		const workflows: DsFilterGroupField = {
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
					id: 'category',
					label: 'Category',
					type: 'enum',
					operators: ['=', '!='],
					options: [
						{ value: 'network', label: 'Network' },
						{ value: 'security', label: 'Security' },
						{ value: 'storage', label: 'Storage' },
					],
				},
				{
					id: 'name',
					label: 'Workflow name',
					type: 'text',
					operators: ['=', '!=', '~', '!~'],
				},
			],
		};

		const [value, setValue] = useState<DsFilterDocument>({
			conditions: [
				{
					kind: 'field',
					id: 'workflows-1',
					field: 'workflows',
					operator: '=',
					value: {
						depth: { operator: '=', value: 'direct' },
						category: { operator: '!=', value: ['storage'] },
						name: { operator: '!~', value: 'audit' },
					},
					options: [
						{ value: 'direct', label: 'Direct', part: 'depth' },
						{ value: 'storage', label: 'Storage', part: 'category' },
					],
				},
			],
		});

		return (
			<DsFiltersBar {...args} fields={[workflows]} value={value} defaultExpanded onValueChange={setValue} />
		);
	},
};

/**
 * The product owns the items and persists them; every callback may return a Promise, and the
 * control that launched it stays loading until it settles. Save as returns the new id, which
 * becomes the **Active saved filter**.
 */
export const SavedFilters: Story = {
	parameters: {
		docs: { source: { type: 'code' } },
	},
	render: function Render() {
		const [items, setItems] = useState<ReadonlyArray<DsFiltersBarSavedFilter>>([
			{
				id: 'active',
				name: 'Active',
				document: { conditions: [{ kind: 'field', field: 'status', operator: '=', value: ['active'] }] },
			},
			{
				id: 'core-or-edge',
				name: 'Core or edge',
				document: { conditions: [{ kind: 'field', field: 'role', operator: '=', value: ['core', 'edge'] }] },
			},
		]);

		// Stands in for a request to the backend
		const persist = () => new Promise((resolve) => setTimeout(resolve, 600));

		return (
			<DsFiltersBar
				fields={[
					{
						type: 'enum',
						id: 'status',
						label: 'Status',
						operators: ['='],
						options: [
							{ value: 'active', label: 'Active' },
							{ value: 'pending', label: 'Pending' },
						],
					},
					{
						type: 'enum',
						id: 'role',
						label: 'Role',
						operators: ['='],
						options: [
							{ value: 'core', label: 'Core' },
							{ value: 'edge', label: 'Edge' },
						],
					},
				]}
				defaultExpanded
				savedFilters={{
					items,
					onSaveAs: async (name, document) => {
						await persist();
						const id = `saved-${String(Date.now())}`;

						setItems((current) => [...current, { id, name, document }]);

						return id;
					},
					onUpdate: async (id, document) => {
						await persist();
						setItems((current) => current.map((item) => (item.id === id ? { ...item, document } : item)));
					},
					onRename: async (id, name) => {
						await persist();
						setItems((current) => current.map((item) => (item.id === id ? { ...item, name } : item)));
					},
					onDelete: async (id) => {
						await persist();
						setItems((current) => current.filter((item) => item.id !== id));
					},
				}}
			/>
		);
	},
};

/**
 * `slotProps` forwards props to one part. Here `search.ref` lets a button focus the search, and
 * `builder.suggestedFields` lists Role first in the query builder.
 */
export const SlotProps: Story = {
	parameters: {
		docs: { source: { type: 'code' } },
	},
	render: function Render() {
		const searchRef = useRef<HTMLInputElement>(null);

		return (
			<DsStack direction="column" gap="var(--standard)">
				<DsButtonV3 variant="secondary" size="small" onClick={() => searchRef.current?.focus()}>
					Focus search
				</DsButtonV3>

				<DsFiltersBar
					fields={[
						{ type: 'text', id: 'name', label: 'Name', operators: ['~'] },
						{
							type: 'enum',
							id: 'status',
							label: 'Status',
							operators: ['='],
							options: [
								{ value: 'active', label: 'Active' },
								{ value: 'pending', label: 'Pending' },
							],
						},
						{
							type: 'enum',
							id: 'role',
							label: 'Role',
							operators: ['='],
							options: [
								{ value: 'core', label: 'Core' },
								{ value: 'edge', label: 'Edge' },
							],
						},
					]}
					defaultExpanded
					defaultView="builder"
					slotProps={{
						search: { ref: searchRef },
						builder: { suggestedFields: ['role', 'status'] },
					}}
				/>
			</DsStack>
		);
	},
};
