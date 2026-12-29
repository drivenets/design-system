import type { ComponentProps } from 'react';
import type { SortingState } from '@tanstack/react-table';
import { describe, expect, it, vi } from 'vitest';
import { page } from 'vitest/browser';
import DsTable from '../ds-table';
import type { DsTableApi } from '../ds-table.types';
import { columns, defaultData, type Person } from '../stories/common/story-data';

const SORT_ASCENDING_ICON = 'arrow_drop_up';
const SORT_DESCENDING_ICON = 'arrow_drop_down';

const AGE_DESCENDING: SortingState = [{ id: 'age', desc: true }];
const AGE_ASCENDING: SortingState = [{ id: 'age', desc: false }];

const UNSORTED_FIRST_NAME = 'Tanner';
const AGE_DESCENDING_FIRST_NAME = 'David';
const AGE_ASCENDING_FIRST_NAME = 'Peter';

const firstDataRow = () => page.getByRole('row').nth(1);

const getHeaderWidth = (columnId: string) =>
	document.querySelector(`[data-column-id="${columnId}"]`)?.getBoundingClientRect().width ?? 0;

describe('DsTable initialSorting', () => {
	it('should start sorted and continue the header click cycle from the seeded direction', async () => {
		await page.render(<DsTable columns={columns} data={defaultData} initialSorting={AGE_DESCENDING} />);

		await expect.element(firstDataRow()).toMatchTextContent(AGE_DESCENDING_FIRST_NAME);
		await expect.element(page.getByText(SORT_DESCENDING_ICON)).toBeVisible();

		await page.getByText('Age').click();

		await expect.element(firstDataRow()).toMatchTextContent(AGE_ASCENDING_FIRST_NAME);
		await expect.element(page.getByText(SORT_ASCENDING_ICON)).toBeVisible();
		await expect.element(page.getByText(SORT_DESCENDING_ICON)).not.toBeInTheDocument();
	});

	it('should not call onSortingChange on mount', async () => {
		const onSortingChange = vi.fn();

		await page.render(
			<DsTable
				columns={columns}
				data={defaultData}
				initialSorting={AGE_DESCENDING}
				onSortingChange={onSortingChange}
			/>,
		);

		await expect.element(firstDataRow()).toMatchTextContent(AGE_DESCENDING_FIRST_NAME);
		expect(onSortingChange).not.toHaveBeenCalled();
	});

	it('should call onSortingChange when the user changes a seeded sort', async () => {
		const onSortingChange = vi.fn();

		await page.render(
			<DsTable
				columns={columns}
				data={defaultData}
				initialSorting={AGE_DESCENDING}
				onSortingChange={onSortingChange}
			/>,
		);

		await page.getByText('First Name').click();

		expect(onSortingChange).toHaveBeenCalledExactlyOnceWith([{ id: 'firstName', desc: false }]);
	});

	it('should ignore later changes to initialSorting', async () => {
		const { rerender } = await page.render(
			<DsTable columns={columns} data={defaultData} initialSorting={AGE_DESCENDING} />,
		);

		await rerender(<DsTable columns={columns} data={defaultData} initialSorting={AGE_ASCENDING} />);

		await expect.element(firstDataRow()).toMatchTextContent(AGE_DESCENDING_FIRST_NAME);
		await expect.element(page.getByText(SORT_DESCENDING_ICON)).toBeVisible();
	});

	it('should render unsorted when initialSorting names a column that does not exist', async () => {
		await page.render(
			<DsTable columns={columns} data={defaultData} initialSorting={[{ id: 'missing', desc: true }]} />,
		);

		await expect.element(firstDataRow()).toMatchTextContent(UNSORTED_FIRST_NAME);
		await expect.element(page.getByText(SORT_DESCENDING_ICON)).not.toBeInTheDocument();
		await expect.element(page.getByText(SORT_ASCENDING_ICON)).not.toBeInTheDocument();
	});

	it('should start sorted in a virtualized table', async () => {
		await page.render(
			<div style={{ height: '400px' }}>
				<DsTable columns={columns} data={defaultData} virtualized initialSorting={AGE_DESCENDING} />
			</div>,
		);

		await expect.element(firstDataRow()).toMatchTextContent(AGE_DESCENDING_FIRST_NAME);
		await expect.element(page.getByText(SORT_DESCENDING_ICON)).toBeVisible();
	});

	it('should keep the columnSizing seed when resizableColumns is on', async () => {
		await page.render(
			<DsTable
				columns={columns}
				data={defaultData}
				resizableColumns
				columnSizing={{ firstName: 260 }}
				initialSorting={AGE_DESCENDING}
			/>,
		);

		await expect.element(firstDataRow()).toMatchTextContent(AGE_DESCENDING_FIRST_NAME);
		await expect.poll(() => Math.round(getHeaderWidth('firstName'))).toBe(260);
	});
});

