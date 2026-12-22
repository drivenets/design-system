import type {
	DsFiltersBarFiltersDialogEnumEntry,
	DsFiltersBarFiltersDialogEntry,
	DsFiltersBarFiltersDialogGroupTab,
	DsFiltersBarFiltersDialogScalarTab,
	DsFiltersBarFiltersDialogTab,
	DsFiltersBarFiltersDialogTreeEntry,
	DsFiltersBarFiltersDialogValue,
} from './components/ds-filters-bar-filters-dialog';
import { serializeFilterQuery } from './query-language/serialize-query';
import {
	cleanGroupValue,
	defaultGroupValue,
	describeGroupParts,
	groupSnapshot,
	isGroupEmpty,
	isGroupSet,
	isGroupValue,
	isSameGroupValue,
	missingRequiredParts,
} from './group-field';
import { resolveGroupField, resolveScalarField } from './resolve-fields';
import {
	comparisonFilterOperators,
	defaultDsFiltersBarLocale,
	enumFilterOperators,
	filtersBarViews,
	textFilterOperators,
	treeFilterOperators,
	type DsFilterComparisonOperator,
	type DsFilterCondition,
	type DsFilterConditionOption,
	type DsFilterDocument,
	type DsFilterDocumentInput,
	type DsFilterEnumOperator,
	type DsFiltersBarLocale,
	type DsFiltersBarResolvedLocale,
	type DsFilterResolvedField,
	type DsFilterResolvedGroupPart,
	type DsFilterFieldCondition,
	type DsFilterOperatorLocale,
	type DsFilterOperatorValue,
	type DsFilterOption,
	type DsFiltersBarOperatorsLocale,
	type DsFiltersBarResolvedOperatorsLocale,
	type DsFilterPin,
	type DsFilterRange,
	type DsFilterResolvedOperator,
	type DsFilterResolvedScalarField,
	type DsFilterSearchCondition,
	type DsFilterTextOperator,
	type DsFilterTreeOperator,
	type DsFilterValue,
	type DsFiltersBarView,
} from './ds-filters-bar.types';
import { filterTreeNames, filterTreeSnapshot, normalizeFilterTreeValue } from './tree-field';

const ID_RANDOM_WORDS = 2;
const HEX_RADIX = 16;

export const isFiltersBarView = (value: string | null): value is DsFiltersBarView =>
	filtersBarViews.some((view) => view === value);

/**
 * Random, so ids stay unique across reloads and conditions restored from a **Saved filter**.
 * `crypto.randomUUID` is avoided because it needs a secure context.
 */
export const createConditionId = (): string => {
	const words = crypto.getRandomValues(new Uint32Array(ID_RANDOM_WORDS));

	return `condition-${Array.from(words, (word) => word.toString(HEX_RADIX)).join('')}`;
};

const labelFor = (options: ReadonlyArray<DsFilterOption>, value: string) =>
	options.find((option) => option.value === value)?.label ?? value;

/**
 * The trimmed text as a search condition, or `null` when blank. `scopes` is left out when empty.
 */
export const createSearchCondition = (
	text: string,
	scopes: ReadonlyArray<string> = [],
	id: string = createConditionId(),
): DsFilterSearchCondition | null => {
	const trimmed = text.trim();

	if (!trimmed) {
		return null;
	}

	return { kind: 'search', id, text: trimmed, ...(scopes.length > 0 && { scopes }) };
};

/**
 * The document's search condition. A document holds at most one; of a hand-written one with more,
 * the first counts.
 */
export const searchConditionOf = (
	conditions: ReadonlyArray<DsFilterCondition>,
): DsFilterSearchCondition | undefined =>
	conditions.find((condition): condition is DsFilterSearchCondition => condition.kind === 'search');

/**
 * Puts `search` in place of every search condition, where the first one was, else first. `null`
 * removes them.
 */
export const withSearchCondition = (
	conditions: ReadonlyArray<DsFilterCondition>,
	search: DsFilterSearchCondition | null,
): ReadonlyArray<DsFilterCondition> => {
	const index = conditions.findIndex((condition) => condition.kind === 'search');
	const others = conditions.filter((condition) => condition.kind !== 'search');

	if (!search) {
		return others;
	}

	const at = Math.max(index, 0);

	return [...others.slice(0, at), search, ...others.slice(at)];
};

export const isSameScopes = (a: ReadonlyArray<string>, b: ReadonlyArray<string>) =>
	a.length === b.length && a.every((value) => b.includes(value));

/**
 * Checked values in `options` order, any value missing from `options` last
 */
export const orderScopes = (
	options: ReadonlyArray<DsFilterOption>,
	values: ReadonlyArray<string>,
): ReadonlyArray<string> => [
	...options.flatMap((option) => (values.includes(option.value) ? [option.value] : [])),
	...values.filter((value) => !options.some((option) => option.value === value)),
];

const SCOPE_SEPARATOR = ' + ';

/**
 * The checked scopes as one label, for example `Basic + Inputs`
 */
export const scopesLabel = (options: ReadonlyArray<DsFilterOption>, values: ReadonlyArray<string>): string =>
	orderScopes(options, values)
		.map((value) => labelFor(options, value))
		.join(SCOPE_SEPARATOR);

