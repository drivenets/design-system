import type { CSSProperties, ReactNode, Ref } from 'react';
import { defaultDsSavedFiltersLocale, type DsSavedFiltersLocale } from '../ds-saved-filters';
import {
	defaultDsFiltersBarBuilderLocale,
	type DsFiltersBarBuilderLocale,
} from './components/ds-filters-bar-builder/ds-filters-bar-builder.types';
import {
	defaultDsFiltersBarConditionChipsLocale,
	type DsFiltersBarConditionChipsLocale,
} from './components/ds-filters-bar-condition-chips/ds-filters-bar-condition-chips.types';
import {
	defaultDsFiltersBarFiltersDialogLocale,
	type DsFiltersBarFiltersDialogLocale,
} from './components/ds-filters-bar-filters-dialog/ds-filters-bar-filters-dialog.types';

export const filterOperatorValues = ['=', '!=', '>', '>=', '<', '<=', 'IN', 'NOT IN', '~', '!~'] as const;
export type DsFilterOperatorValue = (typeof filterOperatorValues)[number];

export const enumFilterOperators = ['=', '!=', 'IN', 'NOT IN'] as const;
export type DsFilterEnumOperator = (typeof enumFilterOperators)[number];

export const treeFilterOperators = ['=', '!='] as const;
export type DsFilterTreeOperator = (typeof treeFilterOperators)[number];

export const textFilterOperators = ['=', '!=', '~', '!~'] as const;
export type DsFilterTextOperator = (typeof textFilterOperators)[number];

/**
 * Shared by number and date fields
 */
export const comparisonFilterOperators = ['=', '!=', '>', '>=', '<', '<='] as const;
export type DsFilterComparisonOperator = (typeof comparisonFilterOperators)[number];

export interface DsFilterOperator<TValue extends DsFilterOperatorValue = DsFilterOperatorValue> {
	/**
	 * Query language token stored on the condition, for example `!=`
	 */
	value: TValue;
	/**
	 * Words for the summary line and menus, for example `not equals`. Overrides
	 * `locale.operators` for this field only.
	 */
	label?: string;
	/**
	 * Compact form for chips and operator menus, for example `≠`. Operators with no common symbol,
	 * such as `contains`, show their label. Overrides `locale.operators` for this field only.
	 */
	symbol?: string;
}

/**
 * Operators a field offers: plain values take their words from `locale.operators`, objects also set
 * them for this field only
 */
export type DsFilterOperators<TValue extends DsFilterOperatorValue> = ReadonlyArray<
	TValue | DsFilterOperator<TValue>
>;

export interface DsFilterOption {
	value: string;
	label: string;
	/**
	 * Host metadata, such as the ids behind a name. A condition keeps it with the selected option, so
	 * a saved filter stores it too: keep it serializable.
	 */
	data?: unknown;
}

/**
 * Loads the options of a field from the server while the user types. `draft` is the document the
 * open dialog would save now, without the conditions on this field, so a field can depend on
 * another; for a group part, see the part's `loadOptions`. The bar debounces `search` and aborts
 * `signal` when a newer request starts or the list closes.
 */
export type DsFilterOptionsLoader = (
	search: string,
	draft: DsFilterDocument,
	signal: AbortSignal,
) => Promise<ReadonlyArray<DsFilterOption>>;

/**
 * A node of a tree field. A node with `children` is a branch. `value` must be unique across the
 * whole tree; for a prefix-match API, a path such as `network/routing` works.
 */
export interface DsFilterTreeNode extends DsFilterOption {
	children?: ReadonlyArray<DsFilterTreeNode>;
}

/**
 * Loads the whole tree of a field from the server each time a list opens. `draft` is the document
 * the open dialog would save now, without the conditions on this field; for a group part, see the
 * part's `loadOptions`. The bar aborts `signal` when the list closes. The search filters the
 * loaded tree on the client.
 */
export type DsFilterTreeLoader = (
	draft: DsFilterDocument,
	signal: AbortSignal,
) => Promise<ReadonlyArray<DsFilterTreeNode>>;

export const dateFilterPresets = [
	'today',
	'yesterday',
	'last7Days',
	'last30Days',
	'last90Days',
	'thisMonth',
	'lastMonth',
	'thisYear',
] as const;
/**
 * A built-in date preset. The row matcher resolves each to UTC calendar days: `lastNDays` ends
 * today and includes it, `thisMonth` and `thisYear` run up to today.
 */
export type DsFilterDatePresetValue = (typeof dateFilterPresets)[number];

interface DsFilterFieldBase {
	id: string;
	label: string;
	/**
	 * Disables the field's tab in the filters dialog while it returns a reason, shown in a tooltip
	 * on the tab, such as `Not available while Type is Scheduled`. `draft` is the document Save
	 * would produce now, without the conditions on this field, as for `isOptionDisabled`. A
	 * compound field's reason covers all its subfields. The tab keeps its value: clear it in
	 * `normalizeDraft`.
	 */
	getDisabledReason?: (draft: DsFilterDocument) => string | undefined;
}

/**
 * Picked from a fixed list of options, possibly several at once
 */
