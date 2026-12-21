import type { CSSProperties } from 'react';
import type {
	DsFilterComparisonOperator,
	DsFilterConditionOption,
	DsFilterDocument,
	DsFilterEnumOperator,
	DsFilterGroupField,
	DsFilterGroupValue,
	DsFilterOption,
	DsFilterResolvedOperator,
	DsFilterRange,
	DsFilterScalarField,
	DsFilterTextOperator,
	DsFilterTreeOperator,
} from '../../ds-filters-bar.types';

/**
 * One tab of the dialog: a top-level field, one subfield of a compound field, or a group field
 */
interface DsFiltersBarFiltersDialogTabBase {
	/**
	 * `field`, or `field.subfield` for a compound field's subfield, as in the query language
	 */
	id: string;
	/**
	 * `DsFilterField.id`
	 */
	field: string;
	/**
	 * Subfield id, for a compound field's subfield only
	 */
	subfield?: string;
	/**
	 * Field label, or `Field › Subfield`
	 */
	label: string;
}

export interface DsFiltersBarFiltersDialogScalarTab extends DsFiltersBarFiltersDialogTabBase {
	schema: DsFilterScalarField;
}

export interface DsFiltersBarFiltersDialogGroupTab extends DsFiltersBarFiltersDialogTabBase {
	schema: DsFilterGroupField;
}

export type DsFiltersBarFiltersDialogTab =
	| DsFiltersBarFiltersDialogScalarTab
	| DsFiltersBarFiltersDialogGroupTab;

/**
 * `between` is picked from the operator select of number and date tabs and never stored on a
 * condition: it saves as `=` with a range
 */
export type DsFiltersBarFiltersDialogComparison = DsFilterComparisonOperator | 'between';

interface DsFiltersBarFiltersDialogEntryBase {
	/**
	 * `DsFilterField.id`
	 */
	field: string;
	/**
	 * Subfield id, for a compound field's subfield only
	 */
	subfield?: string;
}

export interface DsFiltersBarFiltersDialogEnumEntry extends DsFiltersBarFiltersDialogEntryBase {
	type: 'enum';
	operator: DsFilterEnumOperator;
	/**
	 * Checked option values
	 */
	selected: ReadonlyArray<string>;
	/**
	 * Checked options as the dialog listed them, so Save keeps their labels and `data` when the
	 * field's options do not have them
	 */
	selectedOptions?: ReadonlyArray<DsFilterOption>;
	/**
	 * Pinned option values. Always empty for a compound field's subfield, which cannot be pinned.
	 */
	pinned: ReadonlyArray<string>;
}

export interface DsFiltersBarFiltersDialogTreeEntry extends DsFiltersBarFiltersDialogEntryBase {
	type: 'tree';
	operator: DsFilterTreeOperator;
	/**
	 * Checked node values, normalized: a fully checked branch with all its descendants
	 */
	selected: ReadonlyArray<string>;
	/**
	 * Checked nodes as the dialog listed them, with their parents, so Save keeps their labels and
	 * `data` when the field's nodes do not have them
	 */
	selectedOptions?: ReadonlyArray<DsFilterConditionOption>;
}

export interface DsFiltersBarFiltersDialogGroupEntry extends DsFiltersBarFiltersDialogEntryBase {
	type: 'group';
	/**
	 * One entry per filled part, by part id
	 */
	value: DsFilterGroupValue;
	/**
	 * Selected options of the parts as the dialog listed them, tagged with their part, so Save keeps
	 * their labels and `data` when the parts' options do not have them
	 */
	selectedOptions?: ReadonlyArray<DsFilterConditionOption>;
}

export interface DsFiltersBarFiltersDialogTextEntry extends DsFiltersBarFiltersDialogEntryBase {
	type: 'text';
	operator: DsFilterTextOperator;
	text: string;
}

export interface DsFiltersBarFiltersDialogNumberEntry extends DsFiltersBarFiltersDialogEntryBase {
	type: 'number';
	operator: DsFiltersBarFiltersDialogComparison;
	/**
	 * Used by every operator except `between`
	 */
	value: number | null;
	/**
	 * Used by `between`
	 */
	range: DsFilterRange<number>;
}

export interface DsFiltersBarFiltersDialogDateEntry extends DsFiltersBarFiltersDialogEntryBase {
	type: 'date';
	operator: DsFiltersBarFiltersDialogComparison;
	/**
	 * Chosen preset value. Choosing a date clears it, and choosing it clears the dates.
	 */
	preset: string | null;
	/**
	 * ISO 8601 date, used by every operator except `between`
	 */
	date: string | null;
	/**
	 * ISO 8601 dates, used by `between`
	 */
	range: DsFilterRange<string>;
}

/**
 * Dialog state for one tab. A missing entry means the tab's first operator and nothing set.
 */
export type DsFiltersBarFiltersDialogEntry =
	| DsFiltersBarFiltersDialogEnumEntry
	| DsFiltersBarFiltersDialogTreeEntry
	| DsFiltersBarFiltersDialogGroupEntry
	| DsFiltersBarFiltersDialogTextEntry
	| DsFiltersBarFiltersDialogNumberEntry
	| DsFiltersBarFiltersDialogDateEntry;

export type DsFiltersBarFiltersDialogValue = ReadonlyArray<DsFiltersBarFiltersDialogEntry>;