export const appendCondition = (
	conditions: ReadonlyArray<DsFilterCondition>,
	condition: DsFilterCondition,
): ReadonlyArray<DsFilterCondition> => [...conditions, condition];

export const replaceCondition = (
	conditions: ReadonlyArray<DsFilterCondition>,
	condition: DsFilterCondition,
): ReadonlyArray<DsFilterCondition> =>
	conditions.map((item) => (item.id === condition.id ? condition : item));

export const removeConditionById = (
	conditions: ReadonlyArray<DsFilterCondition>,
	id: string,
): ReadonlyArray<DsFilterCondition> => conditions.filter((item) => item.id !== id);

/**
 * Shared by the summary line and the chips, so every view words a condition the same way
 */
export interface DsFilterConditionDescription {
	/**
	 * Field then subfield labels, for example `['Input', 'Name']`. Empty for search conditions.
	 */
	fieldPath: ReadonlyArray<string>;
	/**
	 * Operator in words, for example `not equals`
	 */
	operator?: string;
	/**
	 * Operator in compact form for chips, for example `≠`
	 */
	operatorSymbol?: string;
	value: string;
	/**
	 * The names `value` joins, for a tree condition only: its topmost fully checked nodes
	 */
	valueNames?: ReadonlyArray<string>;
	/**
	 * Every filled part in schema order, for a group condition only. `operator` is the part
	 * operator's symbol, or its words when it has no symbol.
	 */
	groupParts?: ReadonlyArray<{ id: string; label: string; operator: string; value: string }>;
}

const RANGE_SEPARATOR = ' – ';

/**
 * Where a selected option's label comes from: the condition's snapshot for a field that loads its
 * options, the field's own options otherwise, so renaming a static option renames its chips
 */
export const preferredOptions = (
	field: Extract<DsFilterResolvedScalarField, { type: 'enum' }>,
	snapshot: ReadonlyArray<DsFilterOption>,
): ReadonlyArray<DsFilterOption> =>
	field.loadOptions ? [...snapshot, ...field.options] : [...field.options, ...snapshot];

export const isRange = (value: DsFilterValue): value is DsFilterRange<number> | DsFilterRange<string> =>
	typeof value === 'object' && 'from' in value;

const VALUE_SEPARATOR = ', ';

const formatValue = (
	value: DsFilterValue,
	field: DsFilterResolvedScalarField | undefined,
	snapshot: ReadonlyArray<DsFilterConditionOption> = [],
): string => {
	if (isRange(value)) {
		return [value.from ?? '', value.to ?? ''].map(String).join(RANGE_SEPARATOR).trim();
	}

	if (isGroupValue(value)) {
		return '';
	}

	if (typeof value === 'object') {
		const options = field?.type === 'enum' ? preferredOptions(field, snapshot) : snapshot;

		return value.map((item) => labelFor(options, item)).join(VALUE_SEPARATOR);
	}

	if (typeof value === 'string' && field?.type === 'date') {
		return labelFor(field.presets, value);
	}

	return String(value);
};

/**
 * Falls back to raw ids when a field, subfield, operator or option is missing from `fields`, so a
 * **Saved filter** that references a removed field still shows instead of breaking the bar.
 */
export const describeCondition = (
	condition: DsFilterCondition,
	fields: ReadonlyArray<DsFilterResolvedField>,
): DsFilterConditionDescription => {
	if (condition.kind === 'search') {
		return { fieldPath: [], value: condition.text };
	}

	const field = fields.find((item) => item.id === condition.field);

	if (field?.type === 'group') {
		const groupValue = isGroupValue(condition.value) ? condition.value : {};
		const groupParts = describeGroupParts(field, groupValue, condition.options).map(
			({ part, operator, names }) => ({
				id: part.id,
				label: part.label,
				operator: operator.symbol,
				value: names.join(VALUE_SEPARATOR),
			}),
		);

		return {
			fieldPath: [field.label],
			value: groupParts.map((part) => part.value).join(VALUE_SEPARATOR),
			groupParts,
		};
	}

	const subfield =
		field?.type === 'compound' ? field.subfields.find((item) => item.id === condition.subfield) : undefined;
	const scalarField = field?.type === 'compound' ? subfield : field;
	const operator = scalarField?.operators.find((item) => item.value === condition.operator);

	const fieldPath = [field?.label ?? condition.field];

	if (condition.subfield) {
		fieldPath.push(subfield?.label ?? condition.subfield);
	}

	const description = {
		fieldPath,
		operator: operator?.label ?? condition.operator,
		operatorSymbol: operator?.symbol ?? condition.operator,
	};

	if (scalarField?.type === 'tree' && Array.isArray(condition.value)) {
		const valueNames = filterTreeNames(scalarField.nodes, condition.value, condition.options);

		return { ...description, value: valueNames.join(VALUE_SEPARATOR), valueNames };
	}

	return { ...description, value: formatValue(condition.value, scalarField, condition.options) };
};

/**
 * One part of the collapsed summary line. Each ends with `;`, except a saved filter that other
 * items follow.
 */
