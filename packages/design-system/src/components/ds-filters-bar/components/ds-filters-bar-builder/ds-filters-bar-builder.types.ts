/**
 * Strings of the query builder dialog that the builder view opens. The add button and the chips
 * take theirs from the shared chip strings.
 */
export interface DsFiltersBarBuilderLocale {
	/**
	 * Query builder dialog title
	 */
	title?: string;
	/**
	 * Accessible name of the close button
	 */
	close?: string;
	/**
	 * Accessible name of the control that clears the selection in progress
	 */
	clear?: string;
	/**
	 * Accessible name of the path segment that goes back to the field step. Receives the field label.
	 */
	changeField?: (fieldLabel: string) => string;
	/**
	 * Accessible name of the path segment that goes back to the subfield step. Receives the subfield
	 * label.
	 */
	changeSubfield?: (subfieldLabel: string) => string;
	/**
	 * Accessible name of the path segment that goes back to the operator step. Receives the operator
	 * label.
	 */
	changeOperator?: (operatorLabel: string) => string;
	searchField?: string;
	selectField?: string;
	searchSubfield?: string;
	selectSubfield?: string;
	searchOperator?: string;
	selectOperator?: string;
	/**
	 * Accessible name of the operator select of a group part that offers several operators.
	 * Receives the part label.
	 */
	partOperator?: (partLabel: string) => string;
	/**
	 * Placeholder while searching the options of an enum field or the nodes of a tree field
	 */
	searchValue?: string;
	/**
	 * Caption above value options: enum options, or date presets
	 */
	selectValue?: string;
	valuePlaceholder?: string;
	save?: string;
	/**
	 * Footer button on the step that edits the parts of a group field, in place of `save`
	 */
	confirm?: string;
	/**
	 * Value of an empty part box
	 */
	emptyPart?: string;
	/**
	 * Menu that lists the optional parts to add, when more than two are missing
	 */
	addPart?: string;
	/**
	 * Accessible name of the tag that adds an optional part. Receives the part label.
	 */
	addNamedPart?: (partLabel: string) => string;
	/**
	 * Accessible name of the button that removes an optional part. Receives the part label.
	 */
	removePart?: (partLabel: string) => string;
	/**
	 * Helper text of a part whose parent part is empty. Receives the parent's label.
	 */
	selectParentFirst?: (parentLabel: string) => string;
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
}

export const defaultDsFiltersBarBuilderLocale: Required<DsFiltersBarBuilderLocale> = Object.freeze({
	title: 'Query builder',
	close: 'Close',
	clear: 'Clear selection',
	changeField: (fieldLabel) => `Change field: ${fieldLabel}`,
	changeSubfield: (subfieldLabel) => `Change subfield: ${subfieldLabel}`,
	changeOperator: (operatorLabel) => `Change operator: ${operatorLabel}`,
	searchField: 'Search field',
	selectField: 'Select a field',
	searchSubfield: 'Search subfield',
	selectSubfield: 'Select a subfield',
	searchOperator: 'Search operator',
	selectOperator: 'Select an operator',
	partOperator: (partLabel) => `${partLabel} operator`,
	searchValue: 'Search value',
	selectValue: 'Select a value',
	valuePlaceholder: 'Value',
	save: 'Save query',
	confirm: 'Confirm',
	emptyPart: 'Select…',
	addPart: 'Add part',
	addNamedPart: (partLabel) => `Add ${partLabel}`,
	removePart: (partLabel) => `Remove ${partLabel}`,
	selectParentFirst: (parentLabel) => `Select ${parentLabel} first`,
	loading: 'Loading…',
	noOptions: 'No results',
	noMatches: 'No matches',
	loadError: 'Could not load the options',
	retry: 'Try again',
});
