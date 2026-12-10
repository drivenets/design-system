import { describe, expect, it, vi } from 'vitest';
import { createTableApi } from './table-api';
import type { DsTableInstance } from '../ds-table-features';

type Person = { id: string; name: string };

const alice: Person = { id: 'a', name: 'Alice' };
const bob: Person = { id: 'b', name: 'Bob' };

const createMockTable = () => {
	const toggleSelected = vi.fn();
	const toggleExpanded = vi.fn();
	const toggleAllRowsSelected = vi.fn();
	const toggleAllRowsExpanded = vi.fn();
	const setRowSelection = vi.fn();
	const setExpanded = vi.fn();
	const getRow = vi.fn(() => ({ toggleSelected, toggleExpanded }));
	const getFilteredSelectedRowModel = vi.fn(() => ({
		rows: [{ original: alice }, { original: bob }],
	}));

	const table = {
		getRow,
		toggleAllRowsSelected,
		toggleAllRowsExpanded,
		setRowSelection,
		setExpanded,
		getFilteredSelectedRowModel,
	} as unknown as DsTableInstance<Person>;

	return {
		table,
		toggleSelected,
		toggleExpanded,
		toggleAllRowsSelected,
		toggleAllRowsExpanded,
		setRowSelection,
		setExpanded,
		getRow,
	};
};

describe('createTableApi', () => {
	it('maps selection methods onto the table instance', () => {
		const mock = createMockTable();
		const api = createTableApi(mock.table);

		api.selectRow('a');
		api.deselectRow('b');
		api.selectAllRows();
		api.deselectAllRows();
		api.selectRows(['a', 'b']);

		expect(mock.getRow).toHaveBeenCalledWith('a');
		expect(mock.getRow).toHaveBeenCalledWith('b');
		expect(mock.toggleSelected).toHaveBeenCalledWith(true);
		expect(mock.toggleSelected).toHaveBeenCalledWith(false);
		expect(mock.toggleAllRowsSelected).toHaveBeenCalledWith(true);
		expect(mock.toggleAllRowsSelected).toHaveBeenCalledWith(false);
		expect(mock.setRowSelection).toHaveBeenCalledWith({ a: true, b: true });
		expect(api.getSelectedRows()).toEqual([alice, bob]);
	});

	it('maps expand methods onto the table instance', () => {
		const mock = createMockTable();
		const api = createTableApi(mock.table);

		api.expandRow('a');
		api.collapseRow('b');
		api.expandAllRows();
		api.collapseAllRows();
		api.expandRows(['a', 'b']);

		expect(mock.getRow).toHaveBeenCalledWith('a');
		expect(mock.getRow).toHaveBeenCalledWith('b');
		expect(mock.toggleExpanded).toHaveBeenCalledWith(true);
		expect(mock.toggleExpanded).toHaveBeenCalledWith(false);
		expect(mock.toggleAllRowsExpanded).toHaveBeenCalledWith(true);
		expect(mock.toggleAllRowsExpanded).toHaveBeenCalledWith(false);
		expect(mock.setExpanded).toHaveBeenCalledWith({ a: true, b: true });
	});

	it('returns the ids of rows that can expand and are expanded', () => {
		const createRow = (id: string, canExpand: boolean, isExpanded: boolean) => ({
			id,
			getCanExpand: () => canExpand,
			getIsExpanded: () => isExpanded,
		});

		const table = {
			getCoreRowModel: () => ({
				flatRows: [
					createRow('a', true, true),
					createRow('b', true, false),
					createRow('c', false, true),
					createRow('d', true, true),
				],
			}),
		} as unknown as DsTableInstance<Person>;

		expect(createTableApi(table).getExpandedRowIds()).toEqual(['a', 'd']);
	});

	it('maps sorting methods onto the table instance', () => {
		const sorting = [{ id: 'name', desc: true }];
		const setSorting = vi.fn();
		const table = {
			setSorting,
			atoms: { sorting: { get: () => sorting } },
		} as unknown as DsTableInstance<Person>;
		const api = createTableApi(table);

		api.setSorting(sorting);

		expect(setSorting).toHaveBeenCalledWith(sorting);
		expect(api.getSorting()).toEqual(sorting);
	});
});