export type DsFiltersBarSummaryItem =
	| { kind: 'empty' }
	| { kind: 'savedFilter'; name: string }
	| {
			kind: 'search';
			id: string;
			/**
			 * The checked scopes, as in `Basic + Inputs`. Absent for a search without scopes.
			 */
			label?: string;
			value: string;
	  }
	| {
			kind: 'condition';
			id: string;
			label: string;
			/**
			 * Operator in words. Absent for `=`, which reads as `Field: value`.
			 */
			operator?: string;
			value: string;
	  };

export interface DsFiltersBarSummarySource {
	conditions: ReadonlyArray<DsFilterCondition>;
	fields: ReadonlyArray<DsFilterResolvedField>;
	searchScopeOptions?: ReadonlyArray<DsFilterOption>;
	activeSavedFilterName?: string;
}

const EQUALS_OPERATOR = '=';
const FIELD_PATH_SEPARATOR = ' › ';

const toSummaryCondition = (
	condition: DsFilterCondition,
	fields: ReadonlyArray<DsFilterResolvedField>,
	searchScopeOptions: ReadonlyArray<DsFilterOption>,
): DsFiltersBarSummaryItem => {
	const { fieldPath, operator, value } = describeCondition(condition, fields);

	if (condition.kind === 'search') {
		const scopes = condition.scopes ?? [];

		return {
			kind: 'search',
			id: condition.id,
			...(scopes.length > 0 && { label: scopesLabel(searchScopeOptions, scopes) }),
			value,
		};
	}

	const shownOperator = condition.operator === EQUALS_OPERATOR ? undefined : operator;

	return {
		kind: 'condition',
		id: condition.id,
		label: fieldPath.join(FIELD_PATH_SEPARATOR),
		...(shownOperator && { operator: shownOperator }),
		value,
	};
};

/**
 * Orders the collapsed summary: the **Active saved filter** first, then the conditions. `View: All`
 * only shows when there is neither a saved filter nor anything to list.
 */
export const toSummaryItems = ({
	conditions,
	fields,
	searchScopeOptions = [],
	activeSavedFilterName,
}: DsFiltersBarSummarySource): DsFiltersBarSummaryItem[] => {
	const items = conditions.map((condition) => toSummaryCondition(condition, fields, searchScopeOptions));

	if (activeSavedFilterName) {
		return [{ kind: 'savedFilter', name: activeSavedFilterName }, ...items];
	}

	return items.length ? items : [{ kind: 'empty' }];
};

/**
 * One line naming the whole condition, for example `Input Name contains WF456`, so two conditions on
 * the same field stay distinguishable to screen readers
 */
export const conditionText = ({ fieldPath, operator, value }: DsFilterConditionDescription): string =>
	[...fieldPath, operator, value].filter(Boolean).join(' ');

const MIN_EDITABLE_OPERATORS = 2;

/**
 * Operators the condition can switch between in place, or `null` when there is nothing to pick: a
 * field or subfield missing from `fields`, a single operator, or a range, which only goes with `=`.
 */
export const conditionOperators = (
	condition: DsFilterFieldCondition,
	fields: ReadonlyArray<DsFilterResolvedField>,
): ReadonlyArray<DsFilterResolvedOperator> | null => {
	if (isRange(condition.value)) {
		return null;
	}

	const field = fields.find((item) => item.id === condition.field);

	if (field?.type === 'group') {
		return null;
	}

	const scalarField =
		field?.type === 'compound' ? field.subfields.find((item) => item.id === condition.subfield) : field;

	if (!scalarField || scalarField.operators.length < MIN_EDITABLE_OPERATORS) {
		return null;
	}

	return scalarField.operators;
};

const PATH_SEPARATOR = '.';
const TAB_LABEL_SEPARATOR = ' › ';

const scalarTab = (
	schema: DsFilterResolvedScalarField,
	parent?: DsFilterResolvedField,
): DsFiltersBarFiltersDialogTab | null => {
	if (schema.type === 'enum' && !schema.options.length && !schema.loadOptions) {
		return null;
	}

	if (schema.type === 'tree' && !schema.nodes.length && !schema.loadOptions) {
		return null;
	}

	if (!parent) {
		return { id: schema.id, field: schema.id, label: schema.label, schema };
	}

	return {
		id: `${parent.id}${PATH_SEPARATOR}${schema.id}`,
		field: parent.id,
		subfield: schema.id,
		label: `${parent.label}${TAB_LABEL_SEPARATOR}${schema.label}`,
		schema,
	};
};

/**
 * One tab per top-level scalar field, per compound subfield and per group field, in `fields`
 * order. Enum fields with neither options nor `loadOptions`, and tree fields with neither nodes
 * nor `loadOptions`, are skipped.
 */
export const filtersDialogTabs = (
	fields: ReadonlyArray<DsFilterResolvedField>,
): ReadonlyArray<DsFiltersBarFiltersDialogTab> =>
	fields.flatMap((field) => {
		if (field.type === 'group') {
			return [{ id: field.id, field: field.id, label: field.label, schema: field }];
		}

		const tabs =
			field.type === 'compound' ? field.subfields.map((sub) => scalarTab(sub, field)) : [scalarTab(field)];

		return tabs.filter((tab): tab is DsFiltersBarFiltersDialogTab => tab !== null);
	});

