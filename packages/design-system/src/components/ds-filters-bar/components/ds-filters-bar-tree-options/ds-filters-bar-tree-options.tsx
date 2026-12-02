import { useState, type CSSProperties, type KeyboardEvent, type ReactNode } from 'react';
import { TreeView } from '@ark-ui/react/tree-view';
import classNames from 'classnames';
import { DsTree, createDsTreeCollection, type DsTreeNode } from '../../../ds-tree';
import { DsTypography } from '../../../ds-typography';
import type { DsFilterOption, DsFilterTreeNode } from '../../ds-filters-bar.types';
import {
	filterFilterTree,
	filterTreeCheckedAncestors,
	filterTreeValues,
	normalizeFilterTreeValue,
	toggleFilterTreeNode,
} from '../../tree-field';
import { LoadState } from '../ds-filters-bar-load-state';
import type { TreeOptionsProps } from './ds-filters-bar-tree-options.types';
import styles from './ds-filters-bar-tree-options.module.scss';

const TREE_STYLE = { '--ds-tree-indent-per-level': 'var(--standard)' } as CSSProperties;
const NO_SELECTION: string[] = [];
const ROW_SELECTOR = '[data-part="item"], [data-part="branch-control"]';

interface OptionNode extends DsTreeNode {
	option: DsFilterTreeNode;
	children?: OptionNode[];
}

const toOptionNodes = (nodes: ReadonlyArray<DsFilterTreeNode>): OptionNode[] =>
	nodes.map((option) => ({
		id: option.value,
		name: option.label,
		option,
		...(option.children?.length && { children: toOptionNodes(option.children) }),
	}));

const highlight = (label: string, query: string): ReactNode[] => {
	const needle = query.trim().toLowerCase();

	if (!needle) {
		return [label];
	}

	const parts: ReactNode[] = [];
	const haystack = label.toLowerCase();
	let start = 0;

	for (let at = haystack.indexOf(needle); at !== -1; at = haystack.indexOf(needle, start)) {
		parts.push(label.slice(start, at));
		parts.push(
			<DsTypography key={at} variant="body-sm-semi-bold">
				{label.slice(at, at + needle.length)}
			</DsTypography>,
		);
		start = at + needle.length;
	}

	parts.push(label.slice(start));

	return parts;
};

interface NodeLabelProps {
	option: DsFilterOption;
	search: string;
	renderOption?: (option: DsFilterOption) => ReactNode;
}

// One span, so the row text's flex gap doesn't split the label around each match
const NodeLabel = ({ option, search, renderOption }: NodeLabelProps) => (
	<DsTypography variant="body-sm-reg" className={styles.label}>
		{renderOption ? (
			<>
				<span aria-hidden>{renderOption(option)}</span>
				<span className={styles.visuallyHidden}>{option.label}</span>
			</>
		) : (
			highlight(option.label, search)
		)}
	</DsTypography>
);

const union = (a: ReadonlyArray<string>, b: ReadonlyArray<string>) => [...new Set([...a, ...b])];

/**
 * A checkbox tree narrowed by `search`. It opens with the ancestors of the checked nodes expanded,
 * and a search expands the ancestors of its matches; what is expanded stays expanded once the
 * search is cleared.
 */
