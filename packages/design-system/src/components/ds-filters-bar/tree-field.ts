import type { DsFilterConditionOption, DsFilterTreeNode } from './ds-filters-bar.types';

interface IndexedNode {
	node: DsFilterTreeNode;
	parent?: string;
}

const isBranch = (
	node: DsFilterTreeNode,
): node is DsFilterTreeNode & {
	children: ReadonlyArray<DsFilterTreeNode>;
} => !!node.children?.length;

/**
 * Every node by value, with the value of its parent
 */
const indexFilterTree = (nodes: ReadonlyArray<DsFilterTreeNode>): ReadonlyMap<string, IndexedNode> => {
	const index = new Map<string, IndexedNode>();

	const visit = (level: ReadonlyArray<DsFilterTreeNode>, parent?: string) => {
		for (const node of level) {
			index.set(node.value, parent === undefined ? { node } : { node, parent });
			visit(node.children ?? [], node.value);
		}
	};

	visit(nodes);

	return index;
};

/**
 * The values of every node, in tree pre-order
 */
export const filterTreeValues = (nodes: ReadonlyArray<DsFilterTreeNode>): ReadonlyArray<string> =>
	nodes.flatMap((node) => [node.value, ...filterTreeValues(node.children ?? [])]);

interface CheckedLevel {
	allChecked: boolean;
	values: ReadonlyArray<string>;
}

const checkedLevel = (nodes: ReadonlyArray<DsFilterTreeNode>, checked: ReadonlySet<string>): CheckedLevel => {
	const results = nodes.map((node): CheckedLevel => {
		if (!isBranch(node)) {
			const isChecked = checked.has(node.value);

			return { allChecked: isChecked, values: isChecked ? [node.value] : [] };
		}

		const children = checkedLevel(node.children, checked);

		return {
			allChecked: children.allChecked,
			values: children.allChecked ? [node.value, ...children.values] : children.values,
		};
	});

	return {
		allChecked: results.every((result) => result.allChecked),
		values: results.flatMap((result) => result.values),
	};
};

/**
 * The value a tree field stores for the checked `values`: every checked leaf, plus every branch
 * whose leaves are all checked, in tree pre-order. A branch whose leaves are not all checked is
 * dropped. Values the tree does not know are kept, at the end.
 */
export const normalizeFilterTreeValue = (
	nodes: ReadonlyArray<DsFilterTreeNode>,
	values: ReadonlyArray<string>,
): ReadonlyArray<string> => {
	const checked = new Set(values);
	const known = new Set(filterTreeValues(nodes));
	const unknown = [...checked].filter((value) => !known.has(value));

	return [...checkedLevel(nodes, checked).values, ...unknown];
};

/**
 * `checked` after toggling the node `value` as Ark's checkbox does: a leaf flips, and a branch
 * checks all its descendants unless they are all checked already
 */
export const toggleFilterTreeNode = (
	nodes: ReadonlyArray<DsFilterTreeNode>,
	checked: ReadonlyArray<string>,
	value: string,
): ReadonlyArray<string> => {
	const node = indexFilterTree(nodes).get(value)?.node;

	if (!node) {
		return checked;
	}

	const targets = isBranch(node) ? filterTreeValues(node.children) : [value];
	const allChecked = targets.every((target) => checked.includes(target));

	return allChecked
		? checked.filter((item) => !targets.includes(item))
		: [...new Set([...checked, ...targets])];
};

/**
 * The values whose parent is not among `values`: the topmost fully checked nodes of a normalized
 * value
 */
export const topFilterTreeValues = (
	values: ReadonlyArray<string>,
	parentOf: (value: string) => string | undefined,
): ReadonlyArray<string> => {
	const set = new Set(values);

	return values.filter((value) => {
		const parent = parentOf(value);

		return parent === undefined || !set.has(parent);
	});
};

/**
 * Values of the ancestors of the topmost fully checked nodes of `values`: what to expand so every
 * checked node shows, while a fully checked branch stays closed
 */
export const filterTreeCheckedAncestors = (
	nodes: ReadonlyArray<DsFilterTreeNode>,
	values: ReadonlyArray<string>,
): ReadonlyArray<string> => {
	const index = indexFilterTree(nodes);
	const parentOf = (value: string) => index.get(value)?.parent;
	const ancestors = new Set<string>();

	for (const value of topFilterTreeValues(normalizeFilterTreeValue(nodes, values), parentOf)) {
		for (let parent = parentOf(value); parent !== undefined; parent = parentOf(parent)) {
			ancestors.add(parent);
		}
	}

	return [...ancestors];
};

export interface FilteredFilterTree {
	nodes: ReadonlyArray<DsFilterTreeNode>;
	/**
	 * Values of the ancestors of every match
	 */
	expanded: ReadonlyArray<string>;
}

/**
 * The tree narrowed to `query`: a node whose label holds it (ignoring case) stays with all its
 * descendants; any other node stays only when a descendant matches, with only the children that
 * lead to a match
 */
export const filterFilterTree = (
	nodes: ReadonlyArray<DsFilterTreeNode>,
	query: string,
): FilteredFilterTree => {
	const needle = query.trim().toLowerCase();

	if (!needle) {
		return { nodes, expanded: [] };
	}

	const expanded: string[] = [];

	const visit = (level: ReadonlyArray<DsFilterTreeNode>, ancestors: ReadonlyArray<string>) =>
		level.flatMap((node): DsFilterTreeNode[] => {
			const children = node.children ?? [];

			if (node.label.toLowerCase().includes(needle)) {
				expanded.push(...ancestors);
				visit(children, [...ancestors, node.value]);

				return [node];
			}

			const kept = visit(children, [...ancestors, node.value]);

			return kept.length ? [{ ...node, children: kept }] : [];
		});

	const filtered = visit(nodes, []);

	return { nodes: filtered, expanded: [...new Set(expanded)] };
};

/**
 * The options a tree condition keeps for `values`, with the value of each one's parent: from the
 * tree, else from `previous`. Values neither holds are left out.
 */
export const filterTreeSnapshot = (
	nodes: ReadonlyArray<DsFilterTreeNode>,
	values: ReadonlyArray<string>,
	previous: ReadonlyArray<DsFilterConditionOption> = [],
): ReadonlyArray<DsFilterConditionOption> => {
	const index = indexFilterTree(nodes);

	return values.flatMap((value): DsFilterConditionOption[] => {
		const indexed = index.get(value);

		if (!indexed) {
			return previous.filter((option) => option.value === value).slice(0, 1);
		}

		const { node, parent } = indexed;
		const option: DsFilterConditionOption = { value: node.value, label: node.label };

		return [
			{
				...option,
				...(node.data !== undefined && { data: node.data }),
				...(parent !== undefined && { parent }),
			},
		];
	});
};

/**
 * The labels of the topmost fully checked nodes of `values`, from the tree, else from `snapshot`,
 * else the value itself
 */
export const filterTreeNames = (
	nodes: ReadonlyArray<DsFilterTreeNode>,
	values: ReadonlyArray<string>,
	snapshot: ReadonlyArray<DsFilterConditionOption> = [],
): ReadonlyArray<string> => {
	const index = indexFilterTree(nodes);
	const snapshotOf = (value: string) => snapshot.find((option) => option.value === value);
	const parentOf = (value: string) => {
		const indexed = index.get(value);

		return indexed ? indexed.parent : snapshotOf(value)?.parent;
	};

	return topFilterTreeValues(normalizeFilterTreeValue(nodes, values), parentOf).map(
		(value) => index.get(value)?.node.label ?? snapshotOf(value)?.label ?? value,
	);
};