/**
 * Top-level enum tabs: the only ones whose options can be pinned, since a pin names no subfield
 */
export const canPinOptions = (tab: DsFiltersBarFiltersDialogTab) =>
	tab.schema.type === 'enum' && !tab.subfield && !tab.schema.loadOptions;

const isEntryOf = (entry: DsFiltersBarFiltersDialogEntry, tab: DsFiltersBarFiltersDialogTab) =>
	entry.field === tab.field && entry.subfield === tab.subfield && entry.type === tab.schema.type;

const includesOperator = (operators: ReadonlyArray<string>, operator: string) => operators.includes(operator);

const isScalarOrRange = (condition: DsFilterFieldCondition, scalar: 'number' | 'string') => {
	const { value, operator } = condition;

	if (isRange(value)) {
		return operator === '=' && [value.from, value.to].every((end) => end === null || typeof end === scalar);
	}

	return typeof value === scalar && includesOperator(comparisonFilterOperators, operator);
};

type GroupTab = DsFiltersBarFiltersDialogGroupTab;
type ScalarTab = DsFiltersBarFiltersDialogScalarTab;

export const isGroupTab = (tab: DsFiltersBarFiltersDialogTab): tab is GroupTab => tab.schema.type === 'group';

/**
 * The tab's field with its operators and presets spelled out. The bar builds tabs from resolved
 * fields, so this only fills in defaults for a tab built elsewhere.
 */
const schemaOf = (tab: ScalarTab) => resolveScalarField(tab.schema);

/**
 * The tab's group with every part's operators, and its options or nodes, filled in
 */
export const groupOf = (tab: GroupTab) => resolveGroupField(tab.schema);

const fieldHasOperator = (tab: ScalarTab, operator: string) =>
	schemaOf(tab).operators.some((item) => item.value === operator);

/**
 * Whether the tab can show the condition: same field and subfield, an operator the field lists, and
 * a value of the tab's type
 */
const tabShows = (
	tab: DsFiltersBarFiltersDialogTab,
	condition: DsFilterCondition,
): condition is DsFilterFieldCondition => {
	if (condition.kind !== 'field' || condition.field !== tab.field || condition.subfield !== tab.subfield) {
		return false;
	}

	if (isGroupTab(tab)) {
		return isGroupValue(condition.value);
	}

	if (!fieldHasOperator(tab, condition.operator)) {
		return false;
	}

	switch (tab.schema.type) {
		case 'enum':
			return includesOperator(enumFilterOperators, condition.operator) && Array.isArray(condition.value);
		case 'tree':
			return includesOperator(treeFilterOperators, condition.operator) && Array.isArray(condition.value);
		case 'text':
			return includesOperator(textFilterOperators, condition.operator) && typeof condition.value === 'string';
		case 'number':
			return isScalarOrRange(condition, 'number');
		case 'date':
			return isScalarOrRange(condition, 'string');
	}
};

/**
 * Id of the filters dialog tab that can edit the condition, or `undefined` when there is none
 */
export const conditionDialogTab = (
	condition: DsFilterCondition,
	fields: ReadonlyArray<DsFilterResolvedField>,
): string | undefined => filtersDialogTabs(fields).find((tab) => tabShows(tab, condition))?.id;

const BETWEEN = 'between';
const NO_VALUES: ReadonlyArray<string> = Object.freeze([]);
const OPEN_RANGE = Object.freeze({ from: null, to: null });

/**
 * A tab's entry before anything is set: its first operator, or `=` when it has none
 */
export const emptyFiltersDialogEntry = (
	tab: DsFiltersBarFiltersDialogTab,
): DsFiltersBarFiltersDialogEntry => {
	const key = tab.subfield ? { field: tab.field, subfield: tab.subfield } : { field: tab.field };

	if (isGroupTab(tab)) {
		return { ...key, type: 'group', value: defaultGroupValue(groupOf(tab)) };
	}

	const schema = schemaOf(tab);

	switch (schema.type) {
		case 'enum':
			return {
				...key,
				type: 'enum',
				operator: schema.operators[0]?.value ?? '=',
				selected: NO_VALUES,
				pinned: NO_VALUES,
			};
		case 'tree':
			return { ...key, type: 'tree', operator: schema.operators[0]?.value ?? '=', selected: NO_VALUES };
		case 'text':
			return { ...key, type: 'text', operator: schema.operators[0]?.value ?? '=', text: '' };
		case 'number':
			return {
				...key,
				type: 'number',
				operator: schema.operators[0]?.value ?? '=',
				value: null,
				range: OPEN_RANGE,
			};
		case 'date':
			return {
				...key,
				type: 'date',
				operator: schema.operators[0]?.value ?? '=',
				preset: null,
				date: null,
				range: OPEN_RANGE,
			};
	}
};

/**
 * A `>=` and a `<=` condition on one field, such as two the builder added, read as one range
 */
const rangeFromPair = (
	conditions: ReadonlyArray<DsFilterFieldCondition>,
): DsFilterRange<number | string> | null => {
	const lower = conditions.find((item) => item.operator === '>=' && !isRange(item.value));
	const upper = conditions.find((item) => item.operator === '<=' && !isRange(item.value));

	if (!lower || !upper) {
		return null;
	}

	return { from: lower.value as number | string, to: upper.value as number | string };
};

