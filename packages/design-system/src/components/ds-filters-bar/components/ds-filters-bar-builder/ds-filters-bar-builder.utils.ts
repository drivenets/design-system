import type { ReactNode } from 'react';
import {
	emptyFilterDocument,
	type DsFilterCondition,
	type DsFilterConditionOption,
	type DsFilterDocument,
	type DsFilterResolvedField,
	type DsFilterFieldCondition,
	type DsFilterOperatorValue,
	type DsFilterOption,
	type DsFilterResolvedScalarField,
	type DsFilterTreeNode,
	type DsFilterValue,
} from '../../ds-filters-bar.types';
import { isRange, preferredOptions } from '../../ds-filters-bar.utils';
import { filterTreeNames, filterTreeSnapshot, normalizeFilterTreeValue } from '../../tree-field';
import type { OptionLoaderFn } from '../../use-option-loader';
import type { DsFiltersBarBuilderLocale } from './ds-filters-bar-builder.types';

const COMPLETE_NUMBER = /^-?\d+(\.\d+)?$/;

export interface BuilderDraft {
	fieldId: string | null;
	subfieldId: string | null;
	operator: DsFilterOperatorValue | null;
	/**
	 * Free-text, number, or date entry, including a chosen date preset's value
	 */
	valueText: string;
	/**
	 * Selected enum option. Absent for every other field type.
	 */
	optionValue: string | null;
	/**
	 * The selected enum option as it was listed, kept for its label and `data` once the list
	 * changes
	 */
	selectedOption: DsFilterOption | null;
	/**
	 * Checked tree nodes, normalized. Empty for every other field type.
	 */
	treeValues: ReadonlyArray<string>;
	/**
	 * The checked tree nodes as they were listed, with their parents, kept for their labels and
	 * `data` once the tree changes
	 */
	treeOptions: ReadonlyArray<DsFilterConditionOption>;
	/**
	 * Text filtering the current list of choices or tree. Unused while the input is the value itself.
	 */
	query: string;
}

export interface BuilderChoice {
	kind: 'field' | 'subfield' | 'operator' | 'option';
	id: string;
	label: string;
	/**
	 * What the choice shows instead of `label`, from the field's `renderOption`
	 */
	content?: ReactNode;
	disabled?: boolean;
}

export interface BuilderPathSegment {
	key: string;
	text: string;
	emphasized: boolean;
}

export type BuilderInputMode = 'search' | 'value';

export interface BuilderStepView {
	inputMode: BuilderInputMode;
	/**
	 * The value step of a tree field, which shows the tree instead of choices
	 */
	showsTree: boolean;
	placeholder: string;
	caption: string | null;
	inputValue: string;
	choices: ReadonlyArray<BuilderChoice>;
	selectedChoiceId: string | null;
	path: ReadonlyArray<BuilderPathSegment>;
}

type Locale = Required<DsFiltersBarBuilderLocale>;

interface ResolvedField {
	field: DsFilterResolvedField;
	scalar: DsFilterResolvedScalarField | null;
}

export const emptyBuilderDraft = (): BuilderDraft => ({
	fieldId: null,
	subfieldId: null,
	operator: null,
	valueText: '',
	optionValue: null,
	selectedOption: null,
	treeValues: [],
	treeOptions: [],
	query: '',
});

const defaultOperator = (field: DsFilterResolvedScalarField): DsFilterOperatorValue | null =>
	field.operators[0]?.value ?? null;

const matchesQuery = (label: string, query: string): boolean => {
	const needle = query.trim().toLowerCase();

	if (!needle) {
		return true;
	}

	return label.toLowerCase().includes(needle);
};

const offeredFields = (
	fields: ReadonlyArray<DsFilterResolvedField>,
	suggestedFields: ReadonlyArray<string> | undefined,
): ReadonlyArray<DsFilterResolvedField> => {
	if (!suggestedFields) {
		return fields;
	}

	const seen = new Set<string>();

	return suggestedFields.flatMap((id) => {
		if (seen.has(id)) {
			return [];
		}

		seen.add(id);

		const field = fields.find((item) => item.id === id);

		return field ? [field] : [];
	});
};

