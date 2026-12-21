import { describe, expect, it, vi } from 'vitest';
import type {
	DsFilterCondition,
	DsFilterFieldCondition,
	DsFilterGroupValue,
} from '../../ds-filters-bar.types';
import { resolveFields, resolveScalarField } from '../../resolve-fields';
import { defaultDsFiltersBarBuilderLocale } from './ds-filters-bar-builder.types';
import {
	type BuilderDraft,
	activateBuilderGroupPart,
	addBuilderGroupPart,
	builderDraftConditions,
	builderDraftFromCondition,
	builderGroup,
	builderOptionLoader,
	builderScalar,
	chooseBuilderOption,
	describeBuilderGroup,
	describeBuilderStep,
	emptyBuilderDraft,
	heldOptionValues,
	normalizeBuilderDraft,
	removeBuilderGroupPart,
	revisitBuilderStep,
	setBuilderGroupPart,
	setBuilderGroupPartOperator,
	setBuilderInput,
	toFieldCondition,
} from './ds-filters-bar-builder.utils';

const FIELDS = resolveFields([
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
			{ type: 'text', id: 'vendor', label: 'Vendor', operators: [{ value: '=', label: 'Equal' }] },
		],
	},
	{ type: 'text', id: 'output', label: 'Output', operators: [{ value: '=', label: 'Equal' }] },
	{
		type: 'enum',
		id: 'status',
		label: 'Status',
		operators: [
			{ value: '=', label: 'equals' },
			{ value: '!=', label: 'not equals' },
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
]);

const SUGGESTED = ['input', 'missing', 'status', 'input'];

const viewOf = (draft: BuilderDraft) =>
	describeBuilderStep(FIELDS, draft, SUGGESTED, defaultDsFiltersBarBuilderLocale);

const choose = (draft: BuilderDraft, id: string) => {
	const choice = viewOf(draft).choices.find((item) => item.id === id);

	if (!choice) {
		throw new Error(`No choice ${id}`);
	}

	return chooseBuilderOption(FIELDS, draft, choice);
};

describe('query builder draft', () => {
	it('offers suggested fields, then searches every field', () => {
		expect(viewOf(emptyBuilderDraft()).choices.map((choice) => choice.id)).toEqual(['input', 'status']);

		const searching = setBuilderInput(FIELDS, emptyBuilderDraft(), 'out');

		expect(viewOf(searching).choices.map((choice) => choice.label)).toEqual(['Output']);
	});

	it('builds a compound text condition and emphasizes only the value', () => {
		let draft = choose(emptyBuilderDraft(), 'input');
		draft = choose(draft, 'name');
		draft = choose(draft, '~');
		draft = setBuilderInput(FIELDS, draft, ' AAA ');

		expect(viewOf(draft).path.map((segment) => [segment.text, segment.emphasized])).toEqual([
			['Input', false],
			['Name', false],
			['Contains', false],
			['AAA', true],
		]);
		expect(toFieldCondition(FIELDS, draft)).toEqual({
			kind: 'field',
			field: 'input',
			subfield: 'name',
			operator: '~',
			value: 'AAA',
		});
	});

	it('skips the operator for an enum and stores one option', () => {
		let draft = choose(emptyBuilderDraft(), 'status');

		expect(viewOf(draft).caption).toBe('Select a value');
		expect(viewOf(draft).choices.map((choice) => choice.label)).toEqual(['Active', 'Pending']);

		draft = choose(draft, 'active');

		expect(toFieldCondition(FIELDS, draft)).toEqual({
			kind: 'field',
			field: 'status',
			operator: '=',
			value: ['active'],
			options: [{ value: 'active', label: 'Active' }],
		});
	});

	it('accepts only a complete number', () => {
		let draft = setBuilderInput(FIELDS, emptyBuilderDraft(), 'par');
		draft = choose(draft, 'parents');
		draft = choose(draft, '>');
		draft = setBuilderInput(FIELDS, draft, '12.');

		expect(toFieldCondition(FIELDS, draft)).toBeNull();

		draft = setBuilderInput(FIELDS, draft, '12.5');

		expect(toFieldCondition(FIELDS, draft)?.value).toBe(12.5);
	});

	it('stores a date preset value and shows its label', () => {
		let draft = setBuilderInput(FIELDS, emptyBuilderDraft(), 'last');
		draft = choose(draft, 'lastRun');
		draft = choose(draft, '=');
		draft = choose(draft, 'today');

		expect(viewOf(draft).inputValue).toBe('Today');
		expect(viewOf(draft).path.at(-1)).toEqual({ key: 'value', text: 'Today', emphasized: true });
		expect(toFieldCondition(FIELDS, draft)?.value).toBe('today');
	});

	it('clears the search once a field is chosen', () => {
		const searching = setBuilderInput(FIELDS, emptyBuilderDraft(), 'stat');
		const draft = choose(searching, 'status');

		expect(draft.query).toBe('');
		expect(viewOf(draft).placeholder).toBe('Search value');
	});
});

