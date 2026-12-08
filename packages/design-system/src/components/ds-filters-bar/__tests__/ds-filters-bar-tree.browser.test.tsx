import { useState, type ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { DsTree, createDsTreeCollection, type DsTreeNode } from '../../ds-tree';
import { DsFiltersBar, emptyFilterDocument, normalizeFilterTreeValue } from '../index';
import type {
	DsFilterCondition,
	DsFilterDocument,
	DsFilterField,
	DsFilterFieldCondition,
	DsFilterTreeLoader,
	DsFilterTreeNode,
	DsFiltersBarProps,
} from '../ds-filters-bar.types';

const NODES: ReadonlyArray<DsFilterTreeNode> = [
	{
		value: 'network',
		label: 'Network infra',
		children: [
			{
				value: 'routing',
				label: 'Routing',
				children: [
					{ value: 'bgp', label: 'BGP' },
					{ value: 'ospf', label: 'OSPF' },
				],
			},
			{
				value: 'switching',
				label: 'Switching',
				children: [
					{ value: 'vlan', label: 'VLAN' },
					{ value: 'stp', label: 'STP' },
				],
			},
		],
	},
	{
		value: 'security',
		label: 'Security',
		children: [
			{ value: 'firewall', label: 'Firewall' },
			{ value: 'vpn', label: 'VPN' },
		],
	},
];

const NETWORK_VALUES = ['network', 'routing', 'bgp', 'ospf', 'switching', 'vlan', 'stp'];

const ROUTING_OPTIONS = [
	{ value: 'routing', label: 'Routing', parent: 'network' },
	{ value: 'bgp', label: 'BGP', parent: 'routing' },
	{ value: 'ospf', label: 'OSPF', parent: 'routing' },
];

const categoryField = (field: Partial<Extract<DsFilterField, { type: 'tree' }>> = {}): DsFilterField => ({
	type: 'tree',
	id: 'category',
	label: 'Category',
	nodes: NODES,
	...field,
});

const conditions = (...items: DsFilterCondition[]): DsFilterDocument => ({ conditions: items });

const categoryCondition = (value: ReadonlyArray<string>): DsFilterFieldCondition => ({
	kind: 'field',
	id: 'category-1',
	field: 'category',
	operator: '=',
	value,
});

const lastDocument = (onValueChange: ReturnType<typeof vi.fn>) =>
	onValueChange.mock.lastCall?.[0] as DsFilterDocument | undefined;

interface ControlledBarProps extends Omit<DsFiltersBarProps, 'value' | 'onValueChange'> {
	initialValue?: DsFilterDocument;
	onValueChange: (value: DsFilterDocument) => void;
}

const ControlledBar = ({
	initialValue = emptyFilterDocument,
	onValueChange,
	...props
}: ControlledBarProps) => {
	const [value, setValue] = useState(initialValue);

	return (
		<DsFiltersBar
			defaultExpanded
			value={value}
			onValueChange={(next) => {
				onValueChange(next);
				setValue(next);
			}}
			{...props}
		/>
	);
};

const button = (name: string) => page.getByRole('button', { name, exact: true });
// A chip's own name is its field path; the operator and remove buttons inside it have their own.
const chip = (label: string) => button(label);
const filtersDialog = () => page.getByRole('dialog', { name: 'Filters' });
const builderDialog = () => page.getByRole('dialog', { name: 'Query builder' });
const categoryTree = () => page.getByRole('tree', { name: 'Category' });
const node = (name: string) => categoryTree().getByRole('checkbox', { name, exact: true });
const branchText = (name: string) => categoryTree().getByText(name, { exact: true });
const region = () => page.getByRole('region', { name: 'Filters' });

const openFiltersDialog = async () => {
	await button('Add filter').click();
	await expect.element(categoryTree()).toBeVisible();
};

const openBuilderValueStep = async () => {
	await button('Add filter').click();
	await expect.element(builderDialog()).toBeVisible();
	await button('Category').click();
	await button('is').click();
};

const expand = async (...labels: string[]) => {
	for (const label of labels) {
		await branchText(label).click();
	}
};

interface PendingLoad {
	draft: DsFilterDocument;
	signal: AbortSignal;
	resolve: (nodes: ReadonlyArray<DsFilterTreeNode>) => void;
	reject: (error: unknown) => void;
}

/**
 * A server whose every tree load waits until the test settles it
 */
const createServer = () => {
	const requests: PendingLoad[] = [];
	const loadOptions = vi.fn<DsFilterTreeLoader>(
		(draft, signal) =>
			new Promise((resolve, reject) => {
				requests.push({ draft, signal, resolve, reject });
			}),
	);

	const request = async (index: number) => {
		await expect.poll(() => requests.length).toBeGreaterThan(index);

		return requests[index] as PendingLoad;
	};

	return { loadOptions, request };
};

const toTreeNodes = (items: ReadonlyArray<DsFilterTreeNode>): DsTreeNode[] =>
	items.map((item) => ({
		id: item.value,
		name: item.label,
		...(item.children && { children: toTreeNodes(item.children) }),
	}));

function renderSideNode(item: DsTreeNode, indexPath: number[]): ReactNode {
	return (
		<DsTree.NodeProvider key={item.id} node={item} indexPath={indexPath}>
			{item.children ? (
				<DsTree.Branch>
					<DsTree.BranchControl>
						<DsTree.BranchIndicator />
						<DsTree.NodeCheckbox />
						<DsTree.BranchText>{item.name}</DsTree.BranchText>
					</DsTree.BranchControl>
					<DsTree.BranchContent>
						{item.children.map((child, index) => renderSideNode(child, [...indexPath, index]))}
					</DsTree.BranchContent>
				</DsTree.Branch>
			) : (
				<DsTree.Item>
					<DsTree.ItemIndicator />
					<DsTree.NodeCheckbox />
					<DsTree.ItemText>{item.name}</DsTree.ItemText>
				</DsTree.Item>
			)}
		</DsTree.NodeProvider>
	);
}

/**
 * A host side tree and the bar, both bound to one controlled document
 */
const SideTreeHost = ({ onValueChange }: { onValueChange: (value: DsFilterDocument) => void }) => {
	const [value, setValue] = useState(conditions(categoryCondition(['vlan'])));
	const category = value.conditions.find(
		(condition): condition is DsFilterFieldCondition =>
			condition.kind === 'field' && condition.field === 'category',
	);
	const checked = (category?.value as ReadonlyArray<string> | undefined) ?? [];
	const collection = createDsTreeCollection(toTreeNodes(NODES));

	const change = (next: DsFilterDocument) => {
		onValueChange(next);
		setValue(next);
	};

	return (
		<>
			<section aria-label="Side tree">
				<DsTree.Root
					collection={collection}
					checkedValue={[...checked]}
					defaultExpandedValue={['network', 'switching']}
					onCheckedChange={(details) => {
						const normalized = normalizeFilterTreeValue(NODES, details.checkedValue);

						change(conditions(...(normalized.length ? [categoryCondition(normalized)] : [])));
					}}
				>
					<DsTree.Tree>
						{collection.rootNode.children?.map((item, index) => renderSideNode(item, [index]))}
					</DsTree.Tree>
				</DsTree.Root>
			</section>
			<DsFiltersBar defaultExpanded fields={[categoryField()]} value={value} onValueChange={change} />
		</>
	);
};

describe('DsFiltersBar tree field', () => {
	describe('in the filters dialog', () => {
		it('stores a checked parent with all its descendants', async () => {
			const onValueChange = vi.fn();
			await page.render(<ControlledBar fields={[categoryField()]} onValueChange={onValueChange} />);

			await openFiltersDialog();
			await node('Network infra').click();
			await expand('Network infra');

			await expect.element(node('Routing')).toHaveAttribute('aria-checked', 'true');
			await expect.element(node('Switching')).toHaveAttribute('aria-checked', 'true');

			await button('Save filters').click();

			expect(lastDocument(onValueChange)?.conditions).toEqual([
				expect.objectContaining({ field: 'category', operator: '=', value: NETWORK_VALUES }),
			]);
		});

		it('opens with the ancestors of the checked nodes expanded, and a fully checked branch closed', async () => {
			await page.render(
				<DsFiltersBar
					defaultExpanded
					fields={[categoryField()]}
					defaultValue={conditions(categoryCondition(['bgp', 'switching', 'vlan', 'stp']))}
				/>,
			);

			await chip('Category').getByText('Category', { exact: true }).click();

			await expect.element(categoryTree()).toBeVisible();
			await expect.element(node('BGP')).toBeVisible();
			await expect.element(node('Switching')).toHaveAttribute('aria-checked', 'true');
			await expect.element(node('VLAN')).not.toBeInTheDocument();
			await expect.element(node('Firewall')).not.toBeInTheDocument();
		});

		it('expands to the checked nodes of the value it opens with, not of an earlier open', async () => {
			const field = categoryField();
			const onValueChange = vi.fn();
			const { rerender } = await page.render(
				<DsFiltersBar
					defaultExpanded
					fields={[field]}
					value={emptyFilterDocument}
					onValueChange={onValueChange}
				/>,
			);

			await openFiltersDialog();
			await filtersDialog().getByRole('button', { name: 'Close', exact: true }).click();
			await expect.element(filtersDialog()).not.toBeInTheDocument();

			await rerender(
				<DsFiltersBar
					defaultExpanded
					fields={[field]}
					value={conditions(categoryCondition(['bgp']))}
					onValueChange={onValueChange}
				/>,
			);
			await chip('Category').getByText('Category', { exact: true }).click();

			await expect.element(node('BGP')).toHaveAttribute('aria-checked', 'true');
		});

		it('stores only the checked children of a partly checked parent', async () => {
			const onValueChange = vi.fn();
			await page.render(<ControlledBar fields={[categoryField()]} onValueChange={onValueChange} />);

			await openFiltersDialog();
			await expand('Network infra', 'Routing', 'Switching');
			await node('BGP').click();
			await node('VLAN').click();

			await expect.element(node('Routing')).toHaveAttribute('aria-checked', 'mixed');
			await expect.element(node('Network infra')).toHaveAttribute('aria-checked', 'mixed');

			await button('Save filters').click();

			expect(lastDocument(onValueChange)?.conditions).toEqual([
				expect.objectContaining({
					field: 'category',
					value: ['bgp', 'vlan'],
					options: [
						{ value: 'bgp', label: 'BGP', parent: 'routing' },
						{ value: 'vlan', label: 'VLAN', parent: 'switching' },
					],
				}),
			]);
		});

		it('checks the focused node with Space, and a leaf from a click anywhere on its row', async () => {
			const onValueChange = vi.fn();
			await page.render(<ControlledBar fields={[categoryField()]} onValueChange={onValueChange} />);

			await openFiltersDialog();
			await expand('Security');
			await categoryTree().getByText('Firewall', { exact: true }).click();

			await expect.element(node('Firewall')).toHaveAttribute('aria-checked', 'true');

			await userEvent.keyboard(' ');

			await expect.element(node('Firewall')).toHaveAttribute('aria-checked', 'false');

			await userEvent.keyboard('{Home} ');

			await expect.element(node('Network infra')).toHaveAttribute('aria-checked', 'true');

			await button('Save filters').click();

			expect(lastDocument(onValueChange)?.conditions).toEqual([
				expect.objectContaining({ value: NETWORK_VALUES }),
			]);
		});

		it('shows a value that breaks the value rule as the rule reads it', async () => {
			await page.render(
				<ControlledBar
					fields={[categoryField()]}
					initialValue={conditions(categoryCondition(['bgp', 'ospf']))}
					onValueChange={vi.fn()}
				/>,
			);

			await expect.element(chip('Category').getByText('Routing', { exact: true })).toBeVisible();

			await chip('Category').getByText('Category', { exact: true }).click();
			await expand('Network infra');

			await expect.element(node('Routing')).toHaveAttribute('aria-checked', 'true');
			await expect.element(filtersDialog().getByText('1 selected', { exact: true })).toBeInTheDocument();
		});

		it('adds the parent once its last unchecked child is checked', async () => {
			const onValueChange = vi.fn();
			await page.render(<ControlledBar fields={[categoryField()]} onValueChange={onValueChange} />);

			await openFiltersDialog();
			await expand('Network infra', 'Routing');
			await node('BGP').click();
			await node('OSPF').click();

			await expect.element(node('Routing')).toHaveAttribute('aria-checked', 'true');

			await button('Save filters').click();

			expect(lastDocument(onValueChange)?.conditions).toEqual([
				expect.objectContaining({ value: ['routing', 'bgp', 'ospf'], options: ROUTING_OPTIONS }),
			]);
		});

		it('narrows the tree to the matching branches, expanded, with the match marked in warning color', async () => {
			await page.render(<ControlledBar fields={[categoryField()]} onValueChange={vi.fn()} />);

			await openFiltersDialog();
			await page.getByRole('textbox', { name: 'Search Category' }).fill('vla');

			await expect.element(node('VLAN')).toBeVisible();
			await expect.element(node('Switching')).toBeVisible();
			await expect.element(node('Network infra')).toBeVisible();
			await expect.element(node('Routing')).not.toBeInTheDocument();
			await expect.element(node('STP')).not.toBeInTheDocument();
			await expect.element(node('Security')).not.toBeInTheDocument();

			const match = categoryTree().getByText('VLA', { exact: true });

			const warning = document.createElement('div');
			warning.style.background = 'var(--background-warning)';
			document.body.append(warning);
			const warningColor = getComputedStyle(warning).backgroundColor;
			warning.remove();

			await expect.element(match).toBeVisible();
			expect(match.element().tagName).toBe('MARK');
			expect(getComputedStyle(match.element())).toMatchObject({
				fontWeight: '400',
				backgroundColor: warningColor,
			});
		});

		it('shows "No matches" when the search matches no node', async () => {
			await page.render(<ControlledBar fields={[categoryField()]} onValueChange={vi.fn()} />);

			await openFiltersDialog();
			await page.getByRole('textbox', { name: 'Search Category' }).fill('wireless');

			await expect.element(filtersDialog().getByText('No matches', { exact: true })).toBeVisible();
			await expect.element(categoryTree()).not.toBeInTheDocument();
		});

		it('checks only the shown children of a parent while searching', async () => {
			const onValueChange = vi.fn();
			await page.render(<ControlledBar fields={[categoryField()]} onValueChange={onValueChange} />);

			await openFiltersDialog();
			await page.getByRole('textbox', { name: 'Search Category' }).fill('vlan');
			await node('Switching').click();

			await expect.element(node('VLAN')).toBeChecked();

			await page.getByRole('textbox', { name: 'Search Category' }).fill('');

			await expect.element(node('Switching')).toHaveAttribute('aria-checked', 'mixed');
			await expect.element(node('STP')).not.toBeChecked();

			await button('Save filters').click();

			expect(lastDocument(onValueChange)?.conditions).toEqual([expect.objectContaining({ value: ['vlan'] })]);
		});
	});

	describe('chip and summary', () => {
		it('name only the topmost fully checked nodes', async () => {
			await page.render(
				<DsFiltersBar
					defaultExpanded
					fields={[categoryField()]}
					defaultValue={conditions(
						categoryCondition(['routing', 'bgp', 'ospf', 'vlan', 'security', 'firewall', 'vpn']),
					)}
				/>,
			);

			await expect
				.element(chip('Category').getByText('Routing, VLAN, Security', { exact: true }))
				.toBeVisible();

			await button('Hide filters').click();

			await expect.element(region()).toMatchTextContent('Category: Routing, VLAN, Security;');
		});

		it('names the topmost nodes from the condition snapshot when the tree is not loaded', async () => {
			const server = createServer();
			await page.render(
				<DsFiltersBar
					defaultExpanded
					fields={[categoryField({ nodes: undefined, loadOptions: server.loadOptions })]}
					defaultValue={conditions({
						...categoryCondition(['routing', 'bgp', 'ospf']),
						options: ROUTING_OPTIONS,
					})}
				/>,
			);

			await expect.element(chip('Category').getByText('Routing', { exact: true })).toBeVisible();
			expect(server.loadOptions).not.toHaveBeenCalled();
		});

		it('cuts a long value at 240 px and lists every name in a tooltip', async () => {
			const longNodes = [
				'Wide area network',
				'Data center fabric',
				'Campus access layer',
				'Branch office gateways',
				'Service provider edge',
			].map((label) => ({ value: label.toLowerCase(), label }));
			const names = longNodes.map((item) => item.label).join(', ');

			await page.render(
				<DsFiltersBar
					defaultExpanded
					fields={[categoryField({ nodes: longNodes })]}
					defaultValue={conditions(categoryCondition(longNodes.map((item) => item.value)))}
				/>,
			);

			const value = chip('Category').getByText(names, { exact: true });

			await expect.element(value).toBeVisible();

			const element = value.element() as HTMLElement;

			expect(element.offsetWidth).toBeLessThanOrEqual(240);
			expect(element.scrollWidth).toBeGreaterThan(element.clientWidth);
			expect(getComputedStyle(element).textOverflow).toBe('ellipsis');

			await value.hover();

			await expect.element(page.getByRole('tooltip')).toHaveTextContent(names);
		});
	});

	describe('in the query builder', () => {
		it('shows the tree after the operator in a 320 px area and keeps Save disabled until a node is checked', async () => {
			const onValueChange = vi.fn();
			await page.render(
				<ControlledBar fields={[categoryField()]} defaultView="builder" onValueChange={onValueChange} />,
			);

			await openBuilderValueStep();

			await expect.element(categoryTree()).toBeVisible();
			await expect.element(button('Save query')).toBeDisabled();

			const area = categoryTree().element().closest('[aria-busy]') as HTMLElement;

			expect(area.offsetHeight).toBe(320);
			expect(getComputedStyle(area).overflowY).toBe('auto');

			await expand('Network infra');
			await node('Routing').click();

			await expect.element(button('Save query')).toBeEnabled();

			await button('Save query').click();

			expect(lastDocument(onValueChange)).toEqual(
				conditions({
					kind: 'field',
					id: expect.any(String) as string,
					field: 'category',
					operator: '=',
					value: ['routing', 'bgp', 'ospf'],
					options: ROUTING_OPTIONS,
				}),
			);
			await expect.element(chip('Category').getByText('Routing', { exact: true })).toBeVisible();
		});

		it('narrows the tree with the value search and stores by the same rule', async () => {
			const onValueChange = vi.fn();
			await page.render(
				<ControlledBar fields={[categoryField()]} defaultView="builder" onValueChange={onValueChange} />,
			);

			await openBuilderValueStep();
			await page.getByRole('textbox', { name: 'Search value' }).fill('security');

			await expect.element(node('Security')).toBeVisible();
			await expect.element(node('Network infra')).not.toBeInTheDocument();

			await node('Security').click();
			await button('Save query').click();

			expect(lastDocument(onValueChange)?.conditions).toEqual([
				expect.objectContaining({ field: 'category', value: ['security', 'firewall', 'vpn'] }),
			]);

			await openBuilderValueStep();
			await page.getByRole('textbox', { name: 'Search value' }).fill('wireless');

			await expect.element(builderDialog().getByText('No matches', { exact: true })).toBeVisible();
		});
	});

	describe('with loadOptions', () => {
		it('shows loading, then the loaded tree, and saves with a snapshot the chip names from', async () => {
			const server = createServer();
			const onValueChange = vi.fn();
			await page.render(
				<ControlledBar
					fields={[categoryField({ nodes: undefined, loadOptions: server.loadOptions })]}
					onValueChange={onValueChange}
				/>,
			);

			await button('Add filter').click();

			const first = await server.request(0);

			await expect.element(filtersDialog().getByRole('status')).toHaveTextContent('Loading…');
			expect(first.signal.aborted).toBe(false);

			first.resolve(NODES);

			await expand('Network infra');
			await node('Routing').click();
			await button('Save filters').click();

			expect(lastDocument(onValueChange)?.conditions).toEqual([
				expect.objectContaining({ value: ['routing', 'bgp', 'ospf'], options: ROUTING_OPTIONS }),
			]);
			await expect.element(chip('Category').getByText('Routing', { exact: true })).toBeVisible();
		});

		it('expands the ancestors of the checked nodes once the tree loads', async () => {
			const server = createServer();
			await page.render(
				<DsFiltersBar
					defaultExpanded
					fields={[categoryField({ nodes: undefined, loadOptions: server.loadOptions })]}
					defaultValue={conditions({ ...categoryCondition(['bgp']), options: ROUTING_OPTIONS })}
				/>,
			);

			await chip('Category').getByText('Category', { exact: true }).click();
			await expect.element(filtersDialog()).toBeVisible();
			(await server.request(0)).resolve(NODES);

			await expect.element(node('BGP')).toHaveAttribute('aria-checked', 'true');
			await expect.element(node('VLAN')).not.toBeInTheDocument();
		});

		it('shows the empty state when the tree has no nodes', async () => {
			const server = createServer();
			await page.render(
				<DsFiltersBar
					defaultExpanded
					fields={[categoryField({ nodes: undefined, loadOptions: server.loadOptions })]}
				/>,
			);

			await button('Add filter').click();
			(await server.request(0)).resolve([]);

			await expect.element(filtersDialog().getByRole('status')).toHaveTextContent('No results');
			await expect.element(categoryTree()).not.toBeInTheDocument();
		});

		it('shows the error and loads the tree again from the retry button', async () => {
			const server = createServer();
			await page.render(
				<DsFiltersBar
					defaultExpanded
					fields={[categoryField({ nodes: undefined, loadOptions: server.loadOptions })]}
				/>,
			);

			await button('Add filter').click();
			(await server.request(0)).reject(new Error('Offline'));

			await expect.element(page.getByRole('alert').getByText('Could not load the options')).toBeVisible();

			await button('Try again').click();
			(await server.request(1)).resolve(NODES);

			await expect.element(node('Network infra')).toBeVisible();
			await expect.element(page.getByRole('alert')).not.toBeInTheDocument();
		});

		it('loads the tree in the builder value step', async () => {
			const server = createServer();
			const onValueChange = vi.fn();
			await page.render(
				<ControlledBar
					fields={[categoryField({ nodes: undefined, loadOptions: server.loadOptions })]}
					defaultView="builder"
					onValueChange={onValueChange}
				/>,
			);

			await openBuilderValueStep();

			const first = await server.request(0);

			await expect.element(builderDialog().getByRole('status')).toHaveTextContent('Loading…');
			first.resolve(NODES);

			await node('Security').click();
			await button('Save query').click();

			expect(lastDocument(onValueChange)?.conditions).toEqual([
				expect.objectContaining({
					value: ['security', 'firewall', 'vpn'],
					options: [
						{ value: 'security', label: 'Security' },
						{ value: 'firewall', label: 'Firewall', parent: 'security' },
						{ value: 'vpn', label: 'VPN', parent: 'security' },
					],
				}),
			]);
		});
	});

	describe('with renderOption', () => {
		const renderOption = (option: { label: string }) => <span>{option.label} badge</span>;

		it('draws the dialog tree rows, while the node keeps its label as its name', async () => {
			await page.render(<DsFiltersBar defaultExpanded fields={[categoryField({ renderOption })]} />);

			await openFiltersDialog();

			await expect.element(categoryTree().getByText('Security badge', { exact: true })).toBeVisible();

			await node('Security').click();

			await expect.element(node('Security')).toBeChecked();

			await button('Save filters').click();

			await expect.element(chip('Category').getByText('Security', { exact: true })).toBeVisible();
			await expect.element(chip('Category')).not.toMatchTextContent('badge');
		});

		it('draws the builder tree rows', async () => {
			await page.render(
				<DsFiltersBar defaultExpanded defaultView="builder" fields={[categoryField({ renderOption })]} />,
			);

			await openBuilderValueStep();

			await expect.element(categoryTree().getByText('Network infra badge', { exact: true })).toBeVisible();
			await expect.element(node('Network infra')).toBeVisible();
		});
	});

	describe('with a side tree bound to the same document', () => {
		const sideNode = (name: string) =>
			page.getByRole('region', { name: 'Side tree' }).getByRole('checkbox', { name, exact: true });

		it('updates the bar when the side tree changes, and the side tree when the bar saves', async () => {
			const onValueChange = vi.fn();
			await page.render(<SideTreeHost onValueChange={onValueChange} />);

			await expect.element(chip('Category').getByText('VLAN', { exact: true })).toBeVisible();
			await expect.element(sideNode('VLAN')).toBeChecked();

			await sideNode('STP').click();

			expect(lastDocument(onValueChange)?.conditions).toEqual([
				expect.objectContaining({ value: ['switching', 'vlan', 'stp'] }),
			]);
			await expect.element(chip('Category').getByText('Switching', { exact: true })).toBeVisible();

			await chip('Category').getByText('Category', { exact: true }).click();
			await expand('Network infra');
			await expect.element(node('Switching')).toHaveAttribute('aria-checked', 'true');
			await node('Security').click();
			await button('Save filters').click();

			expect(lastDocument(onValueChange)?.conditions).toEqual([
				expect.objectContaining({ value: ['switching', 'vlan', 'stp', 'security', 'firewall', 'vpn'] }),
			]);
			await expect.element(sideNode('Security')).toBeChecked();
			await expect.element(sideNode('Switching')).toBeChecked();
		});
	});
});