/**
 * The scalar field the draft has reached, or `null` before one is chosen
 */
export const builderScalar = (
	fields: ReadonlyArray<DsFilterResolvedField>,
	draft: BuilderDraft,
): DsFilterResolvedScalarField | null => resolveField(fields, draft)?.scalar ?? null;

/**
 * What the value step loads. A tree loads whole and is searched on the client, so it ignores the
 * search.
 */
export const builderOptionLoader = (
	scalar: DsFilterResolvedScalarField | null,
): OptionLoaderFn<DsFilterTreeNode> | undefined => {
	switch (scalar?.type) {
		case 'enum':
			return scalar.loadOptions;
		case 'tree': {
			const { loadOptions } = scalar;

			return loadOptions && ((_search, draft, signal) => loadOptions(draft, signal));
		}
		default:
			return undefined;
	}
};

/**
 * `fields` with the draft's enum field listing `loaded` instead of its own options, and the
 * selected option kept first when `loaded` leaves it out; or the draft's tree field with `loaded`
 * as its nodes
 */
export const withLoadedOptions = (
	fields: ReadonlyArray<DsFilterResolvedField>,
	draft: BuilderDraft,
	loaded: ReadonlyArray<DsFilterTreeNode>,
): ReadonlyArray<DsFilterResolvedField> => {
	const { selectedOption } = draft;
	const kept =
		selectedOption && !loaded.some((option) => option.value === selectedOption.value) ? [selectedOption] : [];
	const options = [...kept, ...loaded];
	const replace = (scalar: DsFilterResolvedScalarField): DsFilterResolvedScalarField => {
		if (scalar.type === 'enum' && scalar.loadOptions) {
			return { ...scalar, options };
		}

		return scalar.type === 'tree' && scalar.loadOptions ? { ...scalar, nodes: loaded } : scalar;
	};

	return fields.map((field) => {
		if (field.id !== draft.fieldId) {
			return field;
		}

		if (field.type !== 'compound') {
			return replace(field);
		}

		return {
			...field,
			subfields: field.subfields.map((subfield) =>
				subfield.id === draft.subfieldId ? replace(subfield) : subfield,
			),
		};
	});
};

const resolveField = (
	fields: ReadonlyArray<DsFilterResolvedField>,
	draft: BuilderDraft,
): ResolvedField | null => {
	const field = fields.find((item) => item.id === draft.fieldId);

	if (!field) {
		return null;
	}

	if (field.type !== 'compound') {
		return { field, scalar: field };
	}

	const scalar = field.subfields.find((item) => item.id === draft.subfieldId) ?? null;

	return { field, scalar };
};

const stepOf = (
	resolved: ResolvedField | null,
	draft: BuilderDraft,
): 'field' | 'subfield' | 'operator' | 'value' => {
	if (!resolved) {
		return 'field';
	}

	if (!resolved.scalar) {
		return 'subfield';
	}

	if (resolved.scalar.type !== 'enum' && !draft.operator) {
		return 'operator';
	}

	return 'value';
};

/**
 * Enum and tree fields search their values; the others type the value itself
 */
const searchesValues = (scalar: DsFilterResolvedScalarField | null | undefined): boolean =>
	scalar?.type === 'enum' || scalar?.type === 'tree';

const isValueInput = (fields: ReadonlyArray<DsFilterResolvedField>, draft: BuilderDraft): boolean => {
	const resolved = resolveField(fields, draft);

	return stepOf(resolved, draft) === 'value' && !searchesValues(resolved?.scalar);
};

const fieldChoices = (
	fields: ReadonlyArray<DsFilterResolvedField>,
	draft: BuilderDraft,
	suggestedFields: ReadonlyArray<string> | undefined,
): ReadonlyArray<BuilderChoice> => {
	const query = draft.query.trim();
	const source = query ? fields : offeredFields(fields, suggestedFields);

	return source
		.filter((field) => matchesQuery(field.label, query))
		.map((field) => ({ kind: 'field', id: field.id, label: field.label }));
};