describe('revisiting a step from the selection path', () => {
	const nameContains = builderDraftFromCondition(FIELDS, {
		kind: 'field',
		id: 'c1',
		field: 'input',
		subfield: 'name',
		operator: '~',
		value: 'AAA',
	});
	const vendorEquals = builderDraftFromCondition(FIELDS, {
		kind: 'field',
		id: 'c1',
		field: 'input',
		subfield: 'vendor',
		operator: '=',
		value: 'AAA',
	});

	it('shows the revisited step with the current choice selected and keeps the path', () => {
		const draft = revisitBuilderStep(nameContains, 'subfield');
		const view = viewOf(draft);

		expect(view.caption).toBe('Select a subfield');
		expect(view.selectedChoiceId).toBe('name');
		expect(view.inputValue).toBe('');
		expect(view.path.map((segment) => segment.text)).toEqual(['Input', 'Name', 'Contains', 'AAA']);
		expect(toFieldCondition(FIELDS, draft)).toEqual(toFieldCondition(FIELDS, nameContains));
	});

	it.each(['field', 'subfield', 'operator'] as const)(
		'returns to the value step when the same %s is chosen again',
		(step) => {
			const draft = revisitBuilderStep(nameContains, step);
			const id = viewOf(draft).selectedChoiceId ?? '';

			expect(choose(draft, id)).toEqual(nameContains);
		},
	);

	it('keeps the operator and value when the new subfield supports them', () => {
		const draft = choose(revisitBuilderStep(vendorEquals, 'subfield'), 'name');

		expect(draft.revisit).toBeNull();
		expect(toFieldCondition(FIELDS, draft)).toEqual({
			kind: 'field',
			field: 'input',
			subfield: 'name',
			operator: '=',
			value: 'AAA',
		});
	});

	it('drops the operator and value when the new subfield does not offer the operator', () => {
		const draft = choose(revisitBuilderStep(nameContains, 'subfield'), 'vendor');

		expect(draft).toMatchObject({ subfieldId: 'vendor', operator: null, valueText: '' });
		expect(viewOf(draft).caption).toBe('Select an operator');
	});

	it('keeps the value when the operator changes', () => {
		const draft = choose(revisitBuilderStep(nameContains, 'operator'), '=');

		expect(toFieldCondition(FIELDS, draft)).toMatchObject({ operator: '=', value: 'AAA' });
	});

	it('starts over from a different top field', () => {
		const draft = choose(revisitBuilderStep(nameContains, 'field'), 'status');

		expect(draft).toEqual({ ...emptyBuilderDraft(), fieldId: 'status', operator: '=' });
	});

	describe('with subfields of other types', () => {
		const DEVICE = resolveFields([
			{
				type: 'compound',
				id: 'device',
				label: 'Device',
				subfields: [
					{
						type: 'enum',
						id: 'kind',
						label: 'Kind',
						options: [
							{ value: 'router', label: 'Router' },
							{ value: 'switch', label: 'Switch' },
						],
					},
					{
						type: 'enum',
						id: 'model',
						label: 'Model',
						options: [{ value: 'router', label: 'Router' }],
					},
					{ type: 'number', id: 'ports', label: 'Ports' },
				],
			},
		]);
		const deviceKind = (value: string) =>
			builderDraftFromCondition(DEVICE, {
				kind: 'field',
				id: 'd1',
				field: 'device',
				subfield: 'kind',
				operator: '!=',
				value: [value],
			});
		const chooseSubfield = (draft: BuilderDraft, id: string) =>
			chooseBuilderOption(DEVICE, revisitBuilderStep(draft, 'subfield'), {
				kind: 'subfield',
				id,
				label: id,
			});

		it('keeps an enum option the new subfield lists, with its operator', () => {
			expect(toFieldCondition(DEVICE, chooseSubfield(deviceKind('router'), 'model'))).toEqual({
				kind: 'field',
				field: 'device',
				subfield: 'model',
				operator: '!=',
				value: ['router'],
				options: [{ value: 'router', label: 'Router' }],
			});
		});

		it('drops an enum option the new subfield does not list', () => {
			expect(chooseSubfield(deviceKind('switch'), 'model')).toMatchObject({
				operator: '!=',
				optionValue: null,
			});
		});

		it('drops the operator and value for a subfield of another type', () => {
			expect(chooseSubfield(deviceKind('router'), 'ports')).toMatchObject({
				subfieldId: 'ports',
				operator: null,
				optionValue: null,
				valueText: '',
			});
		});
	});
});