describe('DsTable sorting ref API', () => {
	const renderWithRef = async (props: Partial<ComponentProps<typeof DsTable<Person, unknown>>> = {}) => {
		const tableRef: { current: DsTableApi<Person> | null } = { current: null };

		await page.render(<DsTable columns={columns} data={defaultData} ref={tableRef} {...props} />);

		return () => {
			if (!tableRef.current) {
				throw new Error('DsTable did not set its ref');
			}

			return tableRef.current;
		};
	};

	it('should sort the rows and show the indicator when setSorting is called', async () => {
		const tableApi = await renderWithRef();

		await expect.element(firstDataRow()).toMatchTextContent(UNSORTED_FIRST_NAME);

		tableApi().setSorting(AGE_DESCENDING);

		await expect.element(firstDataRow()).toMatchTextContent(AGE_DESCENDING_FIRST_NAME);
		await expect.element(page.getByText(SORT_DESCENDING_ICON)).toBeVisible();
	});

	it('should call onSortingChange once with the new sort when setSorting is called', async () => {
		const onSortingChange = vi.fn();
		const tableApi = await renderWithRef({ onSortingChange });

		tableApi().setSorting(AGE_DESCENDING);

		await expect.element(firstDataRow()).toMatchTextContent(AGE_DESCENDING_FIRST_NAME);
		expect(onSortingChange).toHaveBeenCalledExactlyOnceWith(AGE_DESCENDING);
	});

	it('should clear the sort when setSorting is called with an empty array', async () => {
		const tableApi = await renderWithRef({ initialSorting: AGE_DESCENDING });

		await expect.element(firstDataRow()).toMatchTextContent(AGE_DESCENDING_FIRST_NAME);

		tableApi().setSorting([]);

		await expect.element(firstDataRow()).toMatchTextContent(UNSORTED_FIRST_NAME);
		await expect.element(page.getByText(SORT_DESCENDING_ICON)).not.toBeInTheDocument();
	});

	it('should continue the header click cycle from a sort applied with setSorting', async () => {
		const tableApi = await renderWithRef();

		tableApi().setSorting(AGE_ASCENDING);
		await expect.element(firstDataRow()).toMatchTextContent(AGE_ASCENDING_FIRST_NAME);

		await page.getByText('Age').click();

		await expect.element(firstDataRow()).toMatchTextContent(UNSORTED_FIRST_NAME);
		await expect.element(page.getByText(SORT_ASCENDING_ICON)).not.toBeInTheDocument();
		await expect.element(page.getByText(SORT_DESCENDING_ICON)).not.toBeInTheDocument();
	});

	it('should return the current sort from getSorting', async () => {
		const tableApi = await renderWithRef();

		expect(tableApi().getSorting()).toEqual([]);

		await page.getByText('First Name').click();
		await expect.element(firstDataRow()).toMatchTextContent('Daniel');
		expect(tableApi().getSorting()).toEqual([{ id: 'firstName', desc: false }]);

		tableApi().setSorting(AGE_DESCENDING);
		await expect.element(firstDataRow()).toMatchTextContent(AGE_DESCENDING_FIRST_NAME);
		expect(tableApi().getSorting()).toEqual(AGE_DESCENDING);
	});

	it('should return the seeded sort from getSorting', async () => {
		const tableApi = await renderWithRef({ initialSorting: AGE_DESCENDING });

		expect(tableApi().getSorting()).toEqual(AGE_DESCENDING);
	});
});