export interface DsFilterEnumField extends DsFilterFieldBase {
	type: 'enum';
	/**
	 * @default enumFilterOperators
	 */
	operators?: DsFilterOperators<DsFilterEnumOperator>;
	/**
	 * With `loadOptions`, these only name values in chips and the summary when a condition has no
	 * snapshot of its options.
	 * @default []
	 */
	options?: ReadonlyArray<DsFilterOption>;
	/**
	 * Lists the options from the server instead of `options`. Checked options stay listed and
	 * selected when a newer result leaves them out.
	 */
	loadOptions?: DsFilterOptionsLoader;
	/**
	 * Draws an option row in the filters dialog and the query builder, for example with a status
	 * badge. Chips, the summary and saved filters still show `label`. The row keeps `label` as its
	 * accessible name and hides this content from screen readers, so it must not be interactive.
	 * @default the option's `label`
	 */
	renderOption?: (option: DsFilterOption) => ReactNode;
	/**
	 * Disables an option while a filters dialog or query builder is open. `draft` is the document
	 * Save would produce now, without the conditions on this field (or subfield), so an option is
	 * judged against the other fields. An option the edited condition already holds stays enabled,
	 * so it can be unchecked.
	 */
	isOptionDisabled?: (option: DsFilterOption, draft: DsFilterDocument) => boolean;
}

/**
 * Picked from a tree with checkboxes, several nodes at once. Checking a branch checks all its
 * descendants. The value holds a fully checked branch with all its descendants, and only the
 * checked nodes of a partly checked one; chips and the summary name the topmost fully checked
 * nodes. A `value` you pass must follow the same rule: `normalizeFilterTreeValue` makes one.
 */
export interface DsFilterTreeField extends DsFilterFieldBase {
	type: 'tree';
	/**
	 * Takes its words from `locale.operators.enum`
	 * @default treeFilterOperators
	 */
	operators?: DsFilterOperators<DsFilterTreeOperator>;
	/**
	 * With `loadOptions`, these only name values in chips and the summary when a condition has no
	 * snapshot of its nodes.
	 * @default []
	 */
	nodes?: ReadonlyArray<DsFilterTreeNode>;
	/**
	 * Loads the tree from the server instead of `nodes`
	 */
	loadOptions?: DsFilterTreeLoader;
	/**
	 * Draws a node row in the filters dialog and the query builder. Chips, the summary and saved
	 * filters still show `label`. The row keeps `label` as its accessible name and hides this
	 * content from screen readers, so it must not be interactive.
	 * @default the node's `label`
	 */
	renderOption?: (option: DsFilterOption) => ReactNode;
}

export interface DsFilterTextField extends DsFilterFieldBase {
	type: 'text';
	/**
	 * @default textFilterOperators
	 */
	operators?: DsFilterOperators<DsFilterTextOperator>;
}

export interface DsFilterNumberField extends DsFilterFieldBase {
	type: 'number';
	/**
	 * @default comparisonFilterOperators
	 */
	operators?: DsFilterOperators<DsFilterComparisonOperator>;
}

/**
 * Filtered by a named preset such as "Today", or by a range of ISO 8601 dates
 */
export interface DsFilterDateField extends DsFilterFieldBase {
	type: 'date';
	/**
	 * @default comparisonFilterOperators
	 */
	operators?: DsFilterOperators<DsFilterComparisonOperator>;
	/**
	 * A built-in preset by value, labeled from `locale.datePresets`, or a custom preset with its own
	 * label. The row matcher resolves built-in values itself; custom ones need `resolveDatePreset`.
	 * @default []
	 */
	presets?: ReadonlyArray<DsFilterDatePresetValue | DsFilterOption>;
}

/**
 * An object with named parts, for example Input › Name / Vendor / Version. A condition on it names
 * one subfield.
 */
export interface DsFilterCompoundField extends DsFilterFieldBase {
	type: 'compound';
	subfields: ReadonlyArray<DsFilterScalarField>;
}

export type DsFilterScalarField =
	| DsFilterEnumField
	| DsFilterTreeField
	| DsFilterTextField
	| DsFilterNumberField
	| DsFilterDateField;

interface DsFilterGroupPartBase {
	/**
	 * Unique within the group, and the key of this part in the condition's value. A group cannot
	 * have both a `from` and a `to` part: its value would read as a range.
	 */
	id: string;
	label: string;
	/**
	 * A required part always holds a value: the group cannot be saved while it is empty, and the
	 * query builder offers no way to remove it.
	 * @default false
	 */
	required?: boolean;
	/**
	 * Id of an earlier part this one depends on. A change to that part clears this one, and this
	 * part stays disabled while that part is empty.
	 */
	dependsOn?: string;
}

/**
 * One option out of a list: radios for a required part with up to 4 `options`, else a select that
 * an optional part can clear
 */
export interface DsFilterGroupSingleSelectPart extends DsFilterGroupPartBase {
	type: 'single-select';
	/**
	 * `=` matches the chosen option, `!=` any other. Takes its words from `locale.operators.enum`.
	 * With more than one, the part shows an operator select next to its value.
	 * @default ['=']
	 */
	operators?: DsFilterOperators<DsFilterTreeOperator>;
	/**
	 * With `loadOptions`, these only name values in chips and the summary when a condition has no
	 * snapshot of its options.
	 * @default []
	 */
	options?: ReadonlyArray<DsFilterOption>;
	/**
	 * Lists the options from the server instead of `options`. `draft` holds this group's condition
	 * without this part and the parts that depend on it. The list loads again when a part on its
	 * `dependsOn` chain changes, not when another part does. In the filters dialog, `search` is
	 * always empty.
	 */
	loadOptions?: DsFilterOptionsLoader;
	/**
	 * Option value the part holds when the group is added
	 */
	defaultValue?: string;
}