describe('builderDraftFromCondition', () => {
	it.each<DsFilterFieldCondition>([
		{ kind: 'field', id: 'c1', field: 'input', subfield: 'name', operator: '~', value: 'AAA' },
		{
			kind: 'field',
			id: 'c2',
			field: 'status',
			operator: '!=',
			value: ['pending'],
			options: [{ value: 'pending', label: 'Pending' }],
		},
		{ kind: 'field', id: 'c3', field: 'parents', operator: '>', value: 12.5 },
		{ kind: 'field', id: 'c4', field: 'lastRun', operator: '=', value: 'today' },
	])('fills every step from a condition the builder can hold: $field', (condition) => {
		const rebuilt = toFieldCondition(FIELDS, builderDraftFromCondition(FIELDS, condition));

		expect({ ...rebuilt, id: condition.id }).toEqual(condition);
	});

	it('shows the condition as the selection path', () => {
		const draft = builderDraftFromCondition(FIELDS, {
			kind: 'field',
			id: 'c1',
			field: 'input',
			subfield: 'name',
			operator: '~',
			value: 'AAA',
		});

		expect(viewOf(draft).path.map((segment) => segment.text)).toEqual(['Input', 'Name', 'Contains', 'AAA']);
		expect(viewOf(draft).inputValue).toBe('AAA');
	});

	it('opens an enum with several values at its value step, keeping the operator', () => {
		const draft = builderDraftFromCondition(FIELDS, {
			kind: 'field',
			id: 'c1',
			field: 'status',
			operator: '!=',
			value: ['active', 'pending'],
		});

		expect(draft).toEqual({ ...emptyBuilderDraft(), fieldId: 'status', operator: '!=' });
		expect(viewOf(draft).caption).toBe('Select a value');
		expect(toFieldCondition(FIELDS, draft)).toBeNull();
	});

	it('opens a range at its value step with the value empty', () => {
		const draft = builderDraftFromCondition(FIELDS, {
			kind: 'field',
			id: 'c1',
			field: 'lastRun',
			operator: '=',
			value: { from: '2024-01-01', to: null },
		});

		expect(draft).toEqual({ ...emptyBuilderDraft(), fieldId: 'lastRun', operator: '=' });
		expect(viewOf(draft).placeholder).toBe('Value');
	});

	it('drops an operator the field does not offer, reopening at the operator step', () => {
		const draft = builderDraftFromCondition(FIELDS, {
			kind: 'field',
			id: 'c1',
			field: 'input',
			subfield: 'vendor',
			operator: '~',
			value: 'Acme',
		});

		expect(draft).toEqual({ ...emptyBuilderDraft(), fieldId: 'input', subfieldId: 'vendor' });
		expect(viewOf(draft).caption).toBe('Select an operator');
	});

	it('starts empty for a field missing from the schema', () => {
		expect(
			builderDraftFromCondition(FIELDS, {
				kind: 'field',
				id: 'c1',
				field: 'gone',
				operator: '=',
				value: 'x',
			}),
		).toEqual(emptyBuilderDraft());
	});
});

