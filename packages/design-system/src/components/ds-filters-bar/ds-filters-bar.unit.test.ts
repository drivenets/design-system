import { describe, expect, it, vi } from 'vitest';
import {
	defaultDsFiltersBarLocale,
	type DsFilterCondition,
	type DsFilterDocument,
	type DsFilterFieldCondition,
	type DsFilterGroupValue,
	type DsFilterPin,
	type DsFilterSearchCondition,
} from './ds-filters-bar.types';
import {
	appendCondition,
	conditionDialogTab,
	conditionOperators,
	conditionText,
	conditionsNormalizer,
	createConditionId,
	createSearchCondition,
	describeCondition,
	documentKey,
	emptyFiltersDialogEntry,
	filtersDialogTabs,
	isFiltersDialogEntrySet,
	fromFiltersDialogValue,
	isFiltersBarView,
	normalizeFiltersDialogValue,
	removeConditionById,
	replaceCondition,
	resolveLocale,
	scopesLabel,
	toFiltersDialogValue,
	toPinnedGroups,
	toSummaryItems,
	withSearchCondition,
} from './ds-filters-bar.utils';
import { resolveFields } from './resolve-fields';

const EQUALS = { value: '=', label: 'equals', symbol: '=' } as const;
const NOT_EQUALS = { value: '!=', label: 'not equals', symbol: '≠' } as const;

const FIELDS = resolveFields([
	{
		type: 'enum',
		id: 'status',
		label: 'Status',
		operators: [EQUALS, NOT_EQUALS],
		options: [
			{ value: 'active', label: 'Active' },
			{ value: 'deprecated', label: 'Deprecated' },
		],
	},
	{ type: 'number', id: 'parents', label: 'Parents', operators: [{ value: '>', label: 'greater than' }] },
	{
		type: 'date',
		id: 'lastRun',
		label: 'Last run',
		operators: [EQUALS],
		presets: [{ value: 'today', label: 'Today' }],
	},
	{
		type: 'compound',
		id: 'input',
		label: 'Input',
		subfields: [{ type: 'text', id: 'name', label: 'Name', operators: [{ value: '~', label: 'contains' }] }],
	},
]);

describe('isFiltersBarView', () => {
	it.each(['filters', 'builder'])('accepts %s', (value) => {
		expect(isFiltersBarView(value)).toBe(true);
	});

	it.each(['advanced', 'code', '', null])('rejects %s', (value) => {
		expect(isFiltersBarView(value)).toBe(false);
	});
});

describe('createConditionId', () => {
	it('returns a different id every call', () => {
		expect(createConditionId()).not.toBe(createConditionId());
	});
});

describe('createSearchCondition', () => {
	it('creates a search condition with trimmed text', () => {
		const condition = createSearchCondition('  AAA ');

		expect(condition).toMatchObject({ kind: 'search', text: 'AAA' });
		expect(condition?.id).toMatch(/^condition-/);
	});

	it('returns null for blank text', () => {
		expect(createSearchCondition('   ')).toBeNull();
	});

	it('keeps the given id and scopes, and leaves out empty scopes', () => {
		expect(createSearchCondition('AAA', ['basic'], 's1')).toEqual({
			kind: 'search',
			id: 's1',
			text: 'AAA',
			scopes: ['basic'],
		});
		expect(createSearchCondition('AAA', [], 's1')).toEqual({ kind: 'search', id: 's1', text: 'AAA' });
	});
});

describe('withSearchCondition', () => {
	const status: DsFilterCondition = { kind: 'field', id: 'f', field: 'status', operator: '=', value: 'a' };
	const aaa: DsFilterCondition = { kind: 'search', id: 's1', text: 'AAA' };
	const bbb: DsFilterCondition = { kind: 'search', id: 's2', text: 'BBB' };
	const ccc: DsFilterSearchCondition = { kind: 'search', id: 's3', text: 'CCC' };

	it('puts the search first when there is none', () => {
		expect(withSearchCondition([status], ccc)).toEqual([ccc, status]);
	});

	it('replaces every search with one, where the first was', () => {
		expect(withSearchCondition([status, aaa, bbb], ccc)).toEqual([status, ccc]);
	});

	it('removes every search for null', () => {
		expect(withSearchCondition([aaa, status, bbb], null)).toEqual([status]);
	});
});

describe('scopesLabel', () => {
	const scopes = [
		{ value: 'basic', label: 'Basic' },
		{ value: 'inputs', label: 'Inputs' },
	];

	it('joins the labels in option order, with unknown values last as they are', () => {
		expect(scopesLabel(scopes, ['gone', 'inputs', 'basic'])).toBe('Basic + Inputs + gone');
	});
});

describe('documentKey', () => {
	const search = (scopes: ReadonlyArray<string>): DsFilterCondition => ({
		kind: 'search',
		id: 's1',
		text: 'AAA',
		scopes,
	});

	it('tells documents apart by their search scopes, in any order', () => {
		const key = documentKey({ conditions: [search(['basic', 'inputs'])] });

		expect(documentKey({ conditions: [{ ...search(['inputs', 'basic']), id: 'other' }] })).toBe(key);
		expect(documentKey({ conditions: [search(['basic'])] })).not.toBe(key);
	});

	it('ignores where the search sits among the conditions', () => {
		const status: DsFilterCondition = { kind: 'field', id: 'f', field: 'status', operator: '=', value: 'a' };

		expect(documentKey({ conditions: [status, search([])] })).toBe(
			documentKey({ conditions: [search([]), status] }),
		);
	});
});

describe('condition list helpers', () => {
	const first: DsFilterCondition = { kind: 'search', id: 'a', text: 'AAA' };
	const second: DsFilterCondition = {
		kind: 'field',
		id: 'b',
		field: 'status',
		operator: '=',
		value: 'active',
	};

	it('appends a condition', () => {
		expect(appendCondition([first], second)).toEqual([first, second]);
	});

	it('replaces the condition with the same id', () => {
		const edited: DsFilterCondition = { ...second, operator: '!=' };

		expect(replaceCondition([first, second], edited)).toEqual([first, edited]);
	});

	it('removes a condition by id', () => {
		expect(removeConditionById([first, second], 'a')).toEqual([second]);
	});
});