const treeNodesOf = (tab: ScalarTab) => {
	const schema = schemaOf(tab);

	return schema.type === 'tree' ? schema.nodes : [];
};

const seedEntry = (
	tab: DsFiltersBarFiltersDialogTab,
	shown: ReadonlyArray<DsFilterFieldCondition>,
	pinned: ReadonlyArray<string>,
): DsFiltersBarFiltersDialogEntry => {
	const empty = emptyFiltersDialogEntry(tab);
	const [first] = shown;

	if (empty.type === 'enum') {
		return first
			? {
					...empty,
					operator: first.operator as DsFilterEnumOperator,
					selected: first.value as ReadonlyArray<string>,
					...(first.options && { selectedOptions: first.options }),
					pinned,
				}
			: { ...empty, pinned };
	}

	if (!first) {
		return empty;
	}

	if (isGroupTab(tab) || empty.type === 'group') {
		return {
			type: 'group',
			field: tab.field,
			value: isGroupValue(first.value) ? first.value : {},
			...(first.options && { selectedOptions: first.options }),
		};
	}

	if (empty.type === 'tree') {
		return {
			...empty,
			operator: first.operator as DsFilterTreeOperator,
			selected: normalizeFilterTreeValue(treeNodesOf(tab), first.value as ReadonlyArray<string>),
			...(first.options && { selectedOptions: first.options }),
		};
	}

	if (empty.type === 'text') {
		return { ...empty, operator: first.operator as DsFilterTextOperator, text: first.value as string };
	}

	// `between` saves as `=`, so only a field that lists `=` can show a range.
	const range = fieldHasOperator(tab, '=')
		? (rangeFromPair(shown) ?? (isRange(first.value) ? first.value : null))
		: null;

	if (empty.type === 'number') {
		return range
			? { ...empty, operator: BETWEEN, range: range as DsFilterRange<number> }
			: { ...empty, operator: first.operator as DsFilterComparisonOperator, value: first.value as number };
	}

	if (range) {
		return { ...empty, operator: BETWEEN, range: range as DsFilterRange<string> };
	}

	const value = first.value as string;
	const schema = schemaOf(tab);
	const isPreset = schema.type === 'date' && schema.presets.some((preset) => preset.value === value);

	return {
		...empty,
		operator: first.operator as DsFilterComparisonOperator,
		preset: isPreset ? value : null,
		date: isPreset ? null : value,
	};
};

/**
 * One entry per tab that has conditions or pins. A tab with several conditions shows the first,
 * except that a `>=` and `<=` pair on a number or date field shows as `between`.
 */
export const toFiltersDialogValue = (
	fields: ReadonlyArray<DsFilterResolvedField>,
	conditions: ReadonlyArray<DsFilterCondition>,
	pins: ReadonlyArray<DsFilterPin>,
): DsFiltersBarFiltersDialogValue =>
	filtersDialogTabs(fields).flatMap((tab): DsFiltersBarFiltersDialogEntry[] => {
		const shown = conditions.filter((condition) => tabShows(tab, condition));
		const pinned = canPinOptions(tab)
			? pins.filter((pin) => pin.field === tab.field).map((pin) => pin.value)
			: [];

		if (!shown.length && !pinned.length) {
			return [];
		}

		return [seedEntry(tab, shown, pinned)];
	});

const hasRangeEnd = (range: DsFilterRange<number | string>) => range.from !== null || range.to !== null;

/**
 * The condition value an entry saves, or `null` when nothing is set
 */
const entryCondition = (
	tab: DsFiltersBarFiltersDialogTab,
	entry: DsFiltersBarFiltersDialogEntry,
): Pick<DsFilterFieldCondition, 'operator' | 'value'> | null => {
	switch (entry.type) {
		case 'group': {
			if (!isGroupTab(tab)) {
				return null;
			}

			const group = groupOf(tab);
			const value = cleanGroupValue(group, entry.value);

			return isGroupSet(group, value) ? { operator: '=', value } : null;
		}
		case 'enum':
		case 'tree':
			return entry.selected.length ? { operator: entry.operator, value: entry.selected } : null;
		case 'text':
			return entry.text.trim() ? { operator: entry.operator, value: entry.text.trim() } : null;
		case 'number':
			if (entry.operator === BETWEEN) {
				return hasRangeEnd(entry.range) ? { operator: '=', value: entry.range } : null;
			}

			return entry.value === null ? null : { operator: entry.operator, value: entry.value };
		case 'date': {
			if (entry.operator === BETWEEN) {
				return hasRangeEnd(entry.range) ? { operator: '=', value: entry.range } : null;
			}

			const value = entry.preset ?? entry.date;

			return value === null ? null : { operator: entry.operator, value };
		}
	}
};

/**
 * Whether Save turns the entry into a condition
 */
export const isFiltersDialogEntrySet = (
	tab: DsFiltersBarFiltersDialogTab,
	entry: DsFiltersBarFiltersDialogEntry,
) => entryCondition(tab, entry) !== null;

/**
 * The empty required parts that keep Save disabled: none while the group is empty or holds only its
 * defaults, as an untouched tab does
 */
