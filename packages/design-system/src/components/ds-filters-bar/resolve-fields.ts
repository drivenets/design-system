import {
	comparisonFilterOperators,
	defaultDsFiltersBarLocale,
	enumFilterOperators,
	textFilterOperators,
	treeFilterOperators,
	type DsFilterDatePresetValue,
	type DsFilterField,
	type DsFilterGroupField,
	type DsFilterOperator,
	type DsFilterOperatorLocale,
	type DsFilterOperators,
	type DsFilterOperatorValue,
	type DsFilterOption,
	type DsFilterResolvedField,
	type DsFilterResolvedGroupField,
	type DsFilterResolvedOperator,
	type DsFilterResolvedScalarField,
	type DsFilterScalarField,
	type DsFiltersBarResolvedLocale,
} from './ds-filters-bar.types';

/**
 * The strings a field's operators and presets take their words from
 */
export type DsFilterFieldsLocale = Pick<DsFiltersBarResolvedLocale, 'operators' | 'datePresets'>;

/**
 * An operator listed as a plain value takes its words from `words`; an object keeps the words it
 * sets, and an operator that shows its words in chips takes the object's label as its symbol.
 * Omitted operators mean every operator of the type.
 */
const resolveOperators = <TValue extends DsFilterOperatorValue>(
	operators: DsFilterOperators<TValue> | undefined,
	allowed: ReadonlyArray<TValue>,
	words: Readonly<Record<TValue, Required<DsFilterOperatorLocale>>>,
): ReadonlyArray<DsFilterResolvedOperator<TValue>> =>
	(operators ?? allowed).map((operator) => {
		const written: DsFilterOperator<TValue> = typeof operator === 'object' ? operator : { value: operator };
		const word = words[written.value];
		const label = written.label ?? word.label;
		const symbol = word.symbol === word.label ? label : word.symbol;

		return { value: written.value, label, symbol: written.symbol ?? symbol };
	});

const resolvePresets = (
	presets: ReadonlyArray<DsFilterDatePresetValue | DsFilterOption> | undefined,
	labels: Readonly<Record<DsFilterDatePresetValue, string>>,
): ReadonlyArray<DsFilterOption> =>
	(presets ?? []).map((preset) =>
		typeof preset === 'string' ? { value: preset, label: labels[preset] } : preset,
	);

const NO_NODES: ReadonlyArray<never> = Object.freeze([]);

/**
 * The field with every operator and preset spelled out. Idempotent: a resolved field resolves to
 * the same words, whatever `locale`.
 */
export const resolveScalarField = (
	field: DsFilterScalarField,
	locale: DsFilterFieldsLocale = defaultDsFiltersBarLocale,
): DsFilterResolvedScalarField => {
	switch (field.type) {
		case 'enum':
			return {
				...field,
				options: field.options ?? [],
				operators: resolveOperators(field.operators, enumFilterOperators, locale.operators.enum),
			};
		case 'tree':
			return {
				...field,
				nodes: field.nodes ?? NO_NODES,
				operators: resolveOperators(field.operators, treeFilterOperators, locale.operators.enum),
			};
		case 'text':
			return {
				...field,
				operators: resolveOperators(field.operators, textFilterOperators, locale.operators.text),
			};
		case 'number':
			return {
				...field,
				operators: resolveOperators(field.operators, comparisonFilterOperators, locale.operators.number),
			};
		case 'date':
			return {
				...field,
				operators: resolveOperators(field.operators, comparisonFilterOperators, locale.operators.date),
				presets: resolvePresets(field.presets, locale.datePresets),
			};
	}
};

const RANGE_KEYS = ['from', 'to'];

const EQUALS_ONLY = ['='] as const;

/**
 * The group with every part's operators, and its options or nodes, filled in. A part that lists no
 * operators offers only `=`. Throws for a group with both a `from` and a `to` part, whose value
 * would read as a range.
 */
export const resolveGroupField = (
	field: DsFilterGroupField,
	locale: DsFilterFieldsLocale = defaultDsFiltersBarLocale,
): DsFilterResolvedGroupField => {
	const ids = new Set(field.parts.map((part) => part.id));

	if (RANGE_KEYS.every((key) => ids.has(key))) {
		throw new Error(
			`DsFiltersBar: group "${field.id}" cannot have both a "from" and a "to" part; rename one of them`,
		);
	}

	return {
		...field,
		parts: field.parts.map((part) => {
			switch (part.type) {
				case 'single-select':
				case 'enum':
					return {
						...part,
						options: part.options ?? [],
						operators: resolveOperators(
							part.operators ?? EQUALS_ONLY,
							treeFilterOperators,
							locale.operators.enum,
						),
					};
				case 'tree':
					return {
						...part,
						nodes: part.nodes ?? NO_NODES,
						operators: resolveOperators(
							part.operators ?? EQUALS_ONLY,
							treeFilterOperators,
							locale.operators.enum,
						),
					};
				case 'text':
					return {
						...part,
						operators: resolveOperators(
							part.operators ?? EQUALS_ONLY,
							textFilterOperators,
							locale.operators.text,
						),
					};
			}
		}),
	};
};

/**
 * The **Field schema** as every part reads it: built-in operators and presets filled in, with their
 * words from `locale` where the field does not set them
 */
export const resolveFields = (
	fields: ReadonlyArray<DsFilterField>,
	locale: DsFilterFieldsLocale = defaultDsFiltersBarLocale,
): ReadonlyArray<DsFilterResolvedField> =>
	fields.map((field) => {
		switch (field.type) {
			case 'compound':
				return {
					...field,
					subfields: field.subfields.map((subfield) => resolveScalarField(subfield, locale)),
				};
			case 'group':
				return resolveGroupField(field, locale);
			default:
				return resolveScalarField(field, locale);
		}
	});