describe('describeCondition', () => {
	it('labels a static option from the field, and a loaded one from the condition snapshot', () => {
		const snapshot = [{ value: 'active', label: 'Old name' }];
		const loaded = resolveFields([
			{ type: 'enum', id: 'status', label: 'Status', loadOptions: () => Promise.resolve([]) },
		]);
		const condition: DsFilterCondition = {
			kind: 'field',
			id: 'c1',
			field: 'status',
			operator: '=',
			value: ['active'],
			options: snapshot,
		};

		expect(describeCondition(condition, FIELDS).value).toBe('Active');
		expect(describeCondition(condition, loaded).value).toBe('Old name');
	});

	it('describes a search condition by its text only', () => {
		expect(describeCondition({ kind: 'search', id: '1', text: 'WF456' }, FIELDS)).toEqual({
			fieldPath: [],
			value: 'WF456',
		});
	});

	it('uses option labels for enum values', () => {
		const condition: DsFilterCondition = {
			kind: 'field',
			id: '1',
			field: 'status',
			operator: '!=',
			value: ['active', 'deprecated'],
		};

		expect(describeCondition(condition, FIELDS)).toEqual({
			fieldPath: ['Status'],
			operator: 'not equals',
			operatorSymbol: '≠',
			value: 'Active, Deprecated',
		});
	});

	it('falls back to the operator token when there is no symbol', () => {
		const condition: DsFilterCondition = {
			kind: 'field',
			id: '1',
			field: 'parents',
			operator: '>',
			value: 2,
		};

		expect(describeCondition(condition, FIELDS)).toMatchObject({
			operatorSymbol: '>',
			value: '2',
		});
	});

	it('uses the preset label for a date preset', () => {
		const condition: DsFilterCondition = {
			kind: 'field',
			id: '1',
			field: 'lastRun',
			operator: '=',
			value: 'today',
		};

		expect(describeCondition(condition, FIELDS)).toMatchObject({ value: 'Today' });
	});

	it('joins both ends of a range', () => {
		const condition: DsFilterCondition = {
			kind: 'field',
			id: '1',
			field: 'parents',
			operator: '=',
			value: { from: 2, to: 5 },
		};

		expect(describeCondition(condition, FIELDS)).toMatchObject({ value: '2 – 5' });
	});

	it('includes the subfield of a compound field in the path', () => {
		const condition: DsFilterCondition = {
			kind: 'field',
			id: '1',
			field: 'input',
			subfield: 'name',
			operator: '~',
			value: 'WF456',
		};

		expect(describeCondition(condition, FIELDS)).toMatchObject({
			fieldPath: ['Input', 'Name'],
			operator: 'contains',
			value: 'WF456',
		});
	});

	it('falls back to raw ids for a field missing from the schema', () => {
		const condition: DsFilterCondition = {
			kind: 'field',
			id: '1',
			field: 'removed',
			operator: '=',
			value: 'x',
		};

		expect(describeCondition(condition, FIELDS)).toEqual({
			fieldPath: ['removed'],
			operator: '=',
			operatorSymbol: '=',
			value: 'x',
		});
	});
});

describe('toSummaryItems', () => {
	it('shows the empty view for an empty document', () => {
		expect(toSummaryItems({ conditions: [], fields: FIELDS })).toEqual([{ kind: 'empty' }]);
	});

	it('lists field conditions in order, leaving out the operator only for `=`', () => {
		const conditions: DsFilterCondition[] = [
			{ kind: 'field', id: 'c1', field: 'status', operator: '=', value: ['active'] },
			{ kind: 'field', id: 'c2', field: 'status', operator: '!=', value: ['deprecated'] },
		];

		expect(toSummaryItems({ conditions, fields: FIELDS })).toEqual([
			{ kind: 'condition', id: 'c1', label: 'Status', value: 'Active' },
			{ kind: 'condition', id: 'c2', label: 'Status', operator: 'not equals', value: 'Deprecated' },
		]);
	});

	it('joins the field path of a compound field with ›', () => {
		const conditions: DsFilterCondition[] = [
			{ kind: 'field', id: 'c1', field: 'input', subfield: 'name', operator: '~', value: 'WF456' },
		];

		expect(toSummaryItems({ conditions, fields: FIELDS })).toEqual([
			{ kind: 'condition', id: 'c1', label: 'Input › Name', operator: 'contains', value: 'WF456' },
		]);
	});

	it('lists a search condition by its text, in document order', () => {
		const conditions: DsFilterCondition[] = [
			{ kind: 'field', id: 'c1', field: 'status', operator: '=', value: ['active'] },
			{ kind: 'search', id: 'c2', text: 'AAA' },
		];

		expect(toSummaryItems({ conditions, fields: FIELDS })).toEqual([
			{ kind: 'condition', id: 'c1', label: 'Status', value: 'Active' },
			{ kind: 'search', id: 'c2', value: 'AAA' },
		]);
	});

	it('shows no operator for a range, which always uses `=`', () => {
		const conditions: DsFilterCondition[] = [
			{ kind: 'field', id: 'c1', field: 'parents', operator: '=', value: { from: 2, to: 5 } },
		];

		expect(toSummaryItems({ conditions, fields: FIELDS })).toEqual([
			{ kind: 'condition', id: 'c1', label: 'Parents', value: '2 – 5' },
		]);
	});

	it('falls back to raw ids for a field missing from the schema', () => {
		const conditions: DsFilterCondition[] = [
			{ kind: 'field', id: 'c1', field: 'removed', subfield: 'gone', operator: '!=', value: 'x' },
		];

		expect(toSummaryItems({ conditions, fields: FIELDS })).toEqual([
			{ kind: 'condition', id: 'c1', label: 'removed › gone', operator: '!=', value: 'x' },
		]);
	});

	describe('with an active saved filter', () => {
		it('shows only the name, without the empty view, when nothing follows', () => {
			expect(toSummaryItems({ conditions: [], fields: FIELDS, activeSavedFilterName: 'Ira123' })).toEqual([
				{ kind: 'savedFilter', name: 'Ira123' },
			]);
		});

		it('puts the name before the conditions', () => {
			const conditions: DsFilterCondition[] = [
				{ kind: 'field', id: 'c1', field: 'status', operator: '=', value: ['active'] },
			];

			expect(toSummaryItems({ conditions, fields: FIELDS, activeSavedFilterName: 'Ira123' })).toEqual([
				{ kind: 'savedFilter', name: 'Ira123' },
				{ kind: 'condition', id: 'c1', label: 'Status', value: 'Active' },
			]);
		});
	});
});