const subfieldChoices = (resolved: ResolvedField, query: string): ReadonlyArray<BuilderChoice> => {
	if (resolved.field.type !== 'compound') {
		return [];
	}

	return resolved.field.subfields
		.filter((subfield) => matchesQuery(subfield.label, query))
		.map((subfield) => ({ kind: 'subfield', id: subfield.id, label: subfield.label }));
};

const operatorChoices = (scalar: DsFilterResolvedScalarField, query: string): ReadonlyArray<BuilderChoice> =>
	scalar.operators
		.filter((operator) => matchesQuery(operator.label, query))
		.map((operator) => ({ kind: 'operator', id: operator.value, label: operator.label }));

const optionChoices = (
	scalar: DsFilterResolvedScalarField,
	query: string,
	draft: DsFilterDocument,
	held: ReadonlyArray<string>,
): ReadonlyArray<BuilderChoice> => {
	if (scalar.type === 'enum') {
		const { renderOption, isOptionDisabled } = scalar;

		// The loader already searched, possibly by more than the label.
		return scalar.options
			.filter((option) => !!scalar.loadOptions || matchesQuery(option.label, query))
			.map((option) => ({
				kind: 'option',
				id: option.value,
				label: option.label,
				...(renderOption ? { content: renderOption(option) } : {}),
				...(!held.includes(option.value) && isOptionDisabled?.(option, draft) ? { disabled: true } : {}),
			}));
	}

	if (scalar.type === 'date') {
		return scalar.presets.map((preset) => ({
			kind: 'option',
			id: preset.value,
			label: preset.label,
		}));
	}

	return [];
};

const selectedOptionOf = (
	scalar: DsFilterResolvedScalarField,
	draft: BuilderDraft,
): DsFilterOption | null => {
	if (scalar.type !== 'enum' || !draft.optionValue) {
		return null;
	}

	const listed = scalar.options.find((option) => option.value === draft.optionValue);

	if (listed || !scalar.loadOptions) {
		return listed ?? null;
	}

	return draft.selectedOption?.value === draft.optionValue ? draft.selectedOption : null;
};

const valueLabel = (scalar: DsFilterResolvedScalarField | null, draft: BuilderDraft): string | null => {
	if (!scalar) {
		return null;
	}

	if (scalar.type === 'enum') {
		return selectedOptionOf(scalar, draft)?.label ?? (scalar.loadOptions ? draft.optionValue : null);
	}

	if (scalar.type === 'tree') {
		return filterTreeNames(scalar.nodes, draft.treeValues, draft.treeOptions).join(', ') || null;
	}

	const text = draft.valueText.trim();

	if (!text) {
		return null;
	}

	if (scalar.type === 'date') {
		return scalar.presets.find((preset) => preset.value === text)?.label ?? text;
	}

	return text;
};

const pathOf = (resolved: ResolvedField | null, draft: BuilderDraft): ReadonlyArray<BuilderPathSegment> => {
	if (!resolved) {
		return [];
	}

	const segments: BuilderPathSegment[] = [{ key: 'field', text: resolved.field.label, emphasized: false }];

	if (resolved.scalar && resolved.field.type === 'compound') {
		segments.push({ key: 'subfield', text: resolved.scalar.label, emphasized: false });
	}

	if (resolved.scalar && resolved.scalar.type !== 'enum' && draft.operator) {
		const operator = resolved.scalar.operators.find((item) => item.value === draft.operator);

		segments.push({ key: 'operator', text: operator?.label ?? draft.operator, emphasized: false });
	}

	const value = valueLabel(resolved.scalar, draft);

	if (value) {
		segments.push({ key: 'value', text: value, emphasized: true });
	}

	return segments;
};

const selectedChoiceId = (scalar: DsFilterResolvedScalarField | null, draft: BuilderDraft): string | null => {
	if (!scalar) {
		return null;
	}

	if (scalar.type === 'enum') {
		return draft.optionValue;
	}

	if (scalar.type === 'date') {
		return scalar.presets.some((preset) => preset.value === draft.valueText) ? draft.valueText : null;
	}

	return null;
};