/**
 * Several options out of a list
 */
export interface DsFilterGroupEnumPart extends DsFilterGroupPartBase {
	type: 'enum';
	/**
	 * `=` matches any of the checked options, `!=` none of them. Takes its words from
	 * `locale.operators.enum`. With more than one, the part shows an operator select next to its
	 * value.
	 * @default ['=']
	 */
	operators?: DsFilterOperators<DsFilterTreeOperator>;
	/**
	 * With `loadOptions`, these only name values in chips and the summary when a condition has no
	 * snapshot of its options.
	 * @default []
	 */
	options?: ReadonlyArray<DsFilterOption>;
	/**
	 * Lists the options from the server instead of `options`. `draft` holds this group's condition
	 * without this part and the parts that depend on it. The list loads again when a part on its
	 * `dependsOn` chain changes, not when another part does.
	 */
	loadOptions?: DsFilterOptionsLoader;
	/**
	 * Option values the part holds when the group is added
	 */
	defaultValue?: ReadonlyArray<string>;
}

export interface DsFilterGroupTextPart extends DsFilterGroupPartBase {
	type: 'text';
	/**
	 * Takes its words from `locale.operators.text`. With more than one, the part shows an operator
	 * select next to its value.
	 * @default ['=']
	 */
	operators?: DsFilterOperators<DsFilterTextOperator>;
	defaultValue?: string;
}

/**
 * Nodes of a tree, stored as a tree field stores them
 */
export interface DsFilterGroupTreePart extends DsFilterGroupPartBase {
	type: 'tree';
	/**
	 * `=` matches any of the checked nodes, `!=` none of them. Takes its words from
	 * `locale.operators.enum`. With more than one, the part shows an operator select next to its
	 * value.
	 * @default ['=']
	 */
	operators?: DsFilterOperators<DsFilterTreeOperator>;
	/**
	 * With `loadOptions`, these only name values in chips and the summary when a condition has no
	 * snapshot of its nodes.
	 * @default []
	 */
	nodes?: ReadonlyArray<DsFilterTreeNode>;
	/**
	 * Loads the tree from the server instead of `nodes`. `draft` holds this group's condition
	 * without this part and the parts that depend on it. The tree loads again when a part on its
	 * `dependsOn` chain changes, not when another part does.
	 */
	loadOptions?: DsFilterTreeLoader;
	/**
	 * Node values the part holds when the group is added, normalized as `normalizeFilterTreeValue`
	 * does
	 */
	defaultValue?: ReadonlyArray<string>;
}

export type DsFilterGroupPart =
	| DsFilterGroupSingleSelectPart
	| DsFilterGroupEnumPart
	| DsFilterGroupTextPart
	| DsFilterGroupTreePart;

/**
 * One filter made of parts that always go together, for example Depth, Relationship and Version
 * of an embedded workflow. A condition on it holds every filled part with its operator; the parts
 * combine with AND, and an empty optional part means "any".
 */
export interface DsFilterGroupField extends DsFilterFieldBase {
	type: 'group';
	/**
	 * In display order. A part may only depend on a part listed before it.
	 */
	parts: ReadonlyArray<DsFilterGroupPart>;
	/**
	 * Lays out the parts in the filters dialog. Receives each part, with its label and control, by
	 * part id; place them in rows, columns or any mix. Place every required part: a part left out
	 * is not shown, but keeps its value and still counts for Save. Without it, the parts stack in
	 * `parts` order. A wide layout may need a wider dialog: set its width in
	 * `slotProps.conditions.dialog.style`.
	 */
	renderParts?: (parts: Readonly<Record<string, ReactNode>>) => ReactNode;
}

export type DsFilterField = DsFilterScalarField | DsFilterCompoundField | DsFilterGroupField;

/**
 * An operator with its words filled in, from the field, `locale.operators` or the defaults
 */
export type DsFilterResolvedOperator<TValue extends DsFilterOperatorValue = DsFilterOperatorValue> = Required<
	DsFilterOperator<TValue>
>;

type Resolved<TField extends DsFilterScalarField, TValue extends DsFilterOperatorValue> = Omit<
	TField,
	'operators'
> & {
	operators: ReadonlyArray<DsFilterResolvedOperator<TValue>>;
};

/**
 * Internal: a field with every operator and preset spelled out, as the bar's parts read it
 */
export type DsFilterResolvedScalarField =
	| (Omit<Resolved<DsFilterEnumField, DsFilterEnumOperator>, 'options'> & {
			options: ReadonlyArray<DsFilterOption>;
	  })
	| (Omit<Resolved<DsFilterTreeField, DsFilterTreeOperator>, 'nodes'> & {
			nodes: ReadonlyArray<DsFilterTreeNode>;
	  })
	| Resolved<DsFilterTextField, DsFilterTextOperator>
	| Resolved<DsFilterNumberField, DsFilterComparisonOperator>
	| (Omit<Resolved<DsFilterDateField, DsFilterComparisonOperator>, 'presets'> & {
			presets: ReadonlyArray<DsFilterOption>;
	  });