describe('builder draft conditions', () => {
	const STATUS: DsFilterFieldCondition = {
		kind: 'field',
		id: 'status-id',
		field: 'status',
		operator: '=',
		value: ['active'],
	};
	const OUTPUT: DsFilterFieldCondition = {
		kind: 'field',
		id: 'output-id',
		field: 'output',
		operator: '=',
		value: 'log',
	};
	const keep = (draft: ReadonlyArray<DsFilterCondition>) => draft;

	it('adds a new condition and replaces one with the same id', () => {
		const added = { ...STATUS, id: 'new-id' };
		const replaced = { ...STATUS, value: ['pending'] };

		expect(builderDraftConditions([OUTPUT], added, keep)).toEqual([OUTPUT, added]);
		expect(builderDraftConditions([STATUS, OUTPUT], replaced, keep)).toEqual([replaced, OUTPUT]);
	});

	it('passes the conditions through normalizeDraft', () => {
		const normalize = vi.fn((draft: ReadonlyArray<DsFilterCondition>) => draft.slice(1));

		expect(builderDraftConditions([OUTPUT], STATUS, normalize)).toEqual([STATUS]);
		expect(normalize).toHaveBeenCalledWith([OUTPUT, STATUS]);
	});

	it('marks enum options disabled and drawn from the field', () => {
		const fields = resolveFields([
			{
				type: 'enum',
				id: 'status',
				label: 'Status',
				options: [
					{ value: 'active', label: 'Active' },
					{ value: 'pending', label: 'Pending' },
				],
				renderOption: (option) => `${option.label} badge`,
				isOptionDisabled: (option, draft) => option.value === 'pending' && draft.conditions.length > 0,
			},
		]);
		const draft = chooseBuilderOption(fields, emptyBuilderDraft(), {
			kind: 'field',
			id: 'status',
			label: 'Status',
		});

		const view = describeBuilderStep(fields, draft, undefined, defaultDsFiltersBarBuilderLocale, {
			conditions: [OUTPUT],
		});

		expect(view.choices).toEqual([
			{ kind: 'option', id: 'active', label: 'Active', content: 'Active badge' },
			{ kind: 'option', id: 'pending', label: 'Pending', content: 'Pending badge', disabled: true },
		]);
	});

	it('follows the built condition as normalizeDraft changed or removed it', () => {
		const draft = builderDraftFromCondition(FIELDS, STATUS);
		const changed = { ...STATUS, value: ['pending'] };

		expect(normalizeBuilderDraft(FIELDS, draft, STATUS, [STATUS, OUTPUT])).toBe(draft);
		expect(normalizeBuilderDraft(FIELDS, draft, STATUS, [changed])).toEqual(
			builderDraftFromCondition(FIELDS, changed),
		);
		expect(normalizeBuilderDraft(FIELDS, draft, STATUS, [OUTPUT])).toEqual({
			...draft,
			optionValue: null,
			selectedOption: null,
		});
	});
});