/**
 * What the dialog shows for the current draft: the input, the caption, and the choices.
 * `optionsDraft` is the document enum options are disabled against.
 */
export const describeBuilderStep = (
	fields: ReadonlyArray<DsFilterResolvedField>,
	draft: BuilderDraft,
	suggestedFields: ReadonlyArray<string> | undefined,
	locale: Locale,
	optionsDraft: DsFilterDocument = emptyFilterDocument,
	heldValues: ReadonlyArray<string> = [],
): BuilderStepView => {
	const resolved = resolveField(fields, draft);
	const step = stepOf(resolved, draft);
	const scalar = resolved?.scalar ?? null;

	if (step === 'field') {
		return {
			inputMode: 'search',
			showsTree: false,
			placeholder: locale.searchField,
			caption: locale.selectField,
			inputValue: draft.query,
			choices: fieldChoices(fields, draft, suggestedFields),
			selectedChoiceId: null,
			path: [],
		};
	}

	if (step === 'subfield' && resolved) {
		return {
			inputMode: 'search',
			showsTree: false,
			placeholder: locale.searchSubfield,
			caption: locale.selectSubfield,
			inputValue: draft.query,
			choices: subfieldChoices(resolved, draft.query),
			selectedChoiceId: null,
			path: pathOf(resolved, draft),
		};
	}

	if (step === 'operator' && scalar) {
		return {
			inputMode: 'search',
			showsTree: false,
			placeholder: locale.searchOperator,
			caption: locale.selectOperator,
			inputValue: draft.query,
			choices: operatorChoices(scalar, draft.query),
			selectedChoiceId: null,
			path: pathOf(resolved, draft),
		};
	}

	const choices = scalar
		? optionChoices(
				scalar,
				scalar.type === 'enum' ? draft.query : '',
				optionsDraft,
				draft.optionValue ? [...heldValues, draft.optionValue] : heldValues,
			)
		: [];
	const searchingOptions = searchesValues(scalar);
	const showsTree = scalar?.type === 'tree';
	const presetLabel =
		scalar?.type === 'date'
			? scalar.presets.find((preset) => preset.value === draft.valueText)?.label
			: undefined;

	return {
		inputMode: searchingOptions ? 'search' : 'value',
		showsTree,
		placeholder: searchingOptions ? locale.searchValue : locale.valuePlaceholder,
		caption: !showsTree && (choices.length > 0 || searchingOptions) ? locale.selectValue : null,
		inputValue: searchingOptions ? draft.query : (presetLabel ?? draft.valueText),
		choices,
		selectedChoiceId: selectedChoiceId(scalar, draft),
		path: pathOf(resolved, draft),
	};
};

const clearedValue = {
	valueText: '',
	optionValue: null,
	selectedOption: null,
	treeValues: [],
	treeOptions: [],
	query: '',
} as const;

/**
 * Moves the draft to the choice the user picked, dropping anything that came after it.
 */
export const chooseBuilderOption = (
	fields: ReadonlyArray<DsFilterResolvedField>,
	draft: BuilderDraft,
	choice: BuilderChoice,
): BuilderDraft => {
	if (choice.kind === 'field') {
		const field = fields.find((item) => item.id === choice.id);

		if (!field) {
			return draft;
		}

		return {
			...emptyBuilderDraft(),
			fieldId: field.id,
			operator: field.type === 'enum' ? defaultOperator(field) : null,
		};
	}

	const resolved = resolveField(fields, draft);

	if (!resolved) {
		return draft;
	}

	if (choice.kind === 'subfield' && resolved.field.type === 'compound') {
		const subfield = resolved.field.subfields.find((item) => item.id === choice.id);

		if (!subfield) {
			return draft;
		}

		return {
			...draft,
			...clearedValue,
			subfieldId: subfield.id,
			operator: subfield.type === 'enum' ? defaultOperator(subfield) : null,
		};
	}

	if (choice.kind === 'operator' && resolved.scalar) {
		const operator = resolved.scalar.operators.find((item) => item.value === choice.id);

		if (!operator) {
			return draft;
		}

		return { ...draft, ...clearedValue, operator: operator.value };
	}

	if (choice.kind === 'option' && resolved.scalar?.type === 'enum') {
		const option = resolved.scalar.options.find((item) => item.value === choice.id);

		if (!option) {
			return draft;
		}

		return { ...draft, query: '', optionValue: option.value, selectedOption: option };
	}

	if (choice.kind === 'option' && resolved.scalar?.type === 'date') {
		const preset = resolved.scalar.presets.find((item) => item.value === choice.id);

		if (!preset) {
			return draft;
		}

		return { ...draft, query: '', valueText: preset.value };
	}

	return draft;
};

