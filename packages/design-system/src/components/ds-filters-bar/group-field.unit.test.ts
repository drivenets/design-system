import { describe, expect, it } from 'vitest';
import type { DsFilterGroupField, DsFilterGroupPartValue, DsFilterGroupValue } from './ds-filters-bar.types';
import {
	cleanGroupValue,
	defaultGroupValue,
	describeGroupParts,
	groupLoaderDraft,
	groupPartScope,
	groupSnapshot,
	isGroupPartBlocked,
	isGroupSet,
	missingRequiredParts,
	removeGroupPart,
	setGroupPart,
	setGroupPartOperator,
} from './group-field';
import { resolveGroupField } from './resolve-fields';

/**
 * A group value whose parts all use `=`
 */
const eq = (parts: Readonly<Record<string, DsFilterGroupPartValue>>): DsFilterGroupValue =>
	Object.fromEntries(Object.entries(parts).map(([id, value]) => [id, { operator: '=', value }]));

const WORKFLOWS = resolveGroupField({
	id: 'workflows',
	label: 'Embedded workflows',
	type: 'group',
	parts: [
		{
			id: 'depth',
			label: 'Depth',
			type: 'single-select',
			required: true,
			defaultValue: 'direct',
			options: [
				{ value: 'direct', label: 'Direct' },
				{ value: 'all', label: 'All levels' },
			],
		},
		{
			id: 'relationship',
			label: 'Relationship',
			type: 'single-select',
			required: true,
			options: [
				{ value: 'children', label: 'Children' },
				{ value: 'parents', label: 'Parents' },
			],
		},
		{ id: 'uuid', label: 'UUID', type: 'text', operators: ['=', '!=', '~', '!~'] },
		{
			id: 'category',
			label: 'Category',
			type: 'tree',
			nodes: [
				{
					value: 'network',
					label: 'Network',
					children: [
						{ value: 'routing', label: 'Routing' },
						{ value: 'switching', label: 'Switching' },
					],
				},
				{ value: 'security', label: 'Security' },
			],
		},
		{
			id: 'name',
			label: 'Workflow name',
			type: 'single-select',
			dependsOn: 'category',
			loadOptions: () => Promise.resolve([]),
		},
		{
			id: 'version',
			label: 'Version',
			type: 'enum',
			dependsOn: 'name',
			options: [
				{ value: 'v1', label: '1.0' },
				{ value: 'v2', label: '2.0' },
			],
		},
	],
} satisfies DsFilterGroupField);

describe('defaultGroupValue', () => {
	it('holds the default of every part that has one', () => {
		expect(defaultGroupValue(WORKFLOWS)).toEqual(eq({ depth: 'direct' }));
	});
});

describe('setGroupPart', () => {
	const filled = eq({
		depth: 'direct',
		relationship: 'children',
		category: ['security'],
		name: 'backup',
		version: ['v1'],
	});

	it('sets a part and keeps the parts that do not depend on it', () => {
		expect(setGroupPart(WORKFLOWS, filled, 'uuid', 'abc')).toEqual({ ...filled, ...eq({ uuid: 'abc' }) });
	});

	it('clears every part that depends on the changed one, also through another part', () => {
		expect(setGroupPart(WORKFLOWS, filled, 'category', ['routing'])).toEqual(
			eq({ depth: 'direct', relationship: 'children', category: ['routing'] }),
		);
	});

	it('removes a part set to an empty value, with its dependents', () => {
		expect(setGroupPart(WORKFLOWS, filled, 'name', '')).toEqual(
			eq({ depth: 'direct', relationship: 'children', category: ['security'] }),
		);
		expect(setGroupPart(WORKFLOWS, filled, 'version', [])).not.toHaveProperty('version');
	});

	it('keeps the dependents when the value does not change', () => {
		expect(setGroupPart(WORKFLOWS, filled, 'category', ['security'])).toEqual(filled);
	});
});

describe('isGroupPartBlocked', () => {
	it('blocks a part while the part it depends on is empty', () => {
		const [, , , , name] = WORKFLOWS.parts;

		expect(name && isGroupPartBlocked(WORKFLOWS, {}, name)).toBe(true);
		expect(name && isGroupPartBlocked(WORKFLOWS, eq({ category: ['security'] }), name)).toBe(false);
	});
});