export type DsFilterResolvedCompoundField = Omit<DsFilterCompoundField, 'subfields'> & {
	subfields: ReadonlyArray<DsFilterResolvedScalarField>;
};

type ResolvedPart<TPart extends DsFilterGroupPart, TValue extends DsFilterOperatorValue> = Omit<
	TPart,
	'operators'
> & {
	operators: ReadonlyArray<DsFilterResolvedOperator<TValue>>;
};

/**
 * Internal: a group part with its operators, and its options or nodes, filled in
 */
export type DsFilterResolvedGroupPart =
	| (Omit<ResolvedPart<DsFilterGroupSingleSelectPart, DsFilterTreeOperator>, 'options'> & {
			options: ReadonlyArray<DsFilterOption>;
	  })
	| (Omit<ResolvedPart<DsFilterGroupEnumPart, DsFilterTreeOperator>, 'options'> & {
			options: ReadonlyArray<DsFilterOption>;
	  })
	| ResolvedPart<DsFilterGroupTextPart, DsFilterTextOperator>
	| (Omit<ResolvedPart<DsFilterGroupTreePart, DsFilterTreeOperator>, 'nodes'> & {
			nodes: ReadonlyArray<DsFilterTreeNode>;
	  });

export type DsFilterResolvedGroupField = Omit<DsFilterGroupField, 'parts'> & {
	parts: ReadonlyArray<DsFilterResolvedGroupPart>;
};

export type DsFilterResolvedField =
	| DsFilterResolvedScalarField
	| DsFilterResolvedCompoundField
	| DsFilterResolvedGroupField;

/**
 * Inclusive range. `null` leaves that side open.
 */
export interface DsFilterRange<T> {
	from: T | null;
	to: T | null;
}

/**
 * A group part's value: a string for single-select and text parts, an array for enum and tree parts
 */
export type DsFilterGroupPartValue = string | ReadonlyArray<string>;

/**
 * Operators a group part may offer: text parts all four, the others `=` and `!=`
 */
export type DsFilterGroupPartOperator = DsFilterTextOperator | DsFilterTreeOperator;

/**
 * One part of a group condition: its operator, one of the part's `operators`, and its value
 */
export interface DsFilterGroupPartCondition {
	operator: DsFilterGroupPartOperator;
	value: DsFilterGroupPartValue;
}

/**
 * The value of a group condition: one entry per filled part, by part id. An empty optional part
 * has no entry.
 */
export type DsFilterGroupValue = Readonly<Partial<Record<string, DsFilterGroupPartCondition>>>;

/**
 * The value shape depends on the field type:
 * - enum: option values, always an array, even for one
 * - tree: node values, always an array, in tree order
 * - text: a string
 * - number: a number, or a range
 * - date: a preset value, an ISO 8601 date, or a range of ISO 8601 dates
 * - group: an object with one entry per filled part, each with its own operator
 *
 * A range only goes with the `=` operator, meaning "within", both ends included. A group
 * condition's own operator is always `=`.
 */
export type DsFilterValue =
	| ReadonlyArray<string>
	| string
	| number
	| DsFilterRange<number>
	| DsFilterRange<string>
	| DsFilterGroupValue;

/**
 * The free-text search. A document holds at most one.
 */
export interface DsFilterSearchCondition {
	kind: 'search';
	id: string;
	text: string;
	/**
	 * Values of the scopes the text is searched in, from `slotProps.search.scopes`. Absent when the
	 * search has no scopes. The row matcher ignores them.
	 */
	scopes?: ReadonlyArray<string>;
}

/**
 * An option saved on a condition. On a tree condition, `parent` lets chips name the topmost nodes
 * without the tree.
 */
export interface DsFilterConditionOption extends DsFilterOption {
	/**
	 * Value of the parent node, on a tree condition only. Absent for a root node.
	 */
	parent?: string;
	/**
	 * Id of the part the option belongs to, on a group condition only
	 */
	part?: string;
}

export interface DsFilterFieldCondition {
	kind: 'field';
	id: string;
	/**
	 * `DsFilterField.id`
	 */
	field: string;
	/**
	 * Subfield id. Required when `field` is a compound field, absent otherwise.
	 */
	subfield?: string;
	/**
	 * `DsFilterOperator.value`. Must be `=` when `value` is a range.
	 */
	operator: DsFilterOperatorValue;
	value: DsFilterValue;
	/**
	 * The selected options of an enum or tree value, or of a group's single-select, enum and tree
	 * parts, with their labels and `data`, so chips and the host need no option list. The filters
	 * dialog and the query builder fill it on every enum, tree and group condition they save,
	 * leaving out values whose option they never had. Chips take enum labels from it first only on
	 * a field or part with `loadOptions`, and show any other value as it is.
	 */
	options?: ReadonlyArray<DsFilterConditionOption>;
}

/**
 * One **Filter condition**: produced by any view, rendered by any view
 */
export type DsFilterCondition = DsFilterSearchCondition | DsFilterFieldCondition;

/**
 * The **Filter document**: what the bar filters by, its **Filter conditions** only
 */