const DIALOG_FIELDS = resolveFields([
	...FIELDS,
	{
		type: 'enum',
		id: 'owner',
		label: 'Owner',
		operators: [NOT_EQUALS, EQUALS],
		options: [
			{ value: 'alice', label: 'Alice' },
			{ value: 'bob', label: 'Bob' },
		],
	},
	{
		type: 'compound',
		id: 'output',
		label: 'Output',
		subfields: [
			{
				type: 'enum',
				id: 'vendor',
				label: 'Vendor',
				operators: [EQUALS],
				options: [{ value: 'acme', label: 'Acme' }],
			},
		],
	},
]);

describe('conditionText', () => {
	it('joins the field path, the operator in words and the value', () => {
		expect(
			conditionText({
				fieldPath: ['Input', 'Name'],
				operator: 'contains',
				operatorSymbol: '~',
				value: 'WF456',
			}),
		).toBe('Input Name contains WF456');
	});

	it('is the text alone for a search', () => {
		expect(conditionText({ fieldPath: [], value: 'WF456' })).toBe('WF456');
	});
});

describe('conditionOperators', () => {
	const fieldCondition = (overrides: Partial<DsFilterFieldCondition>): DsFilterFieldCondition => ({
		kind: 'field',
		id: '1',
		field: 'status',
		operator: '=',
		value: ['active'],
		...overrides,
	});

	it("returns the field's operators when there are several", () => {
		expect(conditionOperators(fieldCondition({}), FIELDS)).toEqual([EQUALS, NOT_EQUALS]);
	});

	it("returns a compound subfield's operators", () => {
		const fields = resolveFields([
			{
				type: 'compound',
				id: 'input',
				label: 'Input',
				subfields: [{ type: 'text', id: 'vendor', label: 'Vendor', operators: [EQUALS, NOT_EQUALS] }],
			},
		]);

		expect(
			conditionOperators(fieldCondition({ field: 'input', subfield: 'vendor', value: 'cisco' }), fields),
		).toEqual([EQUALS, NOT_EQUALS]);
	});

	it('returns null for a single operator', () => {
		expect(
			conditionOperators(fieldCondition({ field: 'parents', operator: '>', value: 3 }), FIELDS),
		).toBeNull();
	});

	it('returns null for a field or subfield missing from fields', () => {
		expect(conditionOperators(fieldCondition({ field: 'removed' }), FIELDS)).toBeNull();
		expect(
			conditionOperators(fieldCondition({ field: 'input', subfield: 'removed', value: 'x' }), FIELDS),
		).toBeNull();
	});

	it('returns null for a range, which only goes with =', () => {
		const fields = resolveFields([
			{ type: 'number', id: 'parents', label: 'Parents', operators: [EQUALS, NOT_EQUALS] },
		]);

		expect(
			conditionOperators(fieldCondition({ field: 'parents', value: { from: 1, to: 5 } }), fields),
		).toBeNull();
	});
});

const AT_LEAST = { value: '>=', label: 'at least' } as const;
const AT_MOST = { value: '<=', label: 'at most' } as const;

// Fields that list every operator a range and its `>=` / `<=` pair need
const RANGE_FIELDS = resolveFields([
	{ type: 'number', id: 'parents', label: 'Parents', operators: [EQUALS, NOT_EQUALS, AT_LEAST, AT_MOST] },
	{ type: 'date', id: 'lastRun', label: 'Last run', operators: [EQUALS, AT_LEAST, AT_MOST] },
]);

describe('conditionDialogTab', () => {
	it('returns the tab of a field condition the dialog can show', () => {
		const conditions: DsFilterCondition[] = [
			{ kind: 'field', id: '1', field: 'status', operator: '!=', value: ['active'] },
			{ kind: 'field', id: '2', field: 'parents', operator: '>', value: 3 },
			{ kind: 'field', id: '4', field: 'lastRun', operator: '=', value: 'today' },
			{ kind: 'field', id: '5', field: 'input', subfield: 'name', operator: '~', value: 'WF' },
		];

		expect(conditions.map((condition) => conditionDialogTab(condition, FIELDS))).toEqual([
			'status',
			'parents',
			'lastRun',
			'input.name',
		]);
	});

	it('returns undefined for searches, unknown fields and values the tab cannot hold', () => {
		const conditions: DsFilterCondition[] = [
			{ kind: 'search', id: '1', text: 'status' },
			{ kind: 'field', id: '2', field: 'removed', operator: '=', value: ['x'] },
			{ kind: 'field', id: '3', field: 'status', operator: '=', value: 'active' },
			{ kind: 'field', id: '4', field: 'input', subfield: 'removed', operator: '~', value: 'x' },
		];

		expect(conditions.map((condition) => conditionDialogTab(condition, FIELDS))).toEqual([
			undefined,
			undefined,
			undefined,
			undefined,
		]);
	});

	it('returns undefined for an operator the field does not list, a range included', () => {
		const conditions: DsFilterCondition[] = [
			{ kind: 'field', id: '1', field: 'parents', operator: '<', value: 3 },
			{ kind: 'field', id: '2', field: 'parents', operator: '=', value: { from: 1, to: 5 } },
		];

		expect(conditions.map((condition) => conditionDialogTab(condition, FIELDS))).toEqual([
			undefined,
			undefined,
		]);
	});
});