describe('missingRequiredParts and isGroupSet', () => {
	it('names the empty required parts', () => {
		expect(missingRequiredParts(WORKFLOWS, eq({ depth: 'direct' })).map((part) => part.id)).toEqual([
			'relationship',
		]);
	});

	it('is set once every required part has a value', () => {
		expect(isGroupSet(WORKFLOWS, eq({ depth: 'direct' }))).toBe(false);
		expect(isGroupSet(WORKFLOWS, eq({ depth: 'direct', relationship: 'children' }))).toBe(true);
	});

	it('is not set while nothing is filled', () => {
		const optional = resolveGroupField({
			id: 'optional',
			label: 'Optional',
			type: 'group',
			parts: [{ id: 'uuid', label: 'UUID', type: 'text' }],
		});

		expect(isGroupSet(optional, {})).toBe(false);
		expect(isGroupSet(optional, eq({ uuid: 'abc' }))).toBe(true);
	});
});

describe('cleanGroupValue', () => {
	it('keeps the filled known parts in schema order, with trimmed text', () => {
		expect(
			cleanGroupValue(
				WORKFLOWS,
				eq({ uuid: '  abc ', stale: 'x', relationship: 'children', depth: 'direct', version: [] }),
			),
		).toEqual(eq({ depth: 'direct', relationship: 'children', uuid: 'abc' }));
		expect(Object.keys(cleanGroupValue(WORKFLOWS, eq({ uuid: 'a', depth: 'direct' })))).toEqual([
			'depth',
			'uuid',
		]);
	});

	it('drops a part whose parent is empty', () => {
		expect(cleanGroupValue(WORKFLOWS, eq({ version: ['v1'] }))).toEqual({});
	});

	it('normalizes a tree part', () => {
		expect(cleanGroupValue(WORKFLOWS, eq({ category: ['routing', 'switching'] }))).toEqual(
			eq({ category: ['network', 'routing', 'switching'] }),
		);
	});
});

describe('groupSnapshot', () => {
	it('keeps the selected options with their part, from the schema, the loaded lists, then the previous snapshot', () => {
		const snapshot = groupSnapshot(
			WORKFLOWS,
			eq({ depth: 'all', category: ['routing'], name: 'backup', version: ['v2', 'v9'] }),
			[{ value: 'v9', label: '9.0', part: 'version' }],
			{ name: [{ value: 'backup', label: 'Backup', data: { id: 7 } }] },
		);

		expect(snapshot).toEqual([
			{ value: 'all', label: 'All levels', part: 'depth' },
			{ value: 'routing', label: 'Routing', parent: 'network', part: 'category' },
			{ value: 'backup', label: 'Backup', data: { id: 7 }, part: 'name' },
			{ value: 'v2', label: '2.0', part: 'version' },
			{ value: 'v9', label: '9.0', part: 'version' },
		]);
	});
});

describe('describeGroupParts', () => {
	it('names every filled part in schema order, from the snapshot for a loaded part', () => {
		const described = describeGroupParts(
			WORKFLOWS,
			eq({
				depth: 'direct',
				relationship: 'children',
				uuid: 'abc',
				category: ['routing', 'switching'],
				name: 'backup',
			}),
			[{ value: 'backup', label: 'Backup', part: 'name' }],
		);

		expect(described.map(({ part, names }) => [part.label, names])).toEqual([
			['Depth', ['Direct']],
			['Relationship', ['Children']],
			['UUID', ['abc']],
			['Category', ['Network']],
			['Workflow name', ['Backup']],
		]);
	});

	it('shows a value no option names as it is', () => {
		expect(
			describeGroupParts(WORKFLOWS, eq({ category: ['security'], name: 'gone', stale: 'x' }), []).map(
				({ names }) => names,
			),
		).toEqual([['Security'], ['gone']]);
	});
});

describe('groupLoaderDraft', () => {
	it('puts the edited group condition in place, without the part and its dependents', () => {
		const draft = groupLoaderDraft(
			{
				conditions: [
					{ kind: 'search', id: 's', text: 'abc' },
					{ kind: 'field', id: 'g', field: 'workflows', operator: '=', value: eq({ depth: 'all' }) },
					{ kind: 'field', id: 'x', field: 'status', operator: '=', value: ['up'] },
				],
			},
			WORKFLOWS,
			'g',
			eq({ depth: 'direct', category: ['security'], name: 'backup', version: ['v1'] }),
			'name',
		);

		expect(draft.conditions).toEqual([
			{ kind: 'search', id: 's', text: 'abc' },
			{
				kind: 'field',
				id: 'g',
				field: 'workflows',
				operator: '=',
				value: eq({ depth: 'direct', category: ['security'] }),
			},
			{ kind: 'field', id: 'x', field: 'status', operator: '=', value: ['up'] },
		]);
	});

	it('keeps another condition on the same group and adds the edited one last', () => {
		const other = { kind: 'field' as const, id: 'g1', field: 'workflows', operator: '=' as const, value: {} };
		const draft = groupLoaderDraft({ conditions: [other] }, WORKFLOWS, 'g2', eq({ depth: 'all' }), 'uuid');

		expect(draft.conditions).toEqual([other, { ...other, id: 'g2', value: eq({ depth: 'all' }) }]);
	});
});