export const filtersDialogEntryMissingParts = (
	tab: DsFiltersBarFiltersDialogTab,
	entry: DsFiltersBarFiltersDialogEntry,
): ReadonlyArray<DsFilterResolvedGroupPart> => {
	if (entry.type !== 'group' || !isGroupTab(tab)) {
		return [];
	}

	const group = groupOf(tab);
	const value = cleanGroupValue(group, entry.value);

	if (isGroupEmpty(group, value) || isSameGroupValue(value, defaultGroupValue(group))) {
		return [];
	}

	return missingRequiredParts(group, value);
};

type SavedCondition = Pick<DsFilterFieldCondition, 'operator' | 'value'>;

const isSameValue = (a: DsFilterValue, b: DsFilterValue): boolean => {
	if (Array.isArray(a) && Array.isArray(b)) {
		return a.length === b.length && a.every((item, index) => item === b[index]);
	}

	if (isGroupValue(a) && isGroupValue(b)) {
		return isSameGroupValue(a, b);
	}

	if (isRange(a) && isRange(b)) {
		return a.from === b.from && a.to === b.to;
	}

	return a === b;
};

const isSameSaved = (a: SavedCondition | null, b: SavedCondition | null) =>
	a === null || b === null ? a === b : a.operator === b.operator && isSameValue(a.value, b.value);

/**
 * The checked options of an enum entry, in value order, labeled as `preferredOptions` says. Values
 * no known option names are left out.
 */
const selectedOptionsOf = (
	entry: DsFiltersBarFiltersDialogEnumEntry,
	tab: ScalarTab,
): ReadonlyArray<DsFilterOption> => {
	const schema = schemaOf(tab);
	const known = schema.type === 'enum' ? preferredOptions(schema, entry.selectedOptions ?? []) : [];

	return entry.selected.flatMap((value) => known.find((option) => option.value === value) ?? []);
};

/**
 * The checked nodes of a tree entry with their parents, from the field's nodes, else from the
 * entry's snapshot
 */
const treeSnapshotOf = (
	entry: DsFiltersBarFiltersDialogTreeEntry,
	tab: ScalarTab,
): ReadonlyArray<DsFilterConditionOption> => {
	return filterTreeSnapshot(treeNodesOf(tab), entry.selected, entry.selectedOptions);
};

const optionsOf = (
	tab: DsFiltersBarFiltersDialogTab,
	entry: DsFiltersBarFiltersDialogEntry,
	saved: Pick<DsFilterFieldCondition, 'value'>,
): ReadonlyArray<DsFilterConditionOption> | undefined => {
	if (isGroupTab(tab)) {
		return entry.type === 'group' && isGroupValue(saved.value)
			? groupSnapshot(groupOf(tab), saved.value, entry.selectedOptions)
			: undefined;
	}

	switch (entry.type) {
		case 'enum':
			return selectedOptionsOf(entry, tab);
		case 'tree':
			return treeSnapshotOf(entry, tab);
		default:
			return undefined;
	}
};

const toCondition = (
	tab: DsFiltersBarFiltersDialogTab,
	entry: DsFiltersBarFiltersDialogEntry,
	saved: Pick<DsFilterFieldCondition, 'operator' | 'value'>,
	id: string,
): DsFilterFieldCondition => {
	const options = optionsOf(tab, entry, saved);

	return {
		kind: 'field',
		id,
		field: entry.field,
		...(entry.subfield ? { subfield: entry.subfield } : {}),
		...saved,
		...(options && { options }),
	};
};

/**
 * Save replaces every condition of a tab whose value changed: the new one keeps the id and position
 * of the first, the rest are dropped. Tabs left as they were seeded keep all their conditions, and
 * conditions no tab can show are kept as they are.
 * Pins keep their order: unpinned dialog pins are removed in place and new ones are appended.
 */
