import type {
	DsFilterConditionOption,
	DsFilterDocument,
	DsFilterGroupPartCondition,
	DsFilterGroupPartValue,
	DsFilterGroupValue,
	DsFilterOperatorValue,
	DsFilterOption,
	DsFilterResolvedGroupField,
	DsFilterResolvedGroupPart,
	DsFilterResolvedOperator,
	DsFilterTreeNode,
	DsFilterValue,
} from './ds-filters-bar.types';
import { filterTreeNames, filterTreeSnapshot, normalizeFilterTreeValue } from './tree-field';

/**
 * Options a dialog loaded, by part id
 */
export type GroupLoadedOptions = Readonly<Partial<Record<string, ReadonlyArray<DsFilterTreeNode>>>>;

/**
 * Whether a condition value is a group's: an object that is neither a list nor a range
 */
export const isGroupValue = (value: DsFilterValue): value is DsFilterGroupValue =>
	typeof value === 'object' && !Array.isArray(value) && !('from' in value && 'to' in value);

export const isPartValueFilled = (
	value: DsFilterGroupPartValue | undefined,
): value is DsFilterGroupPartValue => (typeof value === 'string' ? value.trim() !== '' : !!value?.length);

/**
 * Whether the part holds a value. While a dialog edits it, a part may hold only the operator the
 * user picked.
 */
export const isGroupPartFilled = (
	condition: DsFilterGroupPartCondition | undefined,
): condition is DsFilterGroupPartCondition => isPartValueFilled(condition?.value);

const isSamePartValue = (a: DsFilterGroupPartValue | undefined, b: DsFilterGroupPartValue | undefined) => {
	if (typeof a === 'string' || typeof b === 'string' || !a || !b) {
		return a === b;
	}

	return a.length === b.length && a.every((item, index) => item === b[index]);
};

const isSamePart = (a: DsFilterGroupPartCondition | undefined, b: DsFilterGroupPartCondition | undefined) =>
	a?.operator === b?.operator && isSamePartValue(a?.value, b?.value);

export const isSameGroupValue = (a: DsFilterGroupValue, b: DsFilterGroupValue): boolean => {
	const keys = new Set([...Object.keys(a), ...Object.keys(b)]);

	return [...keys].every((key) => isSamePart(a[key], b[key]));
};

/**
 * The operator a part starts with: its first
 */
export const defaultPartOperator = (part: DsFilterResolvedGroupPart): DsFilterOperatorValue =>
	part.operators[0]?.value ?? '=';

/**
 * The part's operator in `value`, or the one it starts with
 */
export const groupPartOperator = (
	value: DsFilterGroupValue,
	part: DsFilterResolvedGroupPart,
): DsFilterOperatorValue => value[part.id]?.operator ?? defaultPartOperator(part);

const EMPTY_TEXT = '';
const NO_VALUES: ReadonlyArray<string> = Object.freeze([]);

const emptyPartValue = (part: DsFilterResolvedGroupPart): DsFilterGroupPartValue =>
	part.type === 'text' || part.type === 'single-select' ? EMPTY_TEXT : NO_VALUES;

/**
 * Ids of the parts that depend on `partId`, directly or through another part, in schema order
 */
export const groupDependents = (group: DsFilterResolvedGroupField, partId: string): ReadonlyArray<string> => {
	const dependents = new Set<string>();

	for (const part of group.parts) {
		if (part.dependsOn !== undefined && (part.dependsOn === partId || dependents.has(part.dependsOn))) {
			dependents.add(part.id);
		}
	}

	return [...dependents];
};

const withoutParts = (value: DsFilterGroupValue, ids: ReadonlyArray<string>): DsFilterGroupValue =>
	Object.fromEntries(Object.entries(value).filter(([key]) => !ids.includes(key)));

const partOf = (group: DsFilterResolvedGroupField, partId: string) =>
	group.parts.find((part) => part.id === partId);

/**
 * `value` with the part's entry replaced. An entry with neither a value nor an operator other than
 * the first is dropped. A change clears every part that depends on it.
 */
const withPart = (
	group: DsFilterResolvedGroupField,
	value: DsFilterGroupValue,
	partId: string,
	next: DsFilterGroupPartCondition | undefined,
): DsFilterGroupValue => {
	const part = partOf(group, partId);
	const kept =
		next && part && (isPartValueFilled(next.value) || next.operator !== defaultPartOperator(part))
			? next
			: undefined;

	if (isSamePart(value[partId], kept)) {
		return value;
	}

	const others = withoutParts(value, [partId, ...groupDependents(group, partId)]);

	return kept === undefined ? others : { ...others, [partId]: kept };
};

/**
 * `value` with the part's value set, keeping its operator. An empty value removes the part unless
 * it holds an operator other than its first. A change clears every part that depends on it.
 */
