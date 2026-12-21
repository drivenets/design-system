import type { ReactNode } from 'react';
import {
	emptyFilterDocument,
	type DsFilterCondition,
	type DsFilterConditionOption,
	type DsFilterDocument,
	type DsFilterResolvedField,
	type DsFilterFieldCondition,
	type DsFilterGroupPartValue,
	type DsFilterGroupPartOperator,
	type DsFilterGroupValue,
	type DsFilterOperatorValue,
	type DsFilterOption,
	type DsFilterResolvedGroupField,
	type DsFilterResolvedGroupPart,
	type DsFilterResolvedScalarField,
	type DsFilterTreeNode,
	type DsFilterValue,
} from '../../ds-filters-bar.types';
import { preferredOptions } from '../../ds-filters-bar.utils';
import {
	cleanGroupValue,
	defaultGroupValue,
	describeGroupParts,
	groupDependents,
	groupPartOperator,
	groupSnapshot,
	isGroupPartBlocked,
	isGroupPartFilled,
	isGroupSet,
	isGroupValue,
	isSameGroupValue,
	setGroupPart,
	setGroupPartOperator,
	removeGroupPart,
} from '../../group-field';
import { filterTreeNames, filterTreeSnapshot, normalizeFilterTreeValue } from '../../tree-field';
import { type OptionLoaderFn, treeOptionsLoader } from '../../use-option-loader';
import type { DsFiltersBarBuilderLocale } from './ds-filters-bar-builder.types';

const COMPLETE_NUMBER = /^-?\d+(\.\d+)?$/;

export type BuilderPathStep = 'field' | 'subfield' | 'operator' | 'value';

/**
 * A step the user can go back to from the selection path
 */
export type BuilderRevisitStep = Exclude<BuilderPathStep, 'value'>;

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
	/**
	 * The parts of a group field. Empty for every other field type.
	 */
	groupValue: DsFilterGroupValue;
	/**
	 * The selected options of the group's parts as they were listed, kept for their labels and
	 * `data` once the lists change
	 */
	groupOptions: ReadonlyArray<DsFilterConditionOption>;
	/**
	 * Optional parts the user added, which keep their box while empty
	 */
	shownParts: ReadonlyArray<string>;
	/**
	 * The part whose control shows below the part boxes
	 */
	activePart: string | null;
	/**
	 * The step the user went back to from the selection path. The later steps stay filled until a
	 * different choice is made there.
	 */
	revisit: BuilderRevisitStep | null;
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
	key: BuilderPathStep;
	text: string;
	emphasized: boolean;
}

export type BuilderInputMode = 'search' | 'value';

export interface BuilderStepView {
	inputMode: BuilderInputMode;
	/**
	 * The group step, which shows part boxes instead of choices
	 */
	showsGroup: boolean;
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
	/**
	 * `null` for a group, and for a compound field until its subfield is chosen
	 */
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
	groupValue: {},
	groupOptions: [],
	shownParts: [],
	activePart: null,
	revisit: null,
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
		case 'tree':
			return treeOptionsLoader(scalar.loadOptions);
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

		if (field.type === 'group') {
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

	if (field.type === 'group') {
		return { field, scalar: null };
	}

	if (field.type !== 'compound') {
		return { field, scalar: field };
	}

	const scalar = field.subfields.find((item) => item.id === draft.subfieldId) ?? null;

	return { field, scalar };
};

const revisitedStep = (
	resolved: ResolvedField,
	revisit: BuilderRevisitStep | null,
): BuilderRevisitStep | null => {
	switch (revisit) {
		case 'field':
			return 'field';
		case 'subfield':
			return resolved.field.type === 'compound' ? 'subfield' : null;
		case 'operator':
			return resolved.scalar && resolved.scalar.type !== 'enum' ? 'operator' : null;
		default:
			return null;
	}
};

const stepOf = (
	resolved: ResolvedField | null,
	draft: BuilderDraft,
): 'field' | 'subfield' | 'group' | 'operator' | 'value' => {
	if (!resolved) {
		return 'field';
	}

	const revisited = revisitedStep(resolved, draft.revisit);

	if (revisited) {
		return revisited;
	}

	if (resolved.field.type === 'group') {
		return 'group';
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
			showsGroup: false,
			showsTree: false,
			placeholder: locale.searchField,
			caption: locale.selectField,
			inputValue: draft.query,
			choices: fieldChoices(fields, draft, suggestedFields),
			selectedChoiceId: resolved ? resolved.field.id : null,
			path: pathOf(resolved, draft),
		};
	}