describe('groupPartScope', () => {
	it('changes with the values of the parts a part depends on only', () => {
		const version = WORKFLOWS.parts.find((part) => part.id === 'version');
		const scope = (value: Record<string, string | string[]>) =>
			version && groupPartScope(WORKFLOWS, version, eq(value));

		expect(scope({ category: ['a'], name: 'x' })).toBe(scope({ category: ['a'], name: 'x', uuid: 'u' }));
		expect(scope({ category: ['a'], name: 'x' })).not.toBe(scope({ category: ['a'], name: 'y' }));
		expect(scope({ category: ['a'], name: 'x' })).not.toBe(scope({ category: ['b'], name: 'x' }));
	});
});

describe('part operators', () => {
	const uuid = WORKFLOWS.parts.find((part) => part.id === 'uuid');
	const filled = eq({ depth: 'direct', category: ['security'], name: 'backup' });

	it('offers only = for a part that lists no operators', () => {
		expect(WORKFLOWS.parts.find((part) => part.id === 'depth')?.operators.map((item) => item.value)).toEqual([
			'=',
		]);
		expect(uuid?.operators.map((item) => item.value)).toEqual(['=', '!=', '~', '!~']);
	});

	it('sets the operator and keeps the value', () => {
		const value = setGroupPart(WORKFLOWS, {}, 'uuid', 'abc');

		expect(setGroupPartOperator(WORKFLOWS, value, 'uuid', '~')).toEqual({
			uuid: { operator: '~', value: 'abc' },
		});
	});

	it('keeps an operator picked before the value, and keeps it when the value changes', () => {
		const picked = setGroupPartOperator(WORKFLOWS, {}, 'uuid', '!~');

		expect(picked).toEqual({ uuid: { operator: '!~', value: '' } });
		expect(isGroupSet(WORKFLOWS, picked)).toBe(false);
		expect(setGroupPart(WORKFLOWS, picked, 'uuid', 'abc')).toEqual({
			uuid: { operator: '!~', value: 'abc' },
		});
	});

	it('drops an empty part on its first operator', () => {
		const picked = setGroupPartOperator(WORKFLOWS, {}, 'uuid', '~');

		expect(setGroupPartOperator(WORKFLOWS, picked, 'uuid', '=')).toEqual({});
	});

	it('clears the dependents when a filled part changes its operator', () => {
		expect(setGroupPartOperator(WORKFLOWS, filled, 'category', '!=')).toEqual({
			depth: { operator: '=', value: 'direct' },
			category: { operator: '!=', value: ['security'] },
		});
	});

	it('removes a part with its operator and its dependents', () => {
		expect(removeGroupPart(WORKFLOWS, filled, 'category')).toEqual(eq({ depth: 'direct' }));
	});

	it('stores only filled parts, and an operator the part does not offer as its first', () => {
		expect(
			cleanGroupValue(WORKFLOWS, {
				uuid: { operator: '!~', value: ' abc ' },
				depth: { operator: '~', value: 'direct' },
				relationship: { operator: '!=', value: '' },
			}),
		).toEqual({ depth: { operator: '=', value: 'direct' }, uuid: { operator: '!~', value: 'abc' } });
	});

	it('describes each part with its operator', () => {
		expect(
			describeGroupParts(WORKFLOWS, { uuid: { operator: '!~', value: 'abc' } }).map(
				({ part, operator, names }) => [part.id, operator.symbol, names],
			),
		).toEqual([['uuid', 'does not contain', ['abc']]]);
	});

	it('loads the dependents again when a part they depend on changes its operator', () => {
		const version = WORKFLOWS.parts.find((part) => part.id === 'version');

		expect(version && groupPartScope(WORKFLOWS, version, filled)).not.toBe(
			version && groupPartScope(WORKFLOWS, version, { ...filled, name: { operator: '!=', value: 'backup' } }),
		);
	});
});