describe('filtersDialogTabs', () => {
	it('has a tab per top-level scalar field and per compound subfield, in fields order', () => {
		expect(filtersDialogTabs(DIALOG_FIELDS).map(({ id, label }) => [id, label])).toEqual([
			['status', 'Status'],
			['parents', 'Parents'],
			['lastRun', 'Last run'],
			['input.name', 'Input › Name'],
			['owner', 'Owner'],
			['output.vendor', 'Output › Vendor'],
		]);
	});

	it('skips enum fields without options', () => {
		const fields = resolveFields([
			{ type: 'enum', id: 'empty', label: 'Empty', operators: [EQUALS], options: [] },
			{ type: 'text', id: 'name', label: 'Name', operators: [EQUALS] },
		]);

		expect(filtersDialogTabs(fields).map((tab) => tab.id)).toEqual(['name']);
	});
});

describe('isFiltersDialogEntrySet', () => {
	const [statusTab, parentsTab, lastRunTab, nameTab] = filtersDialogTabs(FIELDS);

	it('is false for every empty entry', () => {
		expect(
			[statusTab, parentsTab, lastRunTab, nameTab].map(
				(tab) => tab && isFiltersDialogEntrySet(tab, emptyFiltersDialogEntry(tab)),
			),
		).toEqual([false, false, false, false]);
	});

	it('ignores blank text and a range without ends', () => {
		expect(
			nameTab && isFiltersDialogEntrySet(nameTab, { type: 'text', field: 'name', operator: '~', text: '  ' }),
		).toBe(false);
		expect(
			parentsTab &&
				isFiltersDialogEntrySet(parentsTab, {
					type: 'number',
					field: 'parents',
					operator: 'between',
					value: 3,
					range: { from: null, to: null },
				}),
		).toBe(false);
		expect(
			parentsTab &&
				isFiltersDialogEntrySet(parentsTab, {
					type: 'number',
					field: 'parents',
					operator: 'between',
					value: null,
					range: { from: 1, to: null },
				}),
		).toBe(true);
	});
});

describe('toFiltersDialogValue', () => {
	it('seeds an entry from the enum condition of a field', () => {
		const conditions: DsFilterCondition[] = [
			{ kind: 'field', id: 'c1', field: 'status', operator: '!=', value: ['deprecated'] },
		];

		expect(toFiltersDialogValue(DIALOG_FIELDS, conditions, [])).toEqual([
			{ type: 'enum', field: 'status', operator: '!=', selected: ['deprecated'], pinned: [] },
		]);
	});

	it('seeds a pinned field without a condition with its first operator and nothing checked', () => {
		const pins: DsFilterPin[] = [
			{ field: 'owner', value: 'bob' },
			{ field: 'status', value: 'active' },
			{ field: 'owner', value: 'alice' },
		];

		expect(toFiltersDialogValue(DIALOG_FIELDS, [], pins)).toEqual([
			{ type: 'enum', field: 'status', operator: '=', selected: [], pinned: ['active'] },
			{ type: 'enum', field: 'owner', operator: '!=', selected: [], pinned: ['bob', 'alice'] },
		]);
	});

	it('seeds from the first condition a tab shows and ignores other shapes', () => {
		const conditions: DsFilterCondition[] = [
			{ kind: 'search', id: 's1', text: 'status' },
			{ kind: 'field', id: 'c0', field: 'status', operator: '=', value: 'active' },
			{ kind: 'field', id: 'c2', field: 'status', operator: '!=', value: ['deprecated'] },
			{ kind: 'field', id: 'c3', field: 'status', operator: '=', value: ['active'] },
		];

		expect(toFiltersDialogValue(DIALOG_FIELDS, conditions, [])).toEqual([
			{ type: 'enum', field: 'status', operator: '!=', selected: ['deprecated'], pinned: [] },
		]);
	});

	it('seeds a compound subfield without pins', () => {
		const conditions: DsFilterCondition[] = [
			{ kind: 'field', id: 'c1', field: 'output', subfield: 'vendor', operator: '=', value: ['acme'] },
		];

		expect(toFiltersDialogValue(DIALOG_FIELDS, conditions, [{ field: 'output', value: 'acme' }])).toEqual([
			{ type: 'enum', field: 'output', subfield: 'vendor', operator: '=', selected: ['acme'], pinned: [] },
		]);
	});

	it('seeds text, number and date entries', () => {
		const conditions: DsFilterCondition[] = [
			{ kind: 'field', id: 'c1', field: 'parents', operator: '>', value: 2 },
			{ kind: 'field', id: 'c2', field: 'lastRun', operator: '=', value: 'today' },
			{ kind: 'field', id: 'c3', field: 'input', subfield: 'name', operator: '~', value: 'WF' },
		];

		expect(toFiltersDialogValue(FIELDS, conditions, [])).toEqual([
			{ type: 'number', field: 'parents', operator: '>', value: 2, range: { from: null, to: null } },
			{
				type: 'date',
				field: 'lastRun',
				operator: '=',
				preset: 'today',
				date: null,
				range: { from: null, to: null },
			},
			{ type: 'text', field: 'input', subfield: 'name', operator: '~', text: 'WF' },
		]);
	});

	it('seeds a date that is not a preset as a date', () => {
		const conditions: DsFilterCondition[] = [
			{ kind: 'field', id: 'c1', field: 'lastRun', operator: '=', value: '2026-09-13' },
		];

		expect(toFiltersDialogValue(FIELDS, conditions, [])).toMatchObject([
			{ preset: null, date: '2026-09-13' },
		]);
	});

	it('seeds a range, or a >= and <= pair, as between', () => {
		const range: DsFilterCondition[] = [
			{ kind: 'field', id: 'c1', field: 'parents', operator: '=', value: { from: 1, to: null } },
		];
		const pair: DsFilterCondition[] = [
			{ kind: 'field', id: 'c1', field: 'lastRun', operator: '<=', value: '2026-09-30' },
			{ kind: 'field', id: 'c2', field: 'lastRun', operator: '>=', value: '2026-09-01' },
		];

		expect(toFiltersDialogValue(RANGE_FIELDS, range, [])).toMatchObject([
			{ operator: 'between', range: { from: 1, to: null } },
		]);
		expect(toFiltersDialogValue(RANGE_FIELDS, pair, [])).toMatchObject([
			{ operator: 'between', range: { from: '2026-09-01', to: '2026-09-30' } },
		]);
	});

	it('seeds a >= and <= pair as its first condition when the field has no =', () => {
		const fields = resolveFields([
			{ type: 'number', id: 'parents', label: 'Parents', operators: [AT_LEAST, AT_MOST] },
		]);
		const pair: DsFilterCondition[] = [
			{ kind: 'field', id: 'c1', field: 'parents', operator: '>=', value: 1 },
			{ kind: 'field', id: 'c2', field: 'parents', operator: '<=', value: 5 },
		];

		expect(toFiltersDialogValue(fields, pair, [])).toMatchObject([{ operator: '>=', value: 1 }]);
	});

	it('falls back to equals for a field without operators', () => {
		const fields = resolveFields([
			{ type: 'enum', id: 'tag', label: 'Tag', operators: [], options: [{ value: 'x', label: 'X' }] },
		]);

		expect(toFiltersDialogValue(fields, [], [{ field: 'tag', value: 'x' }])).toEqual([
			{ type: 'enum', field: 'tag', operator: '=', selected: [], pinned: ['x'] },
		]);
	});
});