export const setGroupPart = (
	group: DsFilterResolvedGroupField,
	value: DsFilterGroupValue,
	partId: string,
	partValue: DsFilterGroupPartValue | undefined,
): DsFilterGroupValue => {
	const part = partOf(group, partId);

	if (!part) {
		return value;
	}

	const next = isPartValueFilled(partValue) ? partValue : emptyPartValue(part);

	return withPart(group, value, partId, { operator: groupPartOperator(value, part), value: next });
};

/**
 * `value` with the part's operator set, keeping its value. A change clears every part that depends
 * on it.
 */
export const setGroupPartOperator = (
	group: DsFilterResolvedGroupField,
	value: DsFilterGroupValue,
	partId: string,
	operator: DsFilterOperatorValue,
): DsFilterGroupValue => {
	const part = partOf(group, partId);

	if (!part) {
		return value;
	}

	return withPart(group, value, partId, { operator, value: value[partId]?.value ?? emptyPartValue(part) });
};

/**
 * `value` without the part, and without the parts that depend on it
 */
export const removeGroupPart = (
	group: DsFilterResolvedGroupField,
	value: DsFilterGroupValue,
	partId: string,
): DsFilterGroupValue =>
	partId in value ? withoutParts(value, [partId, ...groupDependents(group, partId)]) : value;

export const groupParentOf = (
	group: DsFilterResolvedGroupField,
	part: DsFilterResolvedGroupPart,
): DsFilterResolvedGroupPart | undefined =>
	part.dependsOn === undefined ? undefined : group.parts.find((item) => item.id === part.dependsOn);

/**
 * Whether the part waits for the part it depends on, which is empty
 */
export const isGroupPartBlocked = (
	group: DsFilterResolvedGroupField,
	value: DsFilterGroupValue,
	part: DsFilterResolvedGroupPart,
): boolean => {
	const parent = groupParentOf(group, part);

	return !!parent && !isGroupPartFilled(value[parent.id]);
};

/**
 * The value a group starts from: the default of every part that has one, with the part's first
 * operator
 */
export const defaultGroupValue = (group: DsFilterResolvedGroupField): DsFilterGroupValue =>
	cleanGroupValue(
		group,
		Object.fromEntries(
			group.parts.flatMap((part) =>
				part.defaultValue === undefined
					? []
					: [[part.id, { operator: defaultPartOperator(part), value: part.defaultValue }] as const],
			),
		),
	);

const cleanPart = (part: DsFilterResolvedGroupPart, value: DsFilterGroupPartValue) => {
	if (typeof value === 'string') {
		return part.type === 'text' ? value.trim() : value;
	}

	return part.type === 'tree' ? normalizeFilterTreeValue(part.nodes, value) : value;
};

/**
 * The value a condition stores: the filled parts the group knows, in schema order, with trimmed
 * text and normalized trees. A part whose parent is empty is dropped, and an operator the part does
 * not offer becomes its first.
 */
export const cleanGroupValue = (
	group: DsFilterResolvedGroupField,
	value: DsFilterGroupValue,
): DsFilterGroupValue => {
	const clean: Record<string, DsFilterGroupPartCondition> = {};

	for (const part of group.parts) {
		const condition = value[part.id];
		const cleaned = isGroupPartFilled(condition) ? cleanPart(part, condition.value) : undefined;
		const parent = groupParentOf(group, part);

		if (condition && isPartValueFilled(cleaned) && (!parent || parent.id in clean)) {
			const offered = part.operators.some((operator) => operator.value === condition.operator);

			clean[part.id] = {
				operator: offered ? condition.operator : defaultPartOperator(part),
				value: cleaned,
			};
		}
	}

	return clean;
};

export const missingRequiredParts = (
	group: DsFilterResolvedGroupField,
	value: DsFilterGroupValue,
): ReadonlyArray<DsFilterResolvedGroupPart> =>
	group.parts.filter((part) => part.required && !isGroupPartFilled(value[part.id]));

export const isGroupEmpty = (group: DsFilterResolvedGroupField, value: DsFilterGroupValue): boolean =>
	group.parts.every((part) => !isGroupPartFilled(value[part.id]));

/**
 * Whether Save turns the value into a condition: something is filled, and every required part
 */
export const isGroupSet = (group: DsFilterResolvedGroupField, value: DsFilterGroupValue): boolean =>
	!isGroupEmpty(group, value) && missingRequiredParts(group, value).length === 0;

const valuesOf = (value: DsFilterGroupPartValue): ReadonlyArray<string> =>
	typeof value === 'string' ? [value] : value;

const snapshotOfPart = (snapshot: ReadonlyArray<DsFilterConditionOption>, partId: string) =>
	snapshot.filter((option) => option.part === partId);

/**
 * Where an option's label comes from: the snapshot first for a part that loads its options, the
 * part's own options first otherwise
 */
const preferredPartOptions = (
	part: Extract<DsFilterResolvedGroupPart, { type: 'single-select' | 'enum' }>,
	snapshot: ReadonlyArray<DsFilterOption>,
): ReadonlyArray<DsFilterOption> =>
	part.loadOptions ? [...snapshot, ...part.options] : [...part.options, ...snapshot];