export const TreeOptions = ({
	label,
	nodes,
	value,
	search,
	status = 'ready',
	locale,
	className,
	renderOption,
	onRetry,
	onValueChange,
}: TreeOptionsProps) => {
	const filtered = filterFilterTree(nodes, search);
	const [expanded, setExpanded] = useState<string[]>(() =>
		union(filtered.expanded, filterTreeCheckedAncestors(nodes, value)),
	);
	const searchKey = JSON.stringify([search.trim(), filtered.expanded]);
	const [expandedFor, setExpandedFor] = useState(searchKey);
	// A loaded tree arrives after the panel opens.
	const [hasNodes, setHasNodes] = useState(nodes.length > 0);
	let nextExpanded = expanded;

	if (searchKey !== expandedFor) {
		setExpandedFor(searchKey);
		nextExpanded = union(nextExpanded, filtered.expanded);
	}

	if (!hasNodes && nodes.length > 0) {
		setHasNodes(true);
		nextExpanded = union(nextExpanded, filterTreeCheckedAncestors(nodes, value));
	}

	if (nextExpanded !== expanded) {
		setExpanded(nextExpanded);
	}

	const shown = new Set(filterTreeValues(filtered.nodes));
	const checked = normalizeFilterTreeValue(
		filtered.nodes,
		value.filter((item) => shown.has(item)),
	);
	const collection = createDsTreeCollection(toOptionNodes(filtered.nodes));
	const hasNoMatches = status !== 'error' && nodes.length > 0 && filtered.nodes.length === 0;

	const handleCheckedChange = (next: string[]) => {
		const hidden = value.filter((item) => !shown.has(item));

		onValueChange(normalizeFilterTreeValue(nodes, [...hidden, ...next]));
	};

	const toggleRow = (row: HTMLElement | null) => {
		const value = row?.dataset.value;

		if (value === undefined || row?.dataset.disabled !== undefined) {
			return false;
		}

		handleCheckedChange([...toggleFilterTreeNode(filtered.nodes, checked, value)]);

		return true;
	};

	// Ark's Space only selects a row, and its checkbox is not focusable, so keyboard users check here
	const handleKeyDownCapture = (event: KeyboardEvent<HTMLDivElement>) => {
		const target = event.target as HTMLElement;

		if (event.key !== ' ' || target.matches('input, textarea')) {
			return;
		}

		if (toggleRow(target.closest<HTMLElement>(ROW_SELECTOR))) {
			event.preventDefault();
			event.stopPropagation();
		}
	};

	const renderNode = (node: OptionNode, indexPath: number[]): ReactNode => (
		<DsTree.NodeProvider key={node.id} node={node} indexPath={indexPath}>
			{node.children ? (
				<DsTree.Branch>
					<DsTree.BranchControl>
						<DsTree.BranchIndicator />
						<DsTree.NodeCheckbox />
						<DsTree.BranchText>
							<NodeLabel option={node.option} search={search} renderOption={renderOption} />
						</DsTree.BranchText>
					</DsTree.BranchControl>
					<DsTree.BranchContent>
						{node.children.map((child, index) => renderNode(child, [...indexPath, index]))}
					</DsTree.BranchContent>
				</DsTree.Branch>
			) : (
				// A branch row expands on click, so only a leaf row checks from anywhere on it
				<DsTree.Item onClick={(event) => toggleRow(event.currentTarget)}>
					<DsTree.ItemIndicator />
					<DsTree.NodeCheckbox />
					<DsTree.ItemText>
						<NodeLabel option={node.option} search={search} renderOption={renderOption} />
					</DsTree.ItemText>
				</DsTree.Item>
			)}
		</DsTree.NodeProvider>
	);

	return (
		<div
			className={classNames(styles.root, className)}
			aria-busy={status === 'loading'}
			onKeyDownCapture={handleKeyDownCapture}
		>
			{filtered.nodes.length > 0 && (
				<DsTree.Root
					size="small"
					collection={collection}
					style={TREE_STYLE}
					selectedValue={NO_SELECTION}
					checkedValue={[...checked]}
					expandedValue={expanded}
					onCheckedChange={(details) => handleCheckedChange(details.checkedValue)}
					onExpandedChange={(details) => setExpanded(details.expandedValue)}
				>
					{/* DsTree has no label part; Ark points the tree's `aria-labelledby` at this one. */}
					<TreeView.Label className={styles.visuallyHidden}>{label}</TreeView.Label>
					<DsTree.Tree>
						{collection.rootNode.children?.map((node, index) => renderNode(node, [index]))}
					</DsTree.Tree>
				</DsTree.Root>
			)}
			<LoadState status={status} isEmpty={!nodes.length} locale={locale} onRetry={onRetry}>
				{hasNoMatches && (
					<DsTypography variant="body-sm-reg" className={styles.noMatches}>
						{locale.noMatches}
					</DsTypography>
				)}
			</LoadState>
		</div>
	);
};