describe('fromFiltersDialogValue', () => {
	const search: DsFilterCondition = { kind: 'search', id: 's1', text: 'WF456' };
	const unknown: DsFilterCondition = {
		kind: 'field',
		id: 'r1',
		field: 'removed',
		operator: '=',
		value: ['x'],
	};
	// A string on an enum field: no tab can show it.
	const mismatched: DsFilterCondition = {
		kind: 'field',
		id: 'm1',
		field: 'status',
		operator: '=',
		value: 'active',
	};
	const number: DsFilterCondition = { kind: 'field', id: 'n1', field: 'parents', operator: '>', value: 2 };
	const subfield: DsFilterCondition = {
		kind: 'field',
		id: 'o1',
		field: 'output',
		subfield: 'vendor',
		operator: '=',
		value: ['acme'],
	};
	const untouched = [search, unknown, mismatched];

	it('appends a new condition with a generated id and keeps the conditions no tab shows', () => {
		const { conditions } = fromFiltersDialogValue(
			DIALOG_FIELDS,
			untouched,
			[],
			[{ type: 'enum', field: 'owner', operator: '=', selected: ['alice'], pinned: [] }],
		);

		const added = conditions.at(-1);

		expect(conditions.slice(0, -1)).toEqual(untouched);
		expect(added).toMatchObject({ kind: 'field', field: 'owner', operator: '=', value: ['alice'] });
		expect(added?.id).toMatch(/^condition-/);
	});

	it('replaces all conditions of a tab with one condition at the first one’s id and position', () => {
		const conditions: DsFilterCondition[] = [
			search,
			{ kind: 'field', id: 'c1', field: 'status', operator: '=', value: ['active'] },
			unknown,
			{ kind: 'field', id: 'c2', field: 'status', operator: '!=', value: ['deprecated'] },
			mismatched,
		];

		const result = fromFiltersDialogValue(
			DIALOG_FIELDS,
			conditions,
			[],
			[{ type: 'enum', field: 'status', operator: '!=', selected: ['active', 'deprecated'], pinned: [] }],
		);

		expect(result.conditions).toEqual([
			search,
			{
				kind: 'field',
				id: 'c1',
				field: 'status',
				operator: '!=',
				value: ['active', 'deprecated'],
				options: [
					{ value: 'active', label: 'Active' },
					{ value: 'deprecated', label: 'Deprecated' },
				],
			},
			unknown,
			mismatched,
		]);
	});

	it('removes the conditions of a tab left empty or missing from the value', () => {
		const conditions: DsFilterCondition[] = [
			{ kind: 'field', id: 'c1', field: 'status', operator: '=', value: ['active'] },
			...untouched,
			number,
			subfield,
		];

		const result = fromFiltersDialogValue(
			DIALOG_FIELDS,
			conditions,
			[],
			[{ type: 'enum', field: 'status', operator: '=', selected: [], pinned: [] }],
		);

		expect(result.conditions).toEqual(untouched);
	});

	it('saves between as a range, merging a >= and <= pair into the first one', () => {
		const conditions: DsFilterCondition[] = [
			{ kind: 'field', id: 'lo', field: 'parents', operator: '>=', value: 1 },
			search,
			{ kind: 'field', id: 'hi', field: 'parents', operator: '<=', value: 5 },
		];

		const value = toFiltersDialogValue(RANGE_FIELDS, conditions, []).map((entry) =>
			entry.type === 'number' ? { ...entry, range: { from: 1, to: 9 } } : entry,
		);

		expect(fromFiltersDialogValue(RANGE_FIELDS, conditions, [], value).conditions).toEqual([
			{ kind: 'field', id: 'lo', field: 'parents', operator: '=', value: { from: 1, to: 9 } },
			search,
		]);
	});

	it('keeps every condition of a tab left as it was seeded', () => {
		const conditions: DsFilterCondition[] = [
			{ kind: 'field', id: 'n1', field: 'input', subfield: 'name', operator: '~', value: 'foo' },
			{ kind: 'field', id: 'n2', field: 'input', subfield: 'name', operator: '~', value: 'bar' },
			{ kind: 'field', id: 's1', field: 'status', operator: '=', value: ['active'] },
			{ kind: 'field', id: 's2', field: 'status', operator: '!=', value: ['deprecated'] },
		];

		const value = toFiltersDialogValue(DIALOG_FIELDS, conditions, []).map((entry) =>
			entry.type === 'enum' ? { ...entry, pinned: ['active'] } : entry,
		);

		expect(fromFiltersDialogValue(DIALOG_FIELDS, conditions, [], value).conditions).toEqual(conditions);
	});

	it('saves text trimmed, a subfield with its id, and a preset or a date', () => {
		const { conditions } = fromFiltersDialogValue(
			FIELDS,
			[],
			[],
			[
				{ type: 'text', field: 'input', subfield: 'name', operator: '~', text: ' WF ' },
				{
					type: 'date',
					field: 'lastRun',
					operator: '>',
					preset: null,
					date: '2026-09-13',
					range: { from: null, to: null },
				},
			],
		);

		expect(conditions).toMatchObject([
			{ field: 'lastRun', operator: '>', value: '2026-09-13' },
			{ field: 'input', subfield: 'name', operator: '~', value: 'WF' },
		]);
	});

	it('ignores entries for tabs the dialog does not have or of another type', () => {
		const result = fromFiltersDialogValue(
			DIALOG_FIELDS,
			untouched,
			[],
			[
				{ type: 'enum', field: 'parents', operator: '=', selected: ['3'], pinned: ['3'] },
				{ type: 'enum', field: 'unknown', operator: '=', selected: ['x'], pinned: ['x'] },
			],
		);

		expect(result).toEqual({ conditions: untouched, pins: [] });
	});

	it('keeps pins in place, drops unpinned dialog pins and appends new ones in fields order', () => {
		const pins: DsFilterPin[] = [
			{ field: 'status', value: 'deprecated' },
			{ field: 'lastRun', value: 'today' },
			{ field: 'owner', value: 'bob' },
			{ field: 'removed', value: 'x' },
		];

		const result = fromFiltersDialogValue(DIALOG_FIELDS, [], pins, [
			{ type: 'enum', field: 'owner', operator: '=', selected: [], pinned: ['alice'] },
			{ type: 'enum', field: 'status', operator: '=', selected: [], pinned: ['active', 'deprecated'] },
		]);

		expect(result.pins).toEqual([
			{ field: 'status', value: 'deprecated' },
			{ field: 'lastRun', value: 'today' },
			{ field: 'removed', value: 'x' },
			{ field: 'status', value: 'active' },
			{ field: 'owner', value: 'alice' },
		]);
	});

	it('keeps the order of a dialog pin placed before a non-dialog pin on a no-op save', () => {
		const pins: ReadonlyArray<DsFilterPin> = [
			{ field: 'owner', value: 'bob' },
			{ field: 'lastRun', value: 'today' },
		];

		const value = toFiltersDialogValue(DIALOG_FIELDS, [], pins);

		expect(fromFiltersDialogValue(DIALOG_FIELDS, [], pins, value).pins).toEqual(pins);
	});

	it('keeps the order of mixed pins from two dialog fields on a no-op save', () => {
		const pins: ReadonlyArray<DsFilterPin> = [
			{ field: 'owner', value: 'bob' },
			{ field: 'status', value: 'active' },
			{ field: 'owner', value: 'alice' },
			{ field: 'status', value: 'deprecated' },
		];

		const value = toFiltersDialogValue(DIALOG_FIELDS, [], pins);

		expect(fromFiltersDialogValue(DIALOG_FIELDS, [], pins, value).pins).toEqual(pins);
	});

	it('removes an unpinned value in place', () => {
		const pins: DsFilterPin[] = [
			{ field: 'status', value: 'active' },
			{ field: 'owner', value: 'bob' },
			{ field: 'lastRun', value: 'today' },
			{ field: 'owner', value: 'alice' },
		];

		const result = fromFiltersDialogValue(DIALOG_FIELDS, [], pins, [
			{ type: 'enum', field: 'status', operator: '=', selected: [], pinned: ['active'] },
			{ type: 'enum', field: 'owner', operator: '!=', selected: [], pinned: ['alice'] },
		]);

		expect(result.pins).toEqual([
			{ field: 'status', value: 'active' },
			{ field: 'lastRun', value: 'today' },
			{ field: 'owner', value: 'alice' },
		]);
	});

	it('appends a newly pinned value at the end', () => {
		const pins: DsFilterPin[] = [
			{ field: 'owner', value: 'bob' },
			{ field: 'lastRun', value: 'today' },
		];

		const result = fromFiltersDialogValue(DIALOG_FIELDS, [], pins, [
			{ type: 'enum', field: 'owner', operator: '!=', selected: [], pinned: ['alice', 'bob'] },
		]);

		expect(result.pins).toEqual([
			{ field: 'owner', value: 'bob' },
			{ field: 'lastRun', value: 'today' },
			{ field: 'owner', value: 'alice' },
		]);
	});

	it('drops the pins of a dialog field missing from the value', () => {
		const result = fromFiltersDialogValue(DIALOG_FIELDS, [], [{ field: 'owner', value: 'bob' }], []);

		expect(result.pins).toEqual([]);
	});

	it('leaves conditions and pins in canonical form unchanged after a round trip, without mutating them', () => {
		const conditions: ReadonlyArray<DsFilterCondition> = Object.freeze([
			search,
			{ kind: 'field', id: 'c1', field: 'status', operator: '!=', value: ['deprecated'] },
			number,
			subfield,
			unknown,
			{ kind: 'field', id: 'c2', field: 'owner', operator: '=', value: ['alice', 'bob'] },
			{ kind: 'field', id: 'c3', field: 'lastRun', operator: '=', value: { from: '2026-09-01', to: null } },
			{ kind: 'field', id: 'c4', field: 'input', subfield: 'name', operator: '~', value: 'WF' },
		]);
		const pins: ReadonlyArray<DsFilterPin> = Object.freeze([
			{ field: 'lastRun', value: 'today' },
			{ field: 'status', value: 'active' },
			{ field: 'owner', value: 'bob' },
		]);

		const value = toFiltersDialogValue(DIALOG_FIELDS, conditions, pins);

		expect(fromFiltersDialogValue(DIALOG_FIELDS, conditions, pins, value)).toEqual({ conditions, pins });
	});
});