export interface DsFiltersBarFiltersDialogLocale {
	title?: string;
	save?: string;
	close?: string;
	/**
	 * Accessible name of the operator select
	 */
	operator?: string;
	/**
	 * Operator option text, as in `Status = (equals)`, or `Name contains` when the operator has no
	 * symbol. Receives the tab label and the operator.
	 */
	operatorOption?: (fieldLabel: string, operator: DsFilterResolvedOperator) => string;
	/**
	 * Accessible name of the operator select of a group part that offers several operators.
	 * Receives the part label.
	 */
	partOperator?: (partLabel: string) => string;
	/**
	 * Text of the `between` operator option on number and date tabs. Receives the tab label.
	 */
	betweenOption?: (fieldLabel: string) => string;
	/**
	 * Accessible name of the option search. Receives the tab label.
	 */
	search?: (fieldLabel: string) => string;
	/**
	 * Option search placeholder. Receives the tab label.
	 */
	searchPlaceholder?: (fieldLabel: string) => string;
	/**
	 * Accessible name of the value input on text, number and date tabs. Receives the tab label.
	 */
	value?: (fieldLabel: string) => string;
	/**
	 * Accessible names of the two `between` inputs. Receive the tab label.
	 */
	rangeFrom?: (fieldLabel: string) => string;
	rangeTo?: (fieldLabel: string) => string;
	/**
	 * Accessible name of a date tab's preset list. Receives the tab label.
	 */
	presets?: (fieldLabel: string) => string;
	/**
	 * Screen reader text for a tab's checked count, shown visually as `• N`. A tree tab counts its
	 * topmost fully checked nodes.
	 */
	selectedCount?: (count: number) => string;
	/**
	 * Accessible name of the pin icon on a tab that has pinned options
	 */
	pinned?: string;
	/**
	 * Shown while a field's `loadOptions` runs
	 */
	loading?: string;
	/**
	 * Shown when a field's `loadOptions` finds no options
	 */
	noOptions?: string;
	/**
	 * Shown when the search of a tree field matches no node
	 */
	noMatches?: string;
	/**
	 * Shown when a field's `loadOptions` fails
	 */
	loadError?: string;
	/**
	 * Button that runs a failed `loadOptions` again
	 */
	retry?: string;
	/**
	 * Shown after the label of a group's optional part
	 */
	optional?: string;
	/**
	 * Helper text of a group part whose parent part is empty. Receives the parent's label.
	 */
	selectParentFirst?: (parentLabel: string) => string;
	/**
	 * Shown next to the disabled Save while a group has an empty required part. Receives the tab's
	 * label and the labels of its empty required parts.
	 */
	fillRequiredParts?: (tabLabel: string, partLabels: ReadonlyArray<string>) => string;
}

export const defaultDsFiltersBarFiltersDialogLocale: Required<DsFiltersBarFiltersDialogLocale> =
	Object.freeze({
		title: 'Filters',
		save: 'Save filters',
		close: 'Close',
		operator: 'Operator',
		partOperator: (partLabel: string) => `${partLabel} operator`,
		operatorOption: (fieldLabel: string, operator: DsFilterResolvedOperator) =>
			operator.symbol === operator.label
				? `${fieldLabel} ${operator.label}`
				: `${fieldLabel} ${operator.symbol} (${operator.label})`,
		betweenOption: (fieldLabel: string) => `${fieldLabel} (between)`,
		search: (fieldLabel: string) => `Search ${fieldLabel}`,
		searchPlaceholder: (fieldLabel: string) => `Search ${fieldLabel}`,
		value: (fieldLabel: string) => `${fieldLabel} value`,
		rangeFrom: (fieldLabel: string) => `${fieldLabel} from`,
		rangeTo: (fieldLabel: string) => `${fieldLabel} to`,
		presets: (fieldLabel: string) => `${fieldLabel} presets`,
		selectedCount: (count: number) => `${String(count)} selected`,
		pinned: 'Pinned',
		loading: 'Loading…',
		noOptions: 'No results',
		noMatches: 'No matches',
		loadError: 'Could not load the options',
		retry: 'Try again',
		optional: '(optional)',
		selectParentFirst: (parentLabel: string) => `Select ${parentLabel} first`,
		fillRequiredParts: (tabLabel: string, partLabels: ReadonlyArray<string>) =>
			`Fill in ${partLabels.join(', ')} in ${tabLabel} to save.`,
	});

/**
 * Pure and fully controlled: no bar context and no internal draft. Pass the current `value` back
 * on every `onChange`.
 */
export interface DsFiltersBarFiltersDialogProps {
	open: boolean;
	/**
	 * One tab each, in this order
	 */
	tabs: ReadonlyArray<DsFiltersBarFiltersDialogTab>;
	/**
	 * May be sparse, in any order
	 */
	value: DsFiltersBarFiltersDialogValue;
	/**
	 * The document Save would produce from `value`, passed to a field's `loadOptions`
	 * @default emptyFilterDocument
	 */
	draft?: DsFilterDocument;
	/**
	 * `DsFiltersBarFiltersDialogTab.id` selected each time the dialog opens. Falls back to the first
	 * tab.
	 */
	initialTab?: string;
	/**
	 * Disables an option of an enum tab
	 */
	isOptionDisabled?: (tab: DsFiltersBarFiltersDialogTab, option: DsFilterOption) => boolean;
	/**
	 * Disables a tab while it returns a reason, shown in a tooltip on the tab
	 */
	getTabDisabledReason?: (tab: DsFiltersBarFiltersDialogTab) => string | undefined;
	locale?: DsFiltersBarFiltersDialogLocale;
	className?: string;
	style?: CSSProperties;
	onOpenChange: (open: boolean) => void;
	/**
	 * Fires on every change in a tab
	 */
	onChange: (changed: DsFiltersBarFiltersDialogEntry, value: DsFiltersBarFiltersDialogValue) => void;
	onSave: (value: DsFiltersBarFiltersDialogValue) => void;
}
