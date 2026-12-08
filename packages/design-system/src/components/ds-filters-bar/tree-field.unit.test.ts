import { describe, expect, it } from 'vitest';
import type { DsFilterTreeNode } from './ds-filters-bar.types';
import {
	filterFilterTree,
	filterTreeCheckedAncestors,
	filterTreeNames,
	filterTreeSnapshot,
	normalizeFilterTreeValue,
	toggleFilterTreeNode,
	topFilterTreeValues,
} from './tree-field';

const CATEGORIES: ReadonlyArray<DsFilterTreeNode> = [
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
		data: { owner: 'security-team' },
		children: [
			{ value: 'firewall', label: 'Firewall' },
			{ value: 'vpn', label: 'VPN' },
		],
	},
	{ value: 'monitoring', label: 'Monitoring' },
];

const PARENTS: Readonly<Record<string, string>> = {
	routing: 'network',
	switching: 'network',
	bgp: 'routing',
	ospf: 'routing',
	vlan: 'switching',
	stp: 'switching',
	firewall: 'security',
	vpn: 'security',
};

describe('normalizeFilterTreeValue', () => {
	it('adds a branch whose leaves are all checked, and its ancestors when they are full too', () => {
		expect(normalizeFilterTreeValue(CATEGORIES, ['ospf', 'bgp'])).toEqual(['routing', 'bgp', 'ospf']);
		expect(normalizeFilterTreeValue(CATEGORIES, ['bgp', 'ospf', 'vlan', 'stp'])).toEqual([
			'network',
			'routing',
			'bgp',
			'ospf',
			'switching',
			'vlan',
			'stp',
		]);
	});

	it('keeps only the checked nodes of a partly checked branch', () => {
		expect(normalizeFilterTreeValue(CATEGORIES, ['network', 'routing', 'bgp'])).toEqual(['bgp']);
	});

	it('drops a branch with no checked leaves', () => {
		expect(normalizeFilterTreeValue(CATEGORIES, ['security'])).toEqual([]);
	});

	it('keeps values the tree does not know, at the end', () => {
		expect(normalizeFilterTreeValue(CATEGORIES, ['retired', 'monitoring', 'retired'])).toEqual([
			'monitoring',
			'retired',
		]);
	});
});

describe('topFilterTreeValues', () => {
	it('keeps the values whose parent is not in the set', () => {
		expect(
			topFilterTreeValues(['routing', 'bgp', 'ospf', 'vlan', 'monitoring'], (value) => PARENTS[value]),
		).toEqual(['routing', 'vlan', 'monitoring']);
	});
});

describe('filterTreeCheckedAncestors', () => {
	it('returns the ancestors of each checked node, without a fully checked branch itself', () => {
		expect(filterTreeCheckedAncestors(CATEGORIES, ['bgp', 'vlan', 'stp'])).toEqual(['routing', 'network']);
	});

	it('returns nothing for top-level and unknown values', () => {
		expect(filterTreeCheckedAncestors(CATEGORIES, ['network', 'removed'])).toEqual([]);
	});
});

describe('filterFilterTree', () => {
	it('returns the tree as it is for an empty query', () => {
		expect(filterFilterTree(CATEGORIES, '  ')).toEqual({ nodes: CATEGORIES, expanded: [] });
	});

	it('keeps the ancestors of a match with only the children that lead to it, ignoring case', () => {
		expect(filterFilterTree(CATEGORIES, 'bg')).toEqual({
			nodes: [
				{
					value: 'network',
					label: 'Network infra',
					children: [{ value: 'routing', label: 'Routing', children: [{ value: 'bgp', label: 'BGP' }] }],
				},
			],
			expanded: ['network', 'routing'],
		});
	});

	it('keeps every descendant of a matching branch', () => {
		const { nodes, expanded } = filterFilterTree(CATEGORIES, 'switch');

		expect(nodes[0]?.children).toEqual([CATEGORIES[0]?.children?.[1]]);
		expect(expanded).toEqual(['network']);
	});

	it('returns no nodes when nothing matches', () => {
		expect(filterFilterTree(CATEGORIES, 'storage').nodes).toEqual([]);
	});
});

describe('filterTreeSnapshot', () => {
	it('keeps each value with its label, data and parent, from the tree first', () => {
		expect(
			filterTreeSnapshot(
				CATEGORIES,
				['security', 'firewall', 'gone', 'missing'],
				[{ value: 'gone', label: 'Gone', parent: 'security' }],
			),
		).toEqual([
			{ value: 'security', label: 'Security', data: { owner: 'security-team' } },
			{ value: 'firewall', label: 'Firewall', parent: 'security' },
			{ value: 'gone', label: 'Gone', parent: 'security' },
		]);
	});
});

describe('filterTreeNames', () => {
	it('names the topmost fully checked nodes', () => {
		expect(filterTreeNames(CATEGORIES, ['routing', 'bgp', 'ospf', 'vlan'])).toEqual(['Routing', 'VLAN']);
	});

	it('names a value that breaks the value rule as the tree shows it', () => {
		expect(filterTreeNames(CATEGORIES, ['bgp', 'ospf'])).toEqual(['Routing']);
	});

	it('takes labels and parents from the snapshot when the tree lacks them', () => {
		expect(
			filterTreeNames(
				[],
				['security', 'firewall', 'vpn', 'unknown'],
				[
					{ value: 'security', label: 'Security' },
					{ value: 'firewall', label: 'Firewall', parent: 'security' },
					{ value: 'vpn', label: 'VPN', parent: 'security' },
				],
			),
		).toEqual(['Security', 'unknown']);
	});
});

describe('toggleFilterTreeNode', () => {
	it('flips a leaf', () => {
		expect(toggleFilterTreeNode(CATEGORIES, ['bgp'], 'ospf')).toEqual(['bgp', 'ospf']);
		expect(toggleFilterTreeNode(CATEGORIES, ['bgp', 'ospf'], 'ospf')).toEqual(['bgp']);
	});

	it('checks every descendant of a branch unless all are checked, then unchecks them', () => {
		expect(toggleFilterTreeNode(CATEGORIES, ['bgp'], 'routing')).toEqual(['bgp', 'ospf']);
		expect(toggleFilterTreeNode(CATEGORIES, ['routing', 'bgp', 'ospf'], 'routing')).toEqual(['routing']);
	});

	it('keeps the value as it is for a node the tree does not know', () => {
		expect(toggleFilterTreeNode(CATEGORIES, ['bgp'], 'unknown')).toEqual(['bgp']);
	});
});