describe('tree fields', () => {
	const TREE_FIELDS = resolveFields([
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
						{ value: 'switching', label: 'Switching' },
					],
				},
				{ value: 'monitoring', label: 'Monitoring' },
			],
		},
		{ type: 'tree', id: 'empty', label: 'Empty' },
		{
			type: 'tree',
			id: 'loaded',
			label: 'Loaded',
			loadOptions: () => Promise.resolve([]),
		},
	]);

	it('has a tab per tree field with nodes or loadOptions', () => {
		expect(filtersDialogTabs(TREE_FIELDS).map((tab) => tab.id)).toEqual(['category', 'loaded']);
	});

	it('seeds an entry from the tree condition of a field, with its snapshot', () => {
		const options = [{ value: 'monitoring', label: 'Monitoring' }];
		const conditions: DsFilterCondition[] = [
			{ kind: 'field', id: 'c1', field: 'category', operator: '!=', value: ['monitoring'], options },
		];

		expect(toFiltersDialogValue(TREE_FIELDS, conditions, [])).toEqual([
			{
				type: 'tree',
				field: 'category',
				operator: '!=',
				selected: ['monitoring'],
				selectedOptions: options,
			},
		]);
	});

	it('saves the checked nodes with a snapshot that names each parent', () => {
		const { conditions } = fromFiltersDialogValue(
			TREE_FIELDS,
			[],
			[],
			[{ type: 'tree', field: 'category', operator: '=', selected: ['routing', 'bgp', 'ospf'] }],
		);

		expect(conditions).toHaveLength(1);
		expect(conditions[0]).toMatchObject({
			kind: 'field',
			field: 'category',
			operator: '=',
			value: ['routing', 'bgp', 'ospf'],
			options: [
				{ value: 'routing', label: 'Routing', parent: 'network' },
				{ value: 'bgp', label: 'BGP', parent: 'routing' },
				{ value: 'ospf', label: 'OSPF', parent: 'routing' },
			],
		});
	});

	it('keeps snapshot options for loaded nodes the field does not list', () => {
		const selectedOptions = [{ value: 'remote', label: 'Remote' }];
		const { conditions } = fromFiltersDialogValue(
			TREE_FIELDS,
			[],
			[],
			[{ type: 'tree', field: 'loaded', operator: '=', selected: ['remote'], selectedOptions }],
		);

		expect(conditions[0]).toMatchObject({ value: ['remote'], options: selectedOptions });
	});

	it('names only the topmost fully checked nodes in chips and the summary', () => {
		const condition: DsFilterFieldCondition = {
			kind: 'field',
			id: 'c1',
			field: 'category',
			operator: '=',
			value: ['routing', 'bgp', 'ospf', 'monitoring'],
		};

		expect(describeCondition(condition, TREE_FIELDS).value).toBe('Routing, Monitoring');
		expect(toSummaryItems({ conditions: [condition], fields: TREE_FIELDS })).toEqual([
			{ kind: 'condition', id: 'c1', label: 'Category', value: 'Routing, Monitoring' },
		]);
	});

	it('names a loaded condition from its snapshot', () => {
		const condition: DsFilterFieldCondition = {
			kind: 'field',
			id: 'c1',
			field: 'loaded',
			operator: '!=',
			value: ['east', 'east-1'],
			options: [
				{ value: 'east', label: 'East' },
				{ value: 'east-1', label: 'East 1', parent: 'east' },
			],
		};

		expect(describeCondition(condition, TREE_FIELDS)).toMatchObject({ operator: 'is not', value: 'East' });
	});
});