export interface DsFilterDocument {
	conditions: ReadonlyArray<DsFilterCondition>;
}

export interface DsFilterSearchConditionInput extends Omit<DsFilterSearchCondition, 'id'> {
	id?: string;
}

export interface DsFilterFieldConditionInput extends Omit<DsFilterFieldCondition, 'id'> {
	id?: string;
}

/**
 * A **Filter condition** whose `id` may be left out
 */
export type DsFilterConditionInput = DsFilterSearchConditionInput | DsFilterFieldConditionInput;

/**
 * A **Filter document** as written by hand. A condition without an `id` gets one from its
 * position, so the same input always gets the same ids. Whatever the bar reports is a full
 * `DsFilterDocument`.
 */
export interface DsFilterDocumentInput {
	/**
	 * @default []
	 */
	conditions?: ReadonlyArray<DsFilterConditionInput>;
}

export const emptyFilterDocument: DsFilterDocument = Object.freeze({
	conditions: Object.freeze([]),
});

/**
 * A field option the user pinned for quick access in the pinned row. A user preference, not part
 * of the filter document: loading a saved filter or clearing leaves pins alone.
 */
export interface DsFilterPin {
	field: string;
	value: string;
}

export const filtersBarViews = ['filters', 'builder'] as const;
export type DsFiltersBarView = (typeof filtersBarViews)[number];

export interface DsFiltersBarSummaryLocale {
	/**
	 * Announced result count. Receives the count.
	 */
	resultCount?: (count: number) => string;
	/**
	 * Label shown before the name of the **Active saved filter**
	 */
	activeSavedFilter?: string;
	/**
	 * Label and value shown while there are no conditions, as in `View: All`
	 */
	emptyLabel?: string;
	emptyValue?: string;
	/**
	 * Label shown before the text of a search condition without scopes, as in `Search: AAA`
	 */
	search?: string;
}

export interface DsFiltersBarSearchLocale {
	label?: string;
	placeholder?: string;
	/**
	 * Accessible name of the button that clears the search
	 */
	clear?: string;
	/**
	 * Accessible name of the button that applies the typed text
	 */
	apply?: string;
	/**
	 * Caption above the scope checkboxes
	 */
	scopesCaption?: string;
	/**
	 * Tooltip of the last checked scope, which cannot be switched off
	 */
	lastScopeHint?: string;
}

export interface DsFiltersBarViewSwitchLocale {
	label?: string;
	/**
	 * Accessible names of the icon-only items
	 */
	views?: Partial<Record<DsFiltersBarView, string>>;
}

export type { DsFiltersBarBuilderLocale };

/**
 * Strings of the filters dialog that the filters view opens
 */
export type DsFiltersBarConditionsLocale = DsFiltersBarFiltersDialogLocale;

/**
 * Strings of the add button and the condition chips, shared by the filters and builder views
 */
export type DsFiltersBarChipsLocale = DsFiltersBarConditionChipsLocale;

/**
 * Strings of the saved-filters picker and the save button
 */
export type DsFiltersBarSavedFiltersLocale = DsSavedFiltersLocale;

export interface DsFiltersBarClearAllLocale {
	label?: string;
}

export interface DsFiltersBarPinnedLocale {
	label?: string;
}

/**
 * Words for one operator
 */
export interface DsFilterOperatorLocale {
	/**
	 * For the summary line and menus, for example `not equals`
	 */
	label?: string;
	/**
	 * For chips and operator menus, for example `≠`. Operators with no common symbol, such as
	 * `contains`, show their label.
	 */
	symbol?: string;
}

/**
 * Operator words by field type, since one token reads differently per type: `>` is `greater than`
 * on a number and `after` on a date. An operator object on a field overrides these for that field.
 */
export interface DsFiltersBarOperatorsLocale {
	text?: Partial<Record<DsFilterTextOperator, DsFilterOperatorLocale>>;
	/**
	 * Also used by tree fields
	 */
	enum?: Partial<Record<DsFilterEnumOperator, DsFilterOperatorLocale>>;
	number?: Partial<Record<DsFilterComparisonOperator, DsFilterOperatorLocale>>;
	date?: Partial<Record<DsFilterComparisonOperator, DsFilterOperatorLocale>>;
}

/**
 * Labels of the built-in date presets
 */
export type DsFiltersBarDatePresetsLocale = Partial<Record<DsFilterDatePresetValue, string>>;

export interface DsFiltersBarResolvedOperatorsLocale {
	text: Readonly<Record<DsFilterTextOperator, Required<DsFilterOperatorLocale>>>;
	enum: Readonly<Record<DsFilterEnumOperator, Required<DsFilterOperatorLocale>>>;
	number: Readonly<Record<DsFilterComparisonOperator, Required<DsFilterOperatorLocale>>>;
	date: Readonly<Record<DsFilterComparisonOperator, Required<DsFilterOperatorLocale>>>;
}

/**
 * Strings by part. Each section is merged over its defaults, so a section may set only the strings
 * it changes.
 */
