import type {
	DsFilterConditionOption,
	DsFilterDocument,
	DsFilterGroupPartValue,
	DsFilterGroupValue,
	DsFilterOption,
	DsFilterResolvedGroupField,
	DsFilterResolvedGroupPart,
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

export const isGroupPartFilled = (
	value: DsFilterGroupPartValue | undefined,
): value is DsFilterGroupPartValue => (typeof value === 'string' ? value.trim() !== '' : !!value?.length);

const isSamePartValue = (a: DsFilterGroupPartValue | undefined, b: DsFilterGroupPartValue | undefined) => {
	if (typeof a === 'string' || typeof b === 'string' || !a || !b) {
		return a === b;
	}

	return a.length === b.length && a.every((item, index) => item === b[index]);
};

export const isSameGroupValue = (a: DsFilterGroupValue, b: DsFilterGroupValue): boolean => {
	const keys = new Set([...Object.keys(a), ...Object.keys(b)]);

	return [...keys].every((key) => isSamePartValue(a[key], b[key]));
};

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

/**
 * `value` with the part set, or removed when `partValue` is empty. A change clears every part that
 * depends on it.
 */
export const setGroupPart = (
	group: DsFilterResolvedGroupField,
	value: DsFilterGroupValue,
	partId: string,
	partValue: DsFilterGroupPartValue | undefined,
): DsFilterGroupValue => {
	const next = isGroupPartFilled(partValue) ? partValue : undefined;

	if (isSamePartValue(value[partId], next)) {
		return value;
	}

	const kept = withoutParts(value, [partId, ...groupDependents(group, partId)]);

	return next === undefined ? kept : { ...kept, [partId]: next };
};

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
 * The value a group starts from: the default of every part that has one
 */
export const defaultGroupValue = (group: DsFilterResolvedGroupField): DsFilterGroupValue =>
	cleanGroupValue(
		group,
		Object.fromEntries(group.parts.map((part) => [part.id, part.defaultValue] as const)),
	);

const cleanPart = (part: DsFilterResolvedGroupPart, value: DsFilterGroupPartValue) => {
	if (typeof value === 'string') {
		return part.type === 'text' ? value.trim() : value;
	}

	return part.type === 'tree' ? normalizeFilterTreeValue(part.nodes, value) : value;
};

/**
 * The value a condition stores: the filled parts the group knows, in schema order, with trimmed
 * text and normalized trees. A part whose parent is empty is dropped.
 */
export const cleanGroupValue = (
	group: DsFilterResolvedGroupField,
	value: DsFilterGroupValue,
): DsFilterGroupValue => {
	const clean: Record<string, DsFilterGroupPartValue> = {};

	for (const part of group.parts) {
		const partValue = value[part.id];
		const cleaned = isGroupPartFilled(partValue) ? cleanPart(part, partValue) : undefined;
		const parent = groupParentOf(group, part);

		if (isGroupPartFilled(cleaned) && (!parent || parent.id in clean)) {
			clean[part.id] = cleaned;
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
		const partValue = value[part.id];

		if (part.type === 'text' || !isGroupPartFilled(partValue)) {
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
 * Every filled part the group knows, in schema order, with its value in words
 */
export const describeGroupParts = (
	group: DsFilterResolvedGroupField,
	value: DsFilterGroupValue,
	snapshot: ReadonlyArray<DsFilterConditionOption> = [],
): ReadonlyArray<DescribedGroupPart> =>
	group.parts.flatMap((part) => {
		const partValue = value[part.id];

		return isGroupPartFilled(partValue)
			? [{ part, names: partNames(part, partValue, snapshotOfPart(snapshot, part.id)) }]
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