describe('built-in date presets in the bar', () => {
	const SEEN_FIELDS = resolveFields(
		[{ type: 'date', id: 'seen', label: 'Seen', presets: ['today', 'last7Days'] }],
		resolveLocale({ datePresets: { today: 'Current day' } }),
	);

	it('labels a pinned preset with its resolved label', () => {
		expect(
			toPinnedGroups(SEEN_FIELDS, [
				{ field: 'seen', value: 'last7Days' },
				{ field: 'seen', value: 'today' },
			]),
		).toEqual([
			{
				field: 'seen',
				label: 'Seen',
				toggles: [
					{ pin: { field: 'seen', value: 'last7Days' }, label: 'Last 7 days' },
					{ pin: { field: 'seen', value: 'today' }, label: 'Current day' },
				],
			},
		]);
	});

	it('describes a condition on a preset with its resolved label and default operator words', () => {
		expect(
			describeCondition(
				{ kind: 'field', id: 'c1', field: 'seen', operator: '!=', value: 'today' },
				SEEN_FIELDS,
			),
		).toEqual({ fieldPath: ['Seen'], operator: 'is not', operatorSymbol: '≠', value: 'Current day' });
	});
});

// Paths of every object or array under `value`, the root included, that is not frozen
const unfrozenPaths = (value: unknown, path = 'locale'): string[] => {
	if (typeof value !== 'object' || value === null) {
		return [];
	}

	const own = Object.isFrozen(value) ? [] : [path];

	return [...own, ...Object.entries(value).flatMap(([key, child]) => unfrozenPaths(child, `${path}.${key}`))];
};

describe('defaultDsFiltersBarLocale', () => {
	it('is frozen deeply', () => {
		expect(unfrozenPaths(defaultDsFiltersBarLocale)).toEqual([]);
	});
});

describe('normalizeFiltersDialogValue', () => {
	const TYPE_FIELDS = resolveFields([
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
		},
		{ type: 'text', id: 'name', label: 'Name' },
	]);
	const setRecurrent = (draft: ReadonlyArray<DsFilterCondition>): ReadonlyArray<DsFilterCondition> => [
		...draft.filter((condition) => condition.kind !== 'field' || condition.field !== 'type'),
		{ kind: 'field', id: 'type-id', field: 'type', operator: 'IN', value: ['recurrent'] },
	];

	it('returns the value as it is when the host keeps the draft', () => {
		const value = [{ field: 'name', type: 'text', operator: '~', text: '' }] satisfies ReturnType<
			typeof toFiltersDialogValue
		>;

		expect(normalizeFiltersDialogValue(TYPE_FIELDS, [], [], value, (draft) => draft)).toBe(value);
	});

	it('seeds the tab whose condition the host changed, and keeps its pins', () => {
		const value = toFiltersDialogValue(TYPE_FIELDS, [], [{ field: 'type', value: 'scheduled' }]).concat({
			field: 'recurrence',
			type: 'enum',
			operator: '=',
			selected: ['regular'],
			pinned: [],
		});

		const normalized = normalizeFiltersDialogValue(
			TYPE_FIELDS,
			[],
			[{ field: 'type', value: 'scheduled' }],
			value,
			setRecurrent,
		);

		expect(normalized).toContainEqual({
			field: 'type',
			type: 'enum',
			operator: 'IN',
			selected: ['recurrent'],
			pinned: ['scheduled'],
		});
		expect(normalized).toContainEqual(value[1]);
	});

	it('keeps an entry with an operator and no value on a tab the host left alone', () => {
		const pending = { field: 'name', type: 'text', operator: '=', text: '' } as const;

		const normalized = normalizeFiltersDialogValue(TYPE_FIELDS, [], [], [pending], setRecurrent);

		expect(normalized).toContainEqual(pending);
	});

	it('empties the tab whose conditions the host removed', () => {
		const value = [
			{ field: 'recurrence', type: 'enum', operator: '=', selected: ['moved'], pinned: [] },
		] satisfies ReturnType<typeof toFiltersDialogValue>;

		const normalized = normalizeFiltersDialogValue(TYPE_FIELDS, [], [], value, () => []);

		expect(normalized).toEqual([
			{ field: 'recurrence', type: 'enum', operator: '=', selected: [], pinned: [] },
		]);
	});
});