describe('tree field in the query builder', () => {
	const TREE_FIELDS = resolveFields([
		{
			type: 'tree',
			id: 'category',
			label: 'Category',
			nodes: [
				{
					value: 'routing',
					label: 'Routing',
					children: [
						{ value: 'bgp', label: 'BGP' },
						{ value: 'ospf', label: 'OSPF' },
					],
				},
				{ value: 'security', label: 'Security' },
			],
		},
	]);
	const treeView = (draft: BuilderDraft) =>
		describeBuilderStep(TREE_FIELDS, draft, undefined, defaultDsFiltersBarBuilderLocale);
	const chooseIn = (draft: BuilderDraft, id: string) => {
		const choice = treeView(draft).choices.find((item) => item.id === id);

		if (!choice) {
			throw new Error(`No choice ${id}`);
		}

		return chooseBuilderOption(TREE_FIELDS, draft, choice);
	};

	it('goes from field to operator to a value step that shows the tree and searches it', () => {
		const atOperator = chooseIn(emptyBuilderDraft(), 'category');

		expect(treeView(atOperator).choices.map((choice) => choice.label)).toEqual(['is', 'is not']);

		const atValue = setBuilderInput(TREE_FIELDS, chooseIn(atOperator, '='), 'bg');

		expect(atValue.query).toBe('bg');
		expect(treeView(atValue)).toMatchObject({
			inputMode: 'search',
			showsTree: true,
			caption: null,
			choices: [],
			inputValue: 'bg',
		});
	});

	it('builds nothing until a node is checked, then names the topmost nodes in the path', () => {
		const atValue: BuilderDraft = { ...emptyBuilderDraft(), fieldId: 'category', operator: '=' };

		expect(toFieldCondition(TREE_FIELDS, atValue)).toBeNull();

		const checked: BuilderDraft = { ...atValue, treeValues: ['routing', 'bgp', 'ospf', 'security'] };

		expect(toFieldCondition(TREE_FIELDS, checked)).toEqual({
			kind: 'field',
			field: 'category',
			operator: '=',
			value: ['routing', 'bgp', 'ospf', 'security'],
			options: [
				{ value: 'routing', label: 'Routing' },
				{ value: 'bgp', label: 'BGP', parent: 'routing' },
				{ value: 'ospf', label: 'OSPF', parent: 'routing' },
				{ value: 'security', label: 'Security' },
			],
		});
		expect(treeView(checked).path.at(-1)).toEqual({
			key: 'value',
			text: 'Routing, Security',
			emphasized: true,
		});
	});

	it('opens a tree condition at its value step with its nodes checked', () => {
		const options = [{ value: 'gone', label: 'Gone' }];
		const condition: DsFilterFieldCondition = {
			kind: 'field',
			id: 'c1',
			field: 'category',
			operator: '!=',
			value: ['bgp', 'gone'],
			options,
		};

		expect(builderDraftFromCondition(TREE_FIELDS, condition)).toMatchObject({
			fieldId: 'category',
			operator: '!=',
			treeValues: ['bgp', 'gone'],
			treeOptions: options,
		});
	});
});

describe('builderOptionLoader', () => {
	it('passes the search to an enum loader', () => {
		const loadOptions = vi.fn();

		expect(
			builderOptionLoader(resolveScalarField({ type: 'enum', id: 'status', label: 'Status', loadOptions })),
		).toBe(loadOptions);
	});

	it('loads a whole tree, without the search', async () => {
		const loadOptions = vi.fn().mockResolvedValue([]);
		const signal = new AbortController().signal;
		const draft = { conditions: [] };

		await builderOptionLoader(
			resolveScalarField({ type: 'tree', id: 'category', label: 'Category', loadOptions }),
		)?.('rout', draft, signal);

		expect(loadOptions).toHaveBeenCalledWith(draft, signal);
	});

	it('loads nothing for other fields or before a field is chosen', () => {
		expect(
			builderOptionLoader(resolveScalarField({ type: 'text', id: 'name', label: 'Name' })),
		).toBeUndefined();
		expect(builderOptionLoader(null)).toBeUndefined();
	});
});