export const fromFiltersDialogValue = (
	fields: ReadonlyArray<DsFilterResolvedField>,
	conditions: ReadonlyArray<DsFilterCondition>,
	pins: ReadonlyArray<DsFilterPin>,
	value: DsFiltersBarFiltersDialogValue,
): { conditions: ReadonlyArray<DsFilterCondition>; pins: ReadonlyArray<DsFilterPin> } => {
	const tabs = filtersDialogTabs(fields);
	const entries = tabs.flatMap((tab) => value.find((entry) => isEntryOf(entry, tab)) ?? []);
	const seeded = toFiltersDialogValue(fields, conditions, pins);
	const savedOf = (from: DsFiltersBarFiltersDialogValue, tab: DsFiltersBarFiltersDialogTab) => {
		const entry = from.find((item) => isEntryOf(item, tab));

		return entry ? entryCondition(tab, entry) : null;
	};
	const changedTabs = new Set(
		tabs.filter((tab) => !isSameSaved(savedOf(seeded, tab), savedOf(entries, tab))).map((tab) => tab.id),
	);
	const committed = new Map(
		tabs.flatMap((tab) => {
			const entry = entries.find((item) => isEntryOf(item, tab));
			const saved = entry && entryCondition(tab, entry);

			return entry && saved ? [[tab.id, { tab, entry, saved }] as const] : [];
		}),
	);
	const placed = new Set<string>();

	const kept = conditions.flatMap((condition): DsFilterCondition[] => {
		const tab = tabs.find((item) => tabShows(item, condition));

		if (!tab || !changedTabs.has(tab.id)) {
			return [condition];
		}

		const commit = committed.get(tab.id);

		if (!commit || placed.has(tab.id)) {
			return [];
		}

		placed.add(tab.id);

		return [toCondition(commit.tab, commit.entry, commit.saved, condition.id)];
	});

	const added = [...committed.entries()]
		.filter(([tabId]) => changedTabs.has(tabId) && !placed.has(tabId))
		.map(([, commit]) => toCondition(commit.tab, commit.entry, commit.saved, createConditionId()));

	const pinEntries = entries.filter(
		(entry): entry is DsFiltersBarFiltersDialogEnumEntry => entry.type === 'enum' && !entry.subfield,
	);
	const pinnedByField = new Map(pinEntries.map((entry) => [entry.field, entry.pinned] as const));
	const isDialogField = (fieldId: string) => tabs.some((tab) => canPinOptions(tab) && tab.field === fieldId);
	const isKept = (pin: DsFilterPin) =>
		!isDialogField(pin.field) || !!pinnedByField.get(pin.field)?.includes(pin.value);

	const keptPins = pins.filter(isKept);
	const addedPins = pinEntries.flatMap((entry) =>
		entry.pinned
			.filter((pinned) => !keptPins.some((pin) => pin.field === entry.field && pin.value === pinned))
			.map((pinned) => ({ field: entry.field, value: pinned })),
	);

	return { conditions: [...kept, ...added], pins: [...keptPins, ...addedPins] };
};

/**
 * The draft an option of `field` (or of its `subfield`) is judged against: the document without the
 * conditions on that field or subfield, whose value picking the option changes
 */
export const draftWithoutField = (
	draft: DsFilterDocument,
	field: string,
	subfield?: string,
): DsFilterDocument => ({
	...draft,
	conditions: draft.conditions.filter(
		(condition) => condition.kind !== 'field' || condition.field !== field || condition.subfield !== subfield,
	),
});

/**
 * The host's `normalizeDraft` on conditions alone, for the parts that edit them. Returns `draft`
 * itself when the host keeps the document, and gives an id to each condition the host added
 * without one.
 */
export const conditionsNormalizer =
	(document: DsFilterDocument, normalizeDraft: (draft: DsFilterDocument) => DsFilterDocumentInput) =>
	(draft: ReadonlyArray<DsFilterCondition>): ReadonlyArray<DsFilterCondition> => {
		const input = { ...document, conditions: draft };
		const output = normalizeDraft(input);

		if (output === input) {
			return draft;
		}

		return (output.conditions ?? []).map((condition): DsFilterCondition => ({
			...condition,
			id: condition.id ?? createConditionId(),
		}));
	};

/**
 * The dialog value after the host's `normalizeDraft`. Tabs whose saved condition the host changed
 * are seeded again from its draft, keeping their pins; every other tab keeps its entry as it is, so
 * an operator picked without a value survives.
 */
export const normalizeFiltersDialogValue = (
	fields: ReadonlyArray<DsFilterResolvedField>,
	conditions: ReadonlyArray<DsFilterCondition>,
	pins: ReadonlyArray<DsFilterPin>,
	value: DsFiltersBarFiltersDialogValue,
	normalizeConditions: (draft: ReadonlyArray<DsFilterCondition>) => ReadonlyArray<DsFilterCondition>,
): DsFiltersBarFiltersDialogValue => {
	const draft = fromFiltersDialogValue(fields, conditions, pins, value).conditions;
	const normalized = normalizeConditions(draft);

	if (normalized === draft) {
		return value;
	}

	const reseeded = toFiltersDialogValue(fields, normalized, []);

	return filtersDialogTabs(fields).flatMap((tab): DsFiltersBarFiltersDialogEntry[] => {
		const current = value.find((entry) => isEntryOf(entry, tab));
		const next = reseeded.find((entry) => isEntryOf(entry, tab));
		const savedOf = (entry: DsFiltersBarFiltersDialogEntry | undefined) =>
			entry && entryCondition(tab, entry);

		if (isSameSaved(savedOf(current) ?? null, savedOf(next) ?? null)) {
			return current ? [current] : [];
		}

		const seeded = next ?? emptyFiltersDialogEntry(tab);

		return [
			current?.type === 'enum' && seeded.type === 'enum' ? { ...seeded, pinned: current.pinned } : seeded,
		];
	});
};

/**
 * Each operator's words merged over its defaults. An operator that shows its words in chips, such
 * as `contains`, takes a new label as its symbol too.
 */
const mergeOperatorWords = <TValue extends DsFilterOperatorValue>(
	defaults: Readonly<Record<TValue, Required<DsFilterOperatorLocale>>>,
	overrides: Partial<Record<TValue, DsFilterOperatorLocale>> | undefined,
): Readonly<Record<TValue, Required<DsFilterOperatorLocale>>> => {
	if (!overrides) {
		return defaults;
	}

	const merged: Record<TValue, Required<DsFilterOperatorLocale>> = { ...defaults };

	for (const value of Object.keys(overrides) as TValue[]) {
		const words = { ...defaults[value], ...overrides[value] };

		merged[value] =
			overrides[value]?.symbol === undefined && defaults[value].symbol === defaults[value].label
				? { ...words, symbol: words.label }
				: words;
	}

	return merged;
};