	if (step === 'subfield' && resolved) {
		return {
			inputMode: 'search',
			showsGroup: false,
			showsTree: false,
			placeholder: locale.searchSubfield,
			caption: locale.selectSubfield,
			inputValue: draft.query,
			choices: subfieldChoices(resolved, draft.query),
			selectedChoiceId: scalar?.id ?? null,
			path: pathOf(resolved, draft),
		};
	}

	if (step === 'group') {
		return {
			inputMode: 'search',
			showsGroup: true,
			showsTree: false,
			placeholder: locale.searchValue,
			caption: null,
			inputValue: draft.query,
			choices: [],
			selectedChoiceId: null,
			path: pathOf(resolved, draft),
		};
	}

	if (step === 'operator' && scalar) {
		return {
			inputMode: 'search',
			showsGroup: false,
			showsTree: false,
			placeholder: locale.searchOperator,
			caption: locale.selectOperator,
			inputValue: draft.query,
			choices: operatorChoices(scalar, draft.query),
			selectedChoiceId: draft.operator,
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
		showsGroup: false,
		showsTree,
		placeholder: searchingOptions ? locale.searchValue : locale.valuePlaceholder,
		caption: !showsTree && (choices.length > 0 || searchingOptions) ? locale.selectValue : null,
		inputValue: searchingOptions ? draft.query : (presetLabel ?? draft.valueText),
		choices,
		selectedChoiceId: selectedChoiceId(scalar, draft),
		path: pathOf(resolved, draft),
	};
};

const filledOptionalParts = (
	group: DsFilterResolvedGroupField,
	value: DsFilterGroupValue,
): ReadonlyArray<string> =>
	group.parts.filter((part) => !part.required && isGroupPartFilled(value[part.id])).map((part) => part.id);

const hasPartBox = (
	part: DsFilterResolvedGroupPart,
	value: DsFilterGroupValue,
	shownParts: ReadonlyArray<string>,
): boolean => !!part.required || isGroupPartFilled(value[part.id]) || shownParts.includes(part.id);

/**
 * The part active when the step opens or a part is removed: the first required part, else the
 * first part with a box
 */
const restingActivePart = (
	group: DsFilterResolvedGroupField,
	value: DsFilterGroupValue,
	shownParts: ReadonlyArray<string>,
): string | null =>
	(
		group.parts.find((part) => part.required) ??
		group.parts.find((part) => hasPartBox(part, value, shownParts))
	)?.id ?? null;

/**
 * The group field the draft has reached, or `null` on any other field
 */
export const builderGroup = (
	fields: ReadonlyArray<DsFilterResolvedField>,
	draft: BuilderDraft,
): DsFilterResolvedGroupField | null => {
	const field = resolveField(fields, draft)?.field;

	return field?.type === 'group' ? field : null;
};

export interface BuilderPartBox {
	part: DsFilterResolvedGroupPart;
	/**
	 * The operator's symbol, or its words when it has no symbol. Empty for a part that offers only
	 * `=`.
	 */
	operator: string;
	/**
	 * The value in words, empty while the part is
	 */
	names: ReadonlyArray<string>;
	/**
	 * A required part that is empty
	 */
	missing: boolean;
}

export interface BuilderAddablePart {
	part: DsFilterResolvedGroupPart;
	/**
	 * While the part it depends on is empty
	 */
	disabled: boolean;
}

export interface BuilderGroupView {
	/**
	 * Required parts, filled parts and the optional parts the user added, in schema order
	 */
	boxes: ReadonlyArray<BuilderPartBox>;
	/**
	 * The optional parts without a box
	 */
	addable: ReadonlyArray<BuilderAddablePart>;
	/**
	 * The part whose control shows, `null` when no part has a box
	 */
	active: DsFilterResolvedGroupPart | null;
}

export const describeBuilderGroup = (
	group: DsFilterResolvedGroupField,
	draft: BuilderDraft,
): BuilderGroupView => {
	const { groupValue, shownParts } = draft;
	const described = new Map(
		describeGroupParts(group, groupValue, draft.groupOptions).map(({ part, names }) => [part.id, names]),
	);
	const operatorOf = (part: DsFilterResolvedGroupPart) => {
		const value = groupPartOperator(groupValue, part);

		return part.operators.length > 1
			? (part.operators.find((operator) => operator.value === value)?.symbol ?? value)
			: '';
	};
	const boxed = group.parts.filter((part) => hasPartBox(part, groupValue, shownParts));
	const activeId = boxed.some((part) => part.id === draft.activePart)
		? draft.activePart
		: restingActivePart(group, groupValue, shownParts);

	return {
		boxes: boxed.map((part) => ({
			part,
			operator: operatorOf(part),
			names: described.get(part.id) ?? [],
			missing: !!part.required && !described.has(part.id),
		})),
		addable: group.parts
			.filter((part) => !hasPartBox(part, groupValue, shownParts))
			.map((part) => ({ part, disabled: isGroupPartBlocked(group, groupValue, part) })),
		active: boxed.find((part) => part.id === activeId) ?? null,
	};
};

/**
 * Sets a part of the draft's group. A change clears the parts that depend on it, and the cleared
 * optional parts lose their box.
 */
export const setBuilderGroupPart = (
	group: DsFilterResolvedGroupField,
	draft: BuilderDraft,
	partId: string,
	partValue: DsFilterGroupPartValue | undefined,
	loaded: ReadonlyArray<DsFilterTreeNode> = [],
): BuilderDraft => {
	const groupValue = setGroupPart(group, draft.groupValue, partId, partValue);
	const cleared = groupValue === draft.groupValue ? [] : groupDependents(group, partId);
	const kept = draft.shownParts.filter((id) => !cleared.includes(id));
	const isRequired = group.parts.some((part) => part.id === partId && part.required);

	return {
		...draft,
		groupValue,
		groupOptions: groupSnapshot(group, groupValue, draft.groupOptions, { [partId]: loaded }),
		shownParts: isRequired || kept.includes(partId) ? kept : [...kept, partId],
	};
};

/**
 * Sets the operator of a part of the draft's group. A change clears the parts that depend on it,
 * and the cleared optional parts lose their box.
 */
export const setBuilderGroupPartOperator = (
	group: DsFilterResolvedGroupField,
	draft: BuilderDraft,
	partId: string,
	operator: DsFilterGroupPartOperator,
): BuilderDraft => {
	const groupValue = setGroupPartOperator(group, draft.groupValue, partId, operator);
	const cleared = groupValue === draft.groupValue ? [] : groupDependents(group, partId);

	return {
		...draft,
		groupValue,
		groupOptions: groupSnapshot(group, groupValue, draft.groupOptions),
		shownParts: draft.shownParts.filter((id) => !cleared.includes(id)),
	};
};

/**
 * Removes an optional part and the parts that depend on it. The first required part becomes active.
 */
export const removeBuilderGroupPart = (
	group: DsFilterResolvedGroupField,
	draft: BuilderDraft,
	partId: string,
): BuilderDraft => {
	const groupValue = removeGroupPart(group, draft.groupValue, partId);
	const dropped = [partId, ...groupDependents(group, partId)];
	const shownParts = draft.shownParts.filter((id) => !dropped.includes(id));

	return {
		...draft,
		groupValue,
		groupOptions: groupSnapshot(group, groupValue, draft.groupOptions),
		shownParts,
		activePart: restingActivePart(group, groupValue, shownParts),
		query: '',
	};
};

/**
 * Gives an optional part a box and makes it active
 */
export const addBuilderGroupPart = (draft: BuilderDraft, partId: string): BuilderDraft => ({
	...draft,
	shownParts: draft.shownParts.includes(partId) ? draft.shownParts : [...draft.shownParts, partId],
	activePart: partId,
	query: '',
});

export const activateBuilderGroupPart = (draft: BuilderDraft, partId: string): BuilderDraft => ({
	...draft,
	activePart: partId,
	query: '',
});

const groupDraft = (group: DsFilterResolvedGroupField, groupValue: DsFilterGroupValue): BuilderDraft => {
	const filled = filledOptionalParts(group, groupValue);
	const firstPart = group.parts[0];
	const opensEmpty = !group.parts.some((part) => part.required) && !filled.length && firstPart;
	const shownParts = opensEmpty ? [firstPart.id] : filled;

	return {
		...emptyBuilderDraft(),
		fieldId: group.id,
		operator: '=',
		groupValue,
		shownParts,
		activePart: restingActivePart(group, groupValue, shownParts),
	};
};

const groupCondition = (
	group: DsFilterResolvedGroupField,
	draft: BuilderDraft,
): Omit<DsFilterFieldCondition, 'id'> | null => {
	const value = cleanGroupValue(group, draft.groupValue);

	if (!isGroupSet(group, value)) {
		return null;
	}

	return {
		kind: 'field',
		field: group.id,
		operator: '=',
		value,
		options: groupSnapshot(group, value, draft.groupOptions),
	};
};

const sameValue = (a: DsFilterValue, b: DsFilterValue): boolean => {
	if (isGroupValue(a) && isGroupValue(b)) {
		return isSameGroupValue(a, b);
	}

	if (Array.isArray(a) && Array.isArray(b)) {
		return a.length === b.length && a.every((item, index) => item === b[index]);
	}

	return a === b;
};

const clearedValue = {
	valueText: '',
	optionValue: null,
	selectedOption: null,
	treeValues: [],
	treeOptions: [],
	query: '',
	groupValue: {},
	groupOptions: [],
	shownParts: [],
} as const;

/**
 * Goes back to `step` from the selection path, keeping the later steps until a different choice
 * is made there
 */
export const revisitBuilderStep = (draft: BuilderDraft, step: BuilderRevisitStep): BuilderDraft => ({
	...draft,
	revisit: step,
	query: '',
});

const carriedOperator = (
	from: DsFilterResolvedScalarField | null,
	to: DsFilterResolvedScalarField,
	operator: DsFilterOperatorValue | null,
): DsFilterOperatorValue | null => {
	const offered = !!operator && to.operators.some((item) => item.value === operator);

	if (to.type === 'enum') {
		return offered && from?.type === 'enum' ? operator : defaultOperator(to);
	}

	// An enum's operator is not a step of the builder, so the user never picked it.
	return offered && from?.type !== 'enum' ? operator : null;
};

/**
 * The value of `draft` when `to` can hold it as it is: same field type, and the same option, node or
 * preset offered
 */
const carriedValue = (
	from: DsFilterResolvedScalarField | null,
	to: DsFilterResolvedScalarField,
	draft: BuilderDraft,
): Partial<BuilderDraft> => {
	if (from?.type !== to.type) {
		return {};
	}

	if (to.type === 'enum') {
		const listed = to.loadOptions
			? undefined
			: to.options.find((option) => option.value === draft.optionValue);

		return listed ? { optionValue: listed.value, selectedOption: listed } : {};
	}

	if (to.type === 'tree') {
		const treeValues = to.loadOptions ? [] : normalizeFilterTreeValue(to.nodes, draft.treeValues);
		const kept = treeValues.length > 0 && sameValue(treeValues, draft.treeValues);

		return kept
			? { treeValues, treeOptions: filterTreeSnapshot(to.nodes, treeValues, draft.treeOptions) }
			: {};
	}

	if (
		from.type === 'date' &&
		to.type === 'date' &&
		from.presets.some((preset) => preset.value === draft.valueText)
	) {
		return to.presets.some((preset) => preset.value === draft.valueText)
			? { valueText: draft.valueText }
			: {};
	}

	return { valueText: draft.valueText };
};

/**
 * `draft` moved to the scalar `to` with `operator`, keeping the value when `to` can hold it
 */
const movedDraft = (
	draft: BuilderDraft,
	from: DsFilterResolvedScalarField | null,
	to: DsFilterResolvedScalarField,
	operator: DsFilterOperatorValue | null,
): BuilderDraft => {
	const moved = { ...draft, ...clearedValue, revisit: null, operator };

	return operator ? { ...moved, ...carriedValue(from, to, draft) } : moved;
};

/**
 * Moves the draft to the choice the user picked. A new field starts over from it; a new subfield or
 * operator keeps the later steps that still fit, and drops the others.
 */
export const chooseBuilderOption = (
	fields: ReadonlyArray<DsFilterResolvedField>,
	draft: BuilderDraft,
	choice: BuilderChoice,
): BuilderDraft => {
	if (choice.kind === 'field') {
		if (draft.revisit && choice.id === draft.fieldId) {
			return { ...draft, revisit: null, query: '' };
		}

		const field = fields.find((item) => item.id === choice.id);

		if (!field) {
			return draft;
		}

		if (field.type === 'group') {
			const groupValue = defaultGroupValue(field);

			return { ...groupDraft(field, groupValue), groupOptions: groupSnapshot(field, groupValue) };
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

		if (subfield.id === resolved.scalar?.id) {
			return { ...draft, revisit: null, query: '' };
		}

		const operator = carriedOperator(resolved.scalar, subfield, draft.operator);

		return { ...movedDraft(draft, resolved.scalar, subfield, operator), subfieldId: subfield.id };
	}

	if (choice.kind === 'operator' && resolved.scalar) {
		const operator = resolved.scalar.operators.find((item) => item.value === choice.id);

		if (!operator) {
			return draft;
		}

		return movedDraft(draft, resolved.scalar, resolved.scalar, operator.value);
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

	if (resolved?.field.type === 'group') {
		return groupCondition(resolved.field, draft);
	}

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

const isList = (value: DsFilterValue): value is ReadonlyArray<string> => Array.isArray(value);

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

	if (!isList(value)) {
		return empty;
	}

	if (scalar.type === 'tree') {
		return {
			...empty,
			treeValues: normalizeFilterTreeValue(scalar.nodes, value),
			treeOptions: condition.options ?? [],
		};
	}

	if (scalar.type !== 'enum') {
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

	if (located.field.type === 'group') {
		const { value, options = [] } = condition;

		return { ...groupDraft(located.field, isGroupValue(value) ? value : {}), groupOptions: options };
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
		!isList(edited.value)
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
		return { ...draft, ...clearedValue };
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