describe('group field in the query builder', () => {
	const GROUP_FIELDS = resolveFields([
		{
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
					type: 'single-select',
					options: [
						{ value: 'network', label: 'Network' },
						{ value: 'security', label: 'Security' },
					],
				},
				{ id: 'name', label: 'Workflow name', type: 'single-select', dependsOn: 'category' },
				{
					id: 'version',
					label: 'Version',
					type: 'enum',
					dependsOn: 'name',
					options: [
						{ value: 'v1', label: '1.0' },
						{ value: 'v2', label: '2.0' },
					],
				},
			],
		},
	]);
	const [GROUP] = GROUP_FIELDS;

	if (GROUP?.type !== 'group') {
		throw new Error('No group field');
	}

	const LOADED_NAMES = [
		{ value: 'backup', label: 'Backup' },
		{ value: 'restore', label: 'Restore' },
	];
	const FILLED_VALUE: DsFilterGroupValue = {
		depth: { operator: '=', value: 'all' },
		relationship: { operator: '=', value: 'children' },
		category: { operator: '=', value: 'network' },
		name: { operator: '=', value: 'backup' },
	};
	const FILLED: DsFilterFieldCondition = {
		kind: 'field',
		id: 'c1',
		field: 'workflows',
		operator: '=',
		value: FILLED_VALUE,
		options: [
			{ value: 'all', label: 'All levels', part: 'depth' },
			{ value: 'children', label: 'Children', part: 'relationship' },
			{ value: 'network', label: 'Network', part: 'category' },
			{ value: 'backup', label: 'Backup', part: 'name' },
		],
	};

	const chosen = () =>
		chooseBuilderOption(GROUP_FIELDS, emptyBuilderDraft(), {
			kind: 'field',
			id: 'workflows',
			label: 'Embedded workflows',
		});

	const boxesOf = (draft: BuilderDraft) =>
		describeBuilderGroup(GROUP, draft).boxes.map(({ part, names, missing }) => ({
			id: part.id,
			names,
			missing,
		}));

	it('opens the group step with the defaults and the first required part active', () => {
		const draft = chosen();
		const view = describeBuilderStep(GROUP_FIELDS, draft, undefined, defaultDsFiltersBarBuilderLocale);

		expect(draft).toMatchObject({
			fieldId: 'workflows',
			operator: '=',
			groupValue: { depth: { operator: '=', value: 'direct' } },
			groupOptions: [{ value: 'direct', label: 'Direct', part: 'depth' }],
			shownParts: [],
			activePart: 'depth',
		});
		expect(view).toMatchObject({ showsGroup: true, choices: [], caption: null });
		expect(view.path).toEqual([{ key: 'field', text: 'Embedded workflows', emphasized: false }]);
		expect(builderGroup(GROUP_FIELDS, draft)).toBe(GROUP);
		expect(builderScalar(GROUP_FIELDS, draft)).toBeNull();
		expect(boxesOf(draft)).toEqual([
			{ id: 'depth', names: ['Direct'], missing: false },
			{ id: 'relationship', names: [], missing: true },
		]);
		expect(
			describeBuilderGroup(GROUP, draft).addable.map(({ part, disabled }) => [part.id, disabled]),
		).toEqual([
			['uuid', false],
			['category', false],
			['name', true],
			['version', true],
		]);
	});

	it('builds the condition only once every required part is filled', () => {
		const draft = chosen();

		expect(toFieldCondition(GROUP_FIELDS, draft)).toBeNull();

		const complete = setBuilderGroupPart(GROUP, draft, 'relationship', 'children');

		expect(toFieldCondition(GROUP_FIELDS, complete)).toEqual({
			kind: 'field',
			field: 'workflows',
			operator: '=',
			value: {
				depth: { operator: '=', value: 'direct' },
				relationship: { operator: '=', value: 'children' },
			},
			options: [
				{ value: 'direct', label: 'Direct', part: 'depth' },
				{ value: 'children', label: 'Children', part: 'relationship' },
			],
		});
		expect(
			toFieldCondition(GROUP_FIELDS, setBuilderGroupPart(GROUP, complete, 'uuid', '  42  '))?.value,
		).toEqual({
			depth: { operator: '=', value: 'direct' },
			relationship: { operator: '=', value: 'children' },
			uuid: { operator: '=', value: '42' },
		});
	});

	it('opens a group condition with its parts, its filled optional parts shown and the first required part active', () => {
		const draft = builderDraftFromCondition(GROUP_FIELDS, FILLED);

		expect(draft).toMatchObject({
			fieldId: 'workflows',
			operator: '=',
			groupValue: FILLED.value,
			groupOptions: FILLED.options,
			shownParts: ['category', 'name'],
			activePart: 'depth',
		});
		expect(boxesOf(draft)).toEqual([
			{ id: 'depth', names: ['All levels'], missing: false },
			{ id: 'relationship', names: ['Children'], missing: false },
			{ id: 'category', names: ['Network'], missing: false },
			{ id: 'name', names: ['Backup'], missing: false },
		]);
		expect(toFieldCondition(GROUP_FIELDS, draft)).toEqual({ ...FILLED, id: undefined });
	});

	it('clears the dependent parts of a changed part and drops their boxes', () => {
		const opened = builderDraftFromCondition(GROUP_FIELDS, FILLED);
		const withVersion = setBuilderGroupPart(GROUP, addBuilderGroupPart(opened, 'version'), 'version', ['v1']);

		expect(withVersion.shownParts).toEqual(['category', 'name', 'version']);

		const changed = setBuilderGroupPart(GROUP, withVersion, 'category', 'security');

		expect(changed.groupValue).toEqual({
			depth: { operator: '=', value: 'all' },
			relationship: { operator: '=', value: 'children' },
			category: { operator: '=', value: 'security' },
		});
		expect(changed.shownParts).toEqual(['category']);
		expect(changed.groupOptions.map(({ value }) => value)).toEqual(['all', 'children', 'security']);
	});

	it('keeps a cleared required part as an empty, missing box', () => {
		const opened = builderDraftFromCondition(GROUP_FIELDS, FILLED);
		const cleared = setBuilderGroupPart(GROUP, opened, 'relationship', undefined);

		expect(boxesOf(cleared)).toContainEqual({ id: 'relationship', names: [], missing: true });
		expect(toFieldCondition(GROUP_FIELDS, cleared)).toBeNull();
	});

	it('names a loaded option from the options the part loaded', () => {
		const opened = builderDraftFromCondition(GROUP_FIELDS, FILLED);
		const renamed = setBuilderGroupPart(GROUP, opened, 'name', 'restore', LOADED_NAMES);

		expect(boxesOf(renamed).at(-1)).toEqual({ id: 'name', names: ['Restore'], missing: false });
	});

	it('keeps an optional part the user added while it is empty', () => {
		const added = addBuilderGroupPart(chosen(), 'uuid');

		expect(added).toMatchObject({ shownParts: ['uuid'], activePart: 'uuid' });
		expect(describeBuilderGroup(GROUP, added).active?.id).toBe('uuid');
		expect(boxesOf(added).map(({ id }) => id)).toEqual(['depth', 'relationship', 'uuid']);
		expect(boxesOf(setBuilderGroupPart(GROUP, added, 'uuid', '')).map(({ id }) => id)).toContain('uuid');
	});

	it('removes an optional part with its dependents and activates the first required part', () => {
		const opened = activateBuilderGroupPart(builderDraftFromCondition(GROUP_FIELDS, FILLED), 'category');
		const removed = removeBuilderGroupPart(GROUP, { ...opened, query: 'net' }, 'category');

		expect(removed).toMatchObject({
			groupValue: {
				depth: { operator: '=', value: 'all' },
				relationship: { operator: '=', value: 'children' },
			},
			shownParts: [],
			activePart: 'depth',
			query: '',
		});
		expect(removed.groupOptions.map(({ part }) => part)).toEqual(['depth', 'relationship']);
	});

	it('holds no enum values for a group condition', () => {
		expect(heldOptionValues([FILLED], 'c1', builderDraftFromCondition(GROUP_FIELDS, FILLED))).toEqual([]);
	});

	it('follows a group condition as normalizeDraft changed it', () => {
		const draft = builderDraftFromCondition(GROUP_FIELDS, FILLED);
		const built = { ...FILLED, value: { ...FILLED_VALUE } };
		const changed: DsFilterFieldCondition = {
			...FILLED,
			value: { depth: { operator: '=', value: 'direct' }, relationship: { operator: '=', value: 'parents' } },
		};

		expect(normalizeBuilderDraft(GROUP_FIELDS, draft, built, [built])).toBe(draft);
		expect(normalizeBuilderDraft(GROUP_FIELDS, draft, built, [changed])).toEqual(
			builderDraftFromCondition(GROUP_FIELDS, changed),
		);
		expect(normalizeBuilderDraft(GROUP_FIELDS, draft, built, [])).toMatchObject({
			fieldId: 'workflows',
			groupValue: {},
			groupOptions: [],
			shownParts: [],
		});
	});
});