export const setBuilderInput = (
	fields: ReadonlyArray<DsFilterResolvedField>,
	draft: BuilderDraft,
	text: string,
): BuilderDraft => {
	if (isValueInput(fields, draft)) {
		return { ...draft, valueText: text };
	}

	return { ...draft, query: text };
};

/**
 * The condition this draft would add, without an id. `null` until every required step is filled
 * and a number value is a complete number.
 */
export const toFieldCondition = (
	fields: ReadonlyArray<DsFilterResolvedField>,
	draft: BuilderDraft,
): Omit<DsFilterFieldCondition, 'id'> | null => {
	const resolved = resolveField(fields, draft);

	if (!resolved?.scalar || !draft.operator) {
		return null;
	}

	const { field, scalar } = resolved;

	if (!scalar.operators.some((operator) => operator.value === draft.operator)) {
		return null;
	}

	const subfield = field.type === 'compound' ? scalar.id : undefined;
	const base = {
		kind: 'field' as const,
		field: field.id,
		...(subfield ? { subfield } : {}),
		operator: draft.operator,
	};

	if (scalar.type === 'enum') {
		const option = selectedOptionOf(scalar, draft);

		if (option) {
			return { ...base, value: [option.value], options: [option] };
		}

		return scalar.loadOptions && draft.optionValue ? { ...base, value: [draft.optionValue] } : null;
	}

	if (scalar.type === 'tree') {
		if (!draft.treeValues.length) {
			return null;
		}

		return {
			...base,
			value: draft.treeValues,
			options: filterTreeSnapshot(scalar.nodes, draft.treeValues, draft.treeOptions),
		};
	}

	const text = draft.valueText.trim();

	if (scalar.type === 'number') {
		if (!COMPLETE_NUMBER.test(text)) {
			return null;
		}

		return { ...base, value: Number(text) };
	}

	if (!text) {
		return null;
	}

	return { ...base, value: text };
};

const sameValue = (a: DsFilterValue, b: DsFilterValue): boolean => {
	if (Array.isArray(a) && Array.isArray(b)) {
		return a.length === b.length && a.every((item, index) => item === b[index]);
	}

	return a === b;
};

type ValueDraft = Pick<
	BuilderDraft,
	'valueText' | 'optionValue' | 'selectedOption' | 'treeValues' | 'treeOptions'
>;

const valueDraft = (scalar: DsFilterResolvedScalarField, condition: DsFilterFieldCondition): ValueDraft => {
	const { value } = condition;
	const empty: ValueDraft = {
		valueText: '',
		optionValue: null,
		selectedOption: null,
		treeValues: [],
		treeOptions: [],
	};

	if (typeof value === 'string' || typeof value === 'number') {
		return { ...empty, valueText: searchesValues(scalar) ? '' : String(value) };
	}

	if (!isRange(value) && scalar.type === 'tree') {
		return {
			...empty,
			treeValues: normalizeFilterTreeValue(scalar.nodes, value),
			treeOptions: condition.options ?? [],
		};
	}

	if (isRange(value) || scalar.type !== 'enum') {
		return empty;
	}

	const [optionValue = null] = value;
	const listed = preferredOptions(scalar, condition.options ?? []).find(
		(option) => option.value === optionValue,
	);

	return { ...empty, optionValue, selectedOption: listed ?? null };
};