describe('conditionsNormalizer', () => {
	const STATUS: DsFilterCondition = {
		kind: 'field',
		id: 'a',
		field: 'status',
		operator: '=',
		value: ['active'],
	};
	const document = { conditions: [] };

	it('hands the host the document with the draft conditions, and returns the draft when kept', () => {
		const normalizeDraft = vi.fn((draft: DsFilterDocument) => draft);
		const draft = [STATUS];

		expect(conditionsNormalizer(document, normalizeDraft)(draft)).toBe(draft);
		expect(normalizeDraft).toHaveBeenCalledWith({ conditions: draft });
	});

	it("returns the host's conditions when it changes the document", () => {
		const normalize = conditionsNormalizer(document, (draft) => ({ ...draft, conditions: [] }));

		expect(normalize([STATUS])).toEqual([]);
	});
});

describe('group fields', () => {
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
					options: [{ value: 'children', label: 'Children' }],
				},
				{ id: 'name', label: 'Workflow name', type: 'single-select', loadOptions: () => Promise.resolve([]) },
				{ id: 'version', label: 'Version', type: 'enum', dependsOn: 'name' },
			],
		},
	]);
	const condition: DsFilterFieldCondition = {
		kind: 'field',
		id: 'c1',
		field: 'workflows',
		operator: '=',
		value: {
			depth: { operator: '=', value: 'direct' },
			relationship: { operator: '=', value: 'children' },
			name: { operator: '=', value: 'backup' },
		},
		options: [
			{ value: 'direct', label: 'Direct', part: 'depth' },
			{ value: 'backup', label: 'Nightly backup', part: 'name' },
		],
	};

	it('describes a group by its label and the filled part values', () => {
		expect(describeCondition(condition, GROUP_FIELDS)).toEqual({
			fieldPath: ['Embedded workflows'],
			value: 'Direct, Children, Nightly backup',
			groupParts: [
				{ id: 'depth', label: 'Depth', operator: '=', value: 'Direct' },
				{ id: 'relationship', label: 'Relationship', operator: '=', value: 'Children' },
				{ id: 'name', label: 'Workflow name', operator: '=', value: 'Nightly backup' },
			],
		});
	});

	it('shows no operator for a group', () => {
		expect(conditionOperators(condition, GROUP_FIELDS)).toBeNull();
		expect(toSummaryItems({ conditions: [condition], fields: GROUP_FIELDS })).toEqual([
			{ kind: 'condition', id: 'c1', label: 'Embedded workflows', value: 'Direct, Children, Nightly backup' },
		]);
	});

	it('has one tab per group, which starts from the part defaults', () => {
		const [tab] = filtersDialogTabs(GROUP_FIELDS);

		expect(tab?.id).toBe('workflows');
		expect(tab && emptyFiltersDialogEntry(tab)).toEqual({
			type: 'group',
			field: 'workflows',
			value: { depth: { operator: '=', value: 'direct' } },
		});
		expect(conditionDialogTab(condition, GROUP_FIELDS)).toBe('workflows');
	});

	it('is set only when every required part is filled', () => {
		const [tab] = filtersDialogTabs(GROUP_FIELDS);
		const entry = (value: DsFilterGroupValue) => ({ type: 'group' as const, field: 'workflows', value });

		expect(tab && isFiltersDialogEntrySet(tab, entry({ depth: { operator: '=', value: 'direct' } }))).toBe(
			false,
		);
		expect(
			tab &&
				isFiltersDialogEntrySet(
					tab,
					entry({
						depth: { operator: '=', value: 'direct' },
						relationship: { operator: '=', value: 'children' },
					}),
				),
		).toBe(true);
	});

	it('seeds the entry from the condition and saves it back in place with its snapshot', () => {
		const seeded = toFiltersDialogValue(GROUP_FIELDS, [condition], []);

		expect(seeded).toEqual([
			{ type: 'group', field: 'workflows', value: condition.value, selectedOptions: condition.options },
		]);

		const saved = fromFiltersDialogValue(
			GROUP_FIELDS,
			[condition],
			[],
			[
				{
					type: 'group',
					field: 'workflows',
					value: {
						depth: { operator: '=', value: 'all' },
						relationship: { operator: '=', value: 'children' },
						name: { operator: '=', value: 'backup' },
					},
				},
			],
		);

		expect(saved.conditions).toEqual([
			{
				kind: 'field',
				id: 'c1',
				field: 'workflows',
				operator: '=',
				value: {
					depth: { operator: '=', value: 'all' },
					relationship: { operator: '=', value: 'children' },
					name: { operator: '=', value: 'backup' },
				},
				options: [
					{ value: 'all', label: 'All levels', part: 'depth' },
					{ value: 'children', label: 'Children', part: 'relationship' },
				],
			},
		]);
	});

	it('removes the group when every part is cleared', () => {
		const saved = fromFiltersDialogValue(
			GROUP_FIELDS,
			[condition],
			[],
			[{ type: 'group', field: 'workflows', value: {} }],
		);

		expect(saved.conditions).toEqual([]);
	});
});