export interface DsFiltersBarLocale {
	/**
	 * Accessible name of the region that holds the bar
	 */
	label?: string;
	/**
	 * Accessible name of the disclosure button while collapsed
	 */
	expand?: string;
	/**
	 * Accessible name of the disclosure button while expanded
	 */
	collapse?: string;
	summary?: DsFiltersBarSummaryLocale;
	search?: DsFiltersBarSearchLocale;
	viewSwitch?: DsFiltersBarViewSwitchLocale;
	/**
	 * The add button and the condition chips of both the filters and builder views
	 */
	chips?: DsFiltersBarChipsLocale;
	/**
	 * The filters dialog
	 */
	conditions?: DsFiltersBarConditionsLocale;
	/**
	 * The query builder dialog
	 */
	builder?: DsFiltersBarBuilderLocale;
	/**
	 * The saved-filters picker and the save button
	 */
	savedFilters?: DsFiltersBarSavedFiltersLocale;
	clearAll?: DsFiltersBarClearAllLocale;
	pinned?: DsFiltersBarPinnedLocale;
	/**
	 * Operator labels and symbols by field type, for every field that lists the operator as a plain
	 * value or leaves `operators` out
	 */
	operators?: DsFiltersBarOperatorsLocale;
	/**
	 * Labels of the built-in date presets a date field lists by value
	 */
	datePresets?: DsFiltersBarDatePresetsLocale;
}

/**
 * Every string of the bar, with each section complete
 */
export interface DsFiltersBarResolvedLocale {
	label: string;
	expand: string;
	collapse: string;
	summary: Required<DsFiltersBarSummaryLocale>;
	search: Required<DsFiltersBarSearchLocale>;
	viewSwitch: Required<Omit<DsFiltersBarViewSwitchLocale, 'views'>> & {
		views: Readonly<Record<DsFiltersBarView, string>>;
	};
	chips: Required<DsFiltersBarChipsLocale>;
	conditions: Required<DsFiltersBarConditionsLocale>;
	builder: Required<DsFiltersBarBuilderLocale>;
	savedFilters: Required<DsFiltersBarSavedFiltersLocale>;
	clearAll: Required<DsFiltersBarClearAllLocale>;
	pinned: Required<DsFiltersBarPinnedLocale>;
	operators: DsFiltersBarResolvedOperatorsLocale;
	datePresets: Readonly<Record<DsFilterDatePresetValue, string>>;
}

export const defaultDsFiltersBarLocale: DsFiltersBarResolvedLocale = Object.freeze({
	label: 'Filters',
	expand: 'Show filters',
	collapse: 'Hide filters',
	summary: Object.freeze({
		resultCount: (count: number) => `${String(count)} results`,
		activeSavedFilter: 'Filter',
		emptyLabel: 'View',
		emptyValue: 'All',
		search: 'Search',
	}),
	search: Object.freeze({
		label: 'Search',
		placeholder: 'Type ‘/’ to search',
		clear: 'Clear search',
		apply: 'Apply search',
		scopesCaption: 'Search in',
		lastScopeHint: 'At least one scope stays on',
	}),
	viewSwitch: Object.freeze({
		label: 'Filter view',
		views: Object.freeze({
			filters: 'Filters',
			builder: 'Query builder',
		}),
	}),
	chips: defaultDsFiltersBarConditionChipsLocale,
	conditions: defaultDsFiltersBarFiltersDialogLocale,
	builder: defaultDsFiltersBarBuilderLocale,
	savedFilters: defaultDsSavedFiltersLocale,
	clearAll: Object.freeze({ label: 'Clear all' }),
	pinned: Object.freeze({ label: 'Pinned' }),
	operators: Object.freeze({
		text: Object.freeze({
			'~': Object.freeze({ label: 'contains', symbol: 'contains' }),
			'!~': Object.freeze({ label: 'does not contain', symbol: 'does not contain' }),
			'=': Object.freeze({ label: 'equals', symbol: '=' }),
			'!=': Object.freeze({ label: 'not equals', symbol: '≠' }),
		}),
		enum: Object.freeze({
			'=': Object.freeze({ label: 'is', symbol: '=' }),
			'!=': Object.freeze({ label: 'is not', symbol: '≠' }),
			IN: Object.freeze({ label: 'is any of', symbol: '∈' }),
			'NOT IN': Object.freeze({ label: 'is none of', symbol: '∉' }),
		}),
		number: Object.freeze({
			'=': Object.freeze({ label: 'equals', symbol: '=' }),
			'!=': Object.freeze({ label: 'not equals', symbol: '≠' }),
			'>': Object.freeze({ label: 'greater than', symbol: '>' }),
			'>=': Object.freeze({ label: 'at least', symbol: '≥' }),
			'<': Object.freeze({ label: 'less than', symbol: '<' }),
			'<=': Object.freeze({ label: 'at most', symbol: '≤' }),
		}),
		date: Object.freeze({
			'=': Object.freeze({ label: 'is', symbol: '=' }),
			'!=': Object.freeze({ label: 'is not', symbol: '≠' }),
			'>': Object.freeze({ label: 'after', symbol: '>' }),
			'>=': Object.freeze({ label: 'on or after', symbol: '≥' }),
			'<': Object.freeze({ label: 'before', symbol: '<' }),
			'<=': Object.freeze({ label: 'on or before', symbol: '≤' }),
		}),
	}),
	datePresets: Object.freeze({
		today: 'Today',
		yesterday: 'Yesterday',
		last7Days: 'Last 7 days',
		last30Days: 'Last 30 days',
		last90Days: 'Last 90 days',
		thisMonth: 'This month',
		lastMonth: 'Last month',
		thisYear: 'This year',
	}),
});