/**
 * The selected options of every single-select, enum and tree part, tagged with their part: from
 * the schema, else from `loaded`, else from `previous`. Values none of them hold are left out.
 */
export const groupSnapshot = (
	group: DsFilterResolvedGroupField,
	value: DsFilterGroupValue,
	previous: ReadonlyArray<DsFilterConditionOption> = [],
	loaded: GroupLoadedOptions = {},
): ReadonlyArray<DsFilterConditionOption> =>
	group.parts.flatMap((part): DsFilterConditionOption[] => {
		const partValue = value[part.id]?.value;

		if (part.type === 'text' || !isPartValueFilled(partValue)) {
			return [];
		}

		const earlier = snapshotOfPart(previous, part.id);
		const fresh = loaded[part.id] ?? [];

		if (part.type === 'tree') {
			const nodes = part.nodes.length ? part.nodes : fresh;

			return filterTreeSnapshot(nodes, valuesOf(partValue), earlier).map((option) => ({
				...option,
				part: part.id,
			}));
		}

		const known = [...part.options, ...fresh, ...earlier];

		return valuesOf(partValue).flatMap((item) => {
			const option = known.find((candidate) => candidate.value === item);

			return option ? [{ ...option, part: part.id }] : [];
		});
	});

export interface DescribedGroupPart {
	part: DsFilterResolvedGroupPart;
	/**
	 * The part's operator, with its words
	 */
	operator: DsFilterResolvedOperator;
	/**
	 * Option labels, the topmost fully checked nodes of a tree, or the text
	 */
	names: ReadonlyArray<string>;
}

const partNames = (
	part: DsFilterResolvedGroupPart,
	value: DsFilterGroupPartValue,
	snapshot: ReadonlyArray<DsFilterConditionOption>,
): ReadonlyArray<string> => {
	const values = valuesOf(value);

	switch (part.type) {
		case 'text':
			return values;
		case 'tree':
			return filterTreeNames(part.nodes, values, snapshot);
		default: {
			const options = preferredPartOptions(part, snapshot);

			return values.map((item) => options.find((option) => option.value === item)?.label ?? item);
		}
	}
};

/**
 * The part's operator with its words. An operator the part does not offer keeps its token as its
 * words.
 */
const resolvedPartOperator = (
	part: DsFilterResolvedGroupPart,
	operator: DsFilterOperatorValue,
): DsFilterResolvedOperator =>
	part.operators.find((item) => item.value === operator) ?? {
		value: operator,
		label: operator,
		symbol: operator,
	};

/**
 * Every filled part the group knows, in schema order, with its operator and its value in words
 */
export const describeGroupParts = (
	group: DsFilterResolvedGroupField,
	value: DsFilterGroupValue,
	snapshot: ReadonlyArray<DsFilterConditionOption> = [],
): ReadonlyArray<DescribedGroupPart> =>
	group.parts.flatMap((part) => {
		const condition = value[part.id];

		return isGroupPartFilled(condition)
			? [
					{
						part,
						operator: resolvedPartOperator(part, condition.operator),
						names: partNames(part, condition.value, snapshotOfPart(snapshot, part.id)),
					},
				]
			: [];
	});

/**
 * The ids of the parts `part` depends on, nearest first
 */
const ancestorsOf = (
	group: DsFilterResolvedGroupField,
	part: DsFilterResolvedGroupPart,
): ReadonlyArray<string> => {
	const parent = groupParentOf(group, part);

	return parent ? [parent.id, ...ancestorsOf(group, parent)] : [];
};

/**
 * Names the list a part loads: a new value of a part it depends on loads it again
 */
export const groupPartScope = (
	group: DsFilterResolvedGroupField,
	part: DsFilterResolvedGroupPart,
	value: DsFilterGroupValue,
): string => JSON.stringify([group.id, part.id, ancestorsOf(group, part).map((id) => value[id] ?? null)]);

/**
 * The draft a part's loader gets: `document` with the condition `conditionId` holding `value`
 * without this part and the parts that depend on it, in place, or added last when `document` has
 * no such condition
 */
export const groupLoaderDraft = (
	document: DsFilterDocument,
	group: DsFilterResolvedGroupField,
	conditionId: string,
	value: DsFilterGroupValue,
	partId: string,
): DsFilterDocument => {
	const condition = {
		kind: 'field' as const,
		id: conditionId,
		field: group.id,
		operator: '=' as const,
		value: cleanGroupValue(group, withoutParts(value, [partId, ...groupDependents(group, partId)])),
	};
	const exists = document.conditions.some((item) => item.id === conditionId);

	return {
		...document,
		conditions: exists
			? document.conditions.map((item) => (item.id === conditionId ? condition : item))
			: [...document.conditions, condition],
	};
};