describe('group part operators in the query builder', () => {
	const FIELDS = resolveFields([
		{
			type: 'group',
			id: 'workflows',
			label: 'Embedded workflows',
			parts: [
				{ id: 'depth', label: 'Depth', type: 'single-select', required: true, defaultValue: 'direct' },
				{ id: 'category', label: 'Category', type: 'enum', operators: ['=', '!='] },
				{ id: 'name', label: 'Workflow name', type: 'text', dependsOn: 'category', operators: ['=', '~'] },
			],
		},
	]);
	const [GROUP] = FIELDS;

	if (GROUP?.type !== 'group') {
		throw new Error('Expected a group field');
	}

	const filled = (): BuilderDraft => {
		const opened = chooseBuilderOption(FIELDS, emptyBuilderDraft(), {
			kind: 'field',
			id: 'workflows',
			label: 'Embedded workflows',
		});
		const withCategory = setBuilderGroupPart(GROUP, addBuilderGroupPart(opened, 'category'), 'category', [
			'net',
		]);

		return setBuilderGroupPart(GROUP, addBuilderGroupPart(withCategory, 'name'), 'name', 'backup');
	};

	it('clears the dependents of a filled part whose operator changes, and drops their boxes', () => {
		const changed = setBuilderGroupPartOperator(GROUP, filled(), 'category', '!=');

		expect(changed.groupValue).toEqual({
			depth: { operator: '=', value: 'direct' },
			category: { operator: '!=', value: ['net'] },
		});
		expect(changed.shownParts).toEqual(['category']);
	});

	it('keeps the draft when the operator does not change', () => {
		const draft = filled();
		const same = setBuilderGroupPartOperator(GROUP, draft, 'category', '=');

		expect(same.groupValue).toBe(draft.groupValue);
		expect(same.shownParts).toEqual(draft.shownParts);
	});

	it('shows the operator in a box only for a part that offers several', () => {
		const draft = setBuilderGroupPartOperator(GROUP, filled(), 'name', '~');

		expect(describeBuilderGroup(GROUP, draft).boxes.map(({ part, operator }) => [part.id, operator])).toEqual(
			[
				['depth', ''],
				['category', '='],
				['name', 'contains'],
			],
		);
	});
});