/**
 * One **Saved filter**: a named snapshot of a **Filter document**
 */
export interface DsFiltersBarSavedFilter {
	id: string;
	name: string;
	document: DsFilterDocumentInput;
}

/**
 * The product keeps the items and persists them; the bar loads a chosen item into its document,
 * counts its conditions, and marks it dirty once the document differs from it. Every callback may
 * return a Promise to keep the control that launched it loading until it settles.
 */
export interface DsFiltersBarSavedFiltersConfig {
	items: ReadonlyArray<DsFiltersBarSavedFilter>;
	/**
	 * Id of the **Active saved filter**, or `null`. Pair with `onActiveIdChange`. It does not load
	 * the item's document: pair it with the bar's `value`.
	 */
	activeId?: string | null;
	/**
	 * The bar also starts from this item's document when neither `value` nor `defaultValue` is
	 * given.
	 * @default null
	 */
	defaultActiveId?: string | null;
	onActiveIdChange?: (id: string | null) => void;
	/**
	 * Returns the new item's id, which becomes the **Active saved filter**
	 */
	onSaveAs: (name: string, document: DsFilterDocument) => string | Promise<string>;
	/**
	 * Overwrites the **Active saved filter** with the current document
	 */
	onUpdate: (id: string, document: DsFilterDocument) => void | Promise<void>;
	onRename: (id: string, name: string) => void | Promise<void>;
	/**
	 * Deleting the **Active saved filter** also drops the active selection, once this settles
	 */
	onDelete: (id: string) => void | Promise<void>;
}

/**
 * What every part forwards to the element it renders
 */
export interface DsFiltersBarPartSlotProps<TElement extends HTMLElement> {
	ref?: Ref<TElement>;
	className?: string;
	style?: CSSProperties;
}

export type DsFiltersBarDisclosureSlotProps = DsFiltersBarPartSlotProps<HTMLButtonElement>;

export type DsFiltersBarSummarySlotProps = DsFiltersBarPartSlotProps<HTMLDivElement>;

export type DsFiltersBarToolbarSlotProps = DsFiltersBarPartSlotProps<HTMLDivElement>;

export type DsFiltersBarSavedFiltersSlotProps = DsFiltersBarPartSlotProps<HTMLDivElement>;

export interface DsFiltersBarSaveFilterSlotProps extends DsFiltersBarPartSlotProps<HTMLButtonElement> {
	/**
	 * Defaults to disabled while the filter document is empty
	 */
	disabled?: boolean;
}

export const filtersBarSearchApplyModes = ['submit', 'change'] as const;
export type DsFiltersBarSearchApplyMode = (typeof filtersBarSearchApplyModes)[number];

/**
 * `ref` reaches the input; `className` and `style` its field wrapper.
 */
export interface DsFiltersBarSearchSlotProps extends DsFiltersBarPartSlotProps<HTMLInputElement> {
	/**
	 * Typed text. It is written to the document's search condition as `applyMode` says. Pair with
	 * `onValueChange`, which also reports the applied text after Clear all or a loaded saved filter.
	 * While uncontrolled, the field shows the applied text again whenever the search condition
	 * changes.
	 */
	value?: string;
	/**
	 * @default the text of the document's search condition
	 */
	defaultValue?: string;
	/**
	 * @default false
	 */
	disabled?: boolean;
	/**
	 * When the typed text applies: `submit` on Enter or the Apply button; `change` once the user
	 * stops typing for `applyDelay`, with no Apply button. Enter applies at once in both modes.
	 * @default 'submit'
	 */
	applyMode?: DsFiltersBarSearchApplyMode;
	/**
	 * Milliseconds without typing before the text applies, with `applyMode: 'change'`
	 * @default 300
	 */
	applyDelay?: number;
	/**
	 * Where the text can be searched, in display order. With scopes the field shows the checked ones
	 * and a popover to change them; at least one stays checked. Omit for a plain search.
	 * @default []
	 */
	scopes?: ReadonlyArray<DsFilterOption>;
	/**
	 * Values of the scopes checked at first and after Clear all
	 * @default the first of `scopes`
	 */
	defaultScopes?: ReadonlyArray<string>;
	onValueChange?: (value: string) => void;
	/**
	 * Reports the checked scopes when the user changes them, and when Clear all or a loaded saved
	 * filter changes them. A `value` set by the host does not report.
	 */
	onScopesChange?: (scopes: ReadonlyArray<string>) => void;
}

export type DsFiltersBarViewSwitchSlotProps = DsFiltersBarPartSlotProps<HTMLDivElement>;

export interface DsFiltersBarConditionsSlotProps extends DsFiltersBarPartSlotProps<HTMLDivElement> {
	/**
	 * Forwarded to the filters dialog. Set its width with `style.inlineSize`, for example for a group
	 * whose `renderParts` needs more room.
	 */
	dialog?: Pick<DsFiltersBarPartSlotProps<HTMLDivElement>, 'className' | 'style'>;
}