/**
 * The draft that edits `condition`: its field, subfield and operator, and its value when the
 * builder can hold it. A value it cannot hold (several enum options, a range) is left empty, so the
 * dialog opens at the value step; an operator the field does not offer opens it at the operator step.
 */
export const builderDraftFromCondition = (
	fields: ReadonlyArray<DsFilterResolvedField>,
	condition: DsFilterFieldCondition,
): BuilderDraft => {
	const located = resolveField(fields, {
		...emptyBuilderDraft(),
		fieldId: condition.field,
		subfieldId: condition.subfield ?? null,
	});

	if (!located) {
		return emptyBuilderDraft();
	}

	const base: BuilderDraft = {
		...emptyBuilderDraft(),
		fieldId: located.field.id,
		subfieldId: located.field.type === 'compound' ? (located.scalar?.id ?? null) : null,
	};
	const { scalar } = located;

	if (!scalar?.operators.some((operator) => operator.value === condition.operator)) {
		return base;
	}

	const withOperator: BuilderDraft = { ...base, operator: condition.operator };
	const filled: BuilderDraft = { ...withOperator, ...valueDraft(scalar, condition) };
	const rebuilt = toFieldCondition(fields, filled);

	const expected = scalar.type === 'tree' ? filled.treeValues : condition.value;

	return rebuilt && sameValue(rebuilt.value, expected) ? filled : withOperator;
};

/**
 * The enum values the edited condition `id` holds, while the draft is still on its field. They stay
 * enabled, as checked options do in the filters dialog.
 */
export const heldOptionValues = (
	conditions: ReadonlyArray<DsFilterCondition>,
	id: string,
	draft: BuilderDraft,
): ReadonlyArray<string> => {
	const edited = conditions.find((condition) => condition.id === id);

	if (
		edited?.kind !== 'field' ||
		edited.field !== draft.fieldId ||
		(edited.subfield ?? null) !== draft.subfieldId ||
		typeof edited.value !== 'object' ||
		isRange(edited.value)
	) {
		return [];
	}

	return edited.value;
};

/**
 * The conditions Save would leave: the built condition added, or in place of the one with its
 * `id`, then passed through `normalizeConditions`. With no complete condition yet, the
 * conditions as they are.
 */
export const builderDraftConditions = (
	conditions: ReadonlyArray<DsFilterCondition>,
	built: DsFilterFieldCondition | null,
	normalizeConditions: (draft: ReadonlyArray<DsFilterCondition>) => ReadonlyArray<DsFilterCondition>,
): ReadonlyArray<DsFilterCondition> => {
	if (!built) {
		return normalizeConditions(conditions);
	}

	const exists = conditions.some((condition) => condition.id === built.id);
	const applied = exists
		? conditions.map((condition) => (condition.id === built.id ? built : condition))
		: [...conditions, built];

	return normalizeConditions(applied);
};

/**
 * The builder draft after the host's `normalizeDraft`: the draft that edits the built condition as
 * the host changed it, `draft` at its value step with the value cleared when the host removed it,
 * else `draft` as it is.
 */
export const normalizeBuilderDraft = (
	fields: ReadonlyArray<DsFilterResolvedField>,
	draft: BuilderDraft,
	built: DsFilterFieldCondition | null,
	normalized: ReadonlyArray<DsFilterCondition>,
): BuilderDraft => {
	if (!built) {
		return draft;
	}

	const changed = normalized.find((condition) => condition.id === built.id);

	if (changed?.kind !== 'field') {
		return { ...draft, valueText: '', optionValue: null, treeValues: [], treeOptions: [], query: '' };
	}

	if (
		changed.field === built.field &&
		changed.subfield === built.subfield &&
		changed.operator === built.operator &&
		sameValue(changed.value, built.value)
	) {
		return draft;
	}

	return builderDraftFromCondition(fields, changed);
};