describe('DsTable enableSortingRemoval', () => {
	it.each([
		{ layout: 'regular', virtualized: false },
		{ layout: 'virtualized', virtualized: true },
	])('should only alternate directions in a $layout table when it is false', async ({ virtualized }) => {
		const onSortingChange = vi.fn();

		await page.render(
			<div style={{ height: '400px' }}>
				<DsTable
					columns={columns}
					data={defaultData}
					virtualized={virtualized}
					initialSorting={AGE_DESCENDING}
					enableSortingRemoval={false}
					onSortingChange={onSortingChange}
				/>
			</div>,
		);

		await expect.element(firstDataRow()).toMatchTextContent(AGE_DESCENDING_FIRST_NAME);

		await page.getByText('Age').click();
		await expect.element(firstDataRow()).toMatchTextContent(AGE_ASCENDING_FIRST_NAME);

		await page.getByText('Age').click();
		await expect.element(firstDataRow()).toMatchTextContent(AGE_DESCENDING_FIRST_NAME);
		await expect.element(page.getByText(SORT_DESCENDING_ICON)).toBeVisible();

		await page.getByText('Age').click();
		await expect.element(firstDataRow()).toMatchTextContent(AGE_ASCENDING_FIRST_NAME);

		expect(onSortingChange.mock.calls).toEqual([[AGE_ASCENDING], [AGE_DESCENDING], [AGE_ASCENDING]]);
	});

	it('should keep a sort when the user moves to another header and it is false', async () => {
		const onSortingChange = vi.fn();

		await page.render(
			<DsTable
				columns={columns}
				data={defaultData}
				initialSorting={AGE_DESCENDING}
				enableSortingRemoval={false}
				onSortingChange={onSortingChange}
			/>,
		);

		await page.getByText('First Name').click();
		await expect.element(page.getByText(SORT_ASCENDING_ICON)).toBeVisible();

		await page.getByText('First Name').click();
		await expect.element(page.getByText(SORT_DESCENDING_ICON)).toBeVisible();

		await page.getByText('First Name').click();
		await expect.element(page.getByText(SORT_ASCENDING_ICON)).toBeVisible();

		expect(onSortingChange.mock.calls).toEqual([
			[[{ id: 'firstName', desc: false }]],
			[[{ id: 'firstName', desc: true }]],
			[[{ id: 'firstName', desc: false }]],
		]);
	});

	it('should clear the sort after the second direction by default', async () => {
		const onSortingChange = vi.fn();

		await page.render(
			<DsTable
				columns={columns}
				data={defaultData}
				initialSorting={AGE_DESCENDING}
				onSortingChange={onSortingChange}
			/>,
		);

		await page.getByText('Age').click();
		await expect.element(firstDataRow()).toMatchTextContent(AGE_ASCENDING_FIRST_NAME);

		await page.getByText('Age').click();
		await expect.element(firstDataRow()).toMatchTextContent(UNSORTED_FIRST_NAME);

		await page.getByText('Age').click();
		await expect.element(firstDataRow()).toMatchTextContent(AGE_DESCENDING_FIRST_NAME);

		expect(onSortingChange.mock.calls).toEqual([[AGE_ASCENDING], [[]], [AGE_DESCENDING]]);
	});

	it('should still clear the sort with setSorting when it is false', async () => {
		const tableRef: { current: DsTableApi<Person> | null } = { current: null };

		await page.render(
			<DsTable
				columns={columns}
				data={defaultData}
				ref={tableRef}
				initialSorting={AGE_DESCENDING}
				enableSortingRemoval={false}
			/>,
		);

		await expect.element(firstDataRow()).toMatchTextContent(AGE_DESCENDING_FIRST_NAME);

		tableRef.current?.setSorting([]);

		await expect.element(firstDataRow()).toMatchTextContent(UNSORTED_FIRST_NAME);
		await expect.element(page.getByText(SORT_DESCENDING_ICON)).not.toBeInTheDocument();
	});
});