export interface DsFiltersBarBuilderSlotProps extends DsFiltersBarPartSlotProps<HTMLDivElement> {
	/**
	 * Field ids the query builder offers first, in this order. Every field stays searchable.
	 * @default all fields, in `fields` order
	 */
	suggestedFields?: ReadonlyArray<string>;
}

export type DsFiltersBarClearAllSlotProps = DsFiltersBarPartSlotProps<HTMLButtonElement>;

export type DsFiltersBarPinnedSlotProps = DsFiltersBarPartSlotProps<HTMLDivElement>;

export interface DsFiltersBarSlotProps {
	disclosure?: DsFiltersBarDisclosureSlotProps;
	summary?: DsFiltersBarSummarySlotProps;
	toolbar?: DsFiltersBarToolbarSlotProps;
	savedFilters?: DsFiltersBarSavedFiltersSlotProps;
	saveFilter?: DsFiltersBarSaveFilterSlotProps;
	search?: DsFiltersBarSearchSlotProps;
	viewSwitch?: DsFiltersBarViewSwitchSlotProps;
	conditions?: DsFiltersBarConditionsSlotProps;
	builder?: DsFiltersBarBuilderSlotProps;
	clearAll?: DsFiltersBarClearAllSlotProps;
	pinned?: DsFiltersBarPinnedSlotProps;
}

export interface DsFiltersBarProps {
	/**
	 * What can be filtered. Omit for a search-only bar.
	 * @default []
	 */
	fields?: ReadonlyArray<DsFilterField>;
	/**
	 * The **Filter document**. Conditions may leave out `id`; each gets one from its position. Every
	 * change, from any view, reports the whole document once, with every id. Pair with
	 * `onValueChange`.
	 */
	value?: DsFilterDocumentInput;
	/**
	 * @default the document of `savedFilters.defaultActiveId`, else `emptyFilterDocument`
	 */
	defaultValue?: DsFilterDocumentInput;
	/**
	 * Field options shown in the pinned row, which is built from these and `fields`: one group per
	 * field in `fields` order, one toggle per pin in this order. Pair with `onPinsChange`.
	 */
	pins?: ReadonlyArray<DsFilterPin>;
	/**
	 * @default []
	 */
	defaultPins?: ReadonlyArray<DsFilterPin>;
	/**
	 * Pins switched on in the pinned row. Toggles only count for pins the bar shows: a toggle whose
	 * pin is gone, or whose field is missing from `fields`, no longer counts. Unpinning a switched-on
	 * option from the bar also reports it switched off. Pair with `onActiveTogglesChange`.
	 */
	activeToggles?: ReadonlyArray<DsFilterPin>;
	/**
	 * @default []
	 */
	defaultActiveToggles?: ReadonlyArray<DsFilterPin>;
	/**
	 * Whether the full toolbar is shown. Collapsed shows the one-line summary. Pair with
	 * `onExpandedChange`.
	 */
	expanded?: boolean;
	/**
	 * @default false
	 */
	defaultExpanded?: boolean;
	/**
	 * Shown view. A view missing from `views` falls back to the first of `views`. Pair with
	 * `onViewChange`.
	 */
	view?: DsFiltersBarView;
	/**
	 * @default 'filters'
	 */
	defaultView?: DsFiltersBarView;
	/**
	 * Views the view switch offers. With one view the switch is hidden.
	 * @default ['filters', 'builder']
	 */
	views?: ReadonlyArray<DsFiltersBarView>;
	/**
	 * Shows the saved-filters picker and the save button
	 */
	savedFilters?: DsFiltersBarSavedFiltersConfig;
	/**
	 * Number of results the document and switched-on pins produce, shown in the summary. Omit to hide
	 * it.
	 */
	resultCount?: number;
	/**
	 * Count shown on a pin's toggle, which is disabled at 0 unless switched on. Omit to show no counts.
	 */
	getPinCount?: (pin: DsFilterPin) => number;
	/**
	 * Applies rules across fields while the filters dialog or the query builder is open: for example,
	 * checking an option of one field sets another field. Runs when they open, after each change in
	 * them and on their Save, so it must be pure and keep a draft it already normalized as it is. The
	 * query builder shows only the condition it builds, but its Save keeps what this changed in the
	 * others. It does not run for edits outside them, such as removing a chip, switching a chip's
	 * operator, applying a saved filter or clearing; to keep the rule there too, apply it to a
	 * controlled `value` in `onValueChange`.
	 *
	 * `draft` is the document Save would produce now. Return `draft` itself to keep it. A condition
	 * you add may leave out `id`.
	 */
	normalizeDraft?: (draft: DsFilterDocument) => DsFilterDocumentInput;
	locale?: DsFiltersBarLocale;
	/**
	 * Props forwarded to one part
	 */
	slotProps?: DsFiltersBarSlotProps;
	ref?: Ref<HTMLDivElement>;
	className?: string;
	style?: CSSProperties;
	onValueChange?: (value: DsFilterDocument) => void;
	onPinsChange?: (pins: ReadonlyArray<DsFilterPin>) => void;
	onActiveTogglesChange?: (activeToggles: ReadonlyArray<DsFilterPin>) => void;
	onExpandedChange?: (expanded: boolean) => void;
	onViewChange?: (view: DsFiltersBarView) => void;
}