const resolveOperatorsLocale = (
	locale: DsFiltersBarOperatorsLocale | undefined,
): DsFiltersBarResolvedOperatorsLocale => {
	const defaults = defaultDsFiltersBarLocale.operators;

	return {
		text: mergeOperatorWords(defaults.text, locale?.text),
		enum: mergeOperatorWords(defaults.enum, locale?.enum),
		number: mergeOperatorWords(defaults.number, locale?.number),
		date: mergeOperatorWords(defaults.date, locale?.date),
	};
};

/**
 * Each section merged over its defaults, one level deep; the view names and each operator's words
 * deeper
 */
export const resolveLocale = (locale: DsFiltersBarLocale | undefined): DsFiltersBarResolvedLocale => {
	const defaults = defaultDsFiltersBarLocale;

	return {
		label: locale?.label ?? defaults.label,
		expand: locale?.expand ?? defaults.expand,
		collapse: locale?.collapse ?? defaults.collapse,
		summary: { ...defaults.summary, ...locale?.summary },
		search: { ...defaults.search, ...locale?.search },
		viewSwitch: {
			...defaults.viewSwitch,
			...locale?.viewSwitch,
			views: { ...defaults.viewSwitch.views, ...locale?.viewSwitch?.views },
		},
		chips: { ...defaults.chips, ...locale?.chips },
		conditions: { ...defaults.conditions, ...locale?.conditions },
		builder: { ...defaults.builder, ...locale?.builder },
		savedFilters: { ...defaults.savedFilters, ...locale?.savedFilters },
		clearAll: { ...defaults.clearAll, ...locale?.clearAll },
		pinned: { ...defaults.pinned, ...locale?.pinned },
		operators: resolveOperatorsLocale(locale?.operators),
		datePresets: { ...defaults.datePresets, ...locale?.datePresets },
	};
};

export const isEmptyDocument = (document: DsFilterDocument) => document.conditions.length === 0;

/**
 * Two documents with the same key filter the same way, whatever their condition ids
 */
export const documentKey = (document: DsFilterDocument): string => {
	const search = searchConditionOf(document.conditions);
	const fieldConditions = document.conditions.filter((condition) => condition.kind === 'field');

	return JSON.stringify([
		serializeFilterQuery(fieldConditions),
		search?.text ?? null,
		[...(search?.scopes ?? [])].sort(),
	]);
};

/**
 * The asked-for view if listed, else the first listed one
 */
export const shownViewFor = (
	requested: DsFiltersBarView,
	views: ReadonlyArray<DsFiltersBarView>,
): DsFiltersBarView => (views.includes(requested) ? requested : (views[0] ?? requested));

export const isSamePin = (a: DsFilterPin, b: DsFilterPin) => a.field === b.field && a.value === b.value;

/**
 * The toggles the pinned row shows: still pinned, on a field `fields` has
 */
export const keepPinned = (
	toggles: ReadonlyArray<DsFilterPin>,
	pins: ReadonlyArray<DsFilterPin>,
	fields: ReadonlyArray<DsFilterResolvedField>,
): ReadonlyArray<DsFilterPin> =>
	toggles.filter(
		(toggle) =>
			pins.some((pin) => isSamePin(pin, toggle)) && fields.some((field) => field.id === toggle.field),
	);

export interface DsFiltersBarPinnedGroup {
	field: string;
	label: string;
	toggles: ReadonlyArray<{ pin: DsFilterPin; label: string }>;
}

const pinOptions = (field: DsFilterResolvedField): ReadonlyArray<DsFilterOption> => {
	switch (field.type) {
		case 'enum':
			return field.options;
		case 'date':
			return field.presets;
		default:
			return [];
	}
};

/**
 * One group per field that has pins, in `fields` order, with one toggle per pin in `pins` order.
 * Pins on fields missing from `fields` are left out.
 */
export const toPinnedGroups = (
	fields: ReadonlyArray<DsFilterResolvedField>,
	pins: ReadonlyArray<DsFilterPin>,
): ReadonlyArray<DsFiltersBarPinnedGroup> =>
	fields.flatMap((field) => {
		const options = pinOptions(field);
		const toggles = pins
			.filter((pin) => pin.field === field.id)
			.map((pin) => ({ pin, label: labelFor(options, pin.value) }));

		return toggles.length ? [{ field: field.id, label: field.label, toggles }] : [];
	});

const isPromise = <T>(value: T | Promise<T>): value is Promise<T> =>
	typeof (value as Partial<Promise<T>> | null | undefined)?.then === 'function';

/**
 * Runs `then` with the result, after it settles when it is a Promise, which is then returned so
 * the control that launched it stays loading meanwhile
 */
export const afterSettled = <T>(result: T | Promise<T>, then: (value: T) => void): void | Promise<void> => {
	if (isPromise(result)) {
		return result.then(then);
	}

	then(result);
};
