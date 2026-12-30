import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { page } from 'vitest/browser';
import DsTable from '../ds-table';
import type { Action, DsTableApi } from '../ds-table.types';
import type { ScrollParams } from '../components/ds-table-body-virtualized';
import { BULK_ACTIONS_RESERVED_SPACE } from '../utils/constants';
import { columns, type Person } from '../stories/common/story-data';

const statuses: Person['status'][] = ['single', 'relationship', 'complicated'];

function generateTestData(count: number): Person[] {
	return Array.from({ length: count }, (_, i) => ({
		id: String(i + 1),
		firstName: `First${String(i + 1)}`,
		lastName: `Last${String(i + 1)}`,
		age: 20 + (i % 50),
		visits: i * 10,
		status: statuses[i % statuses.length] ?? 'single',
		progress: i % 100,
	}));
}

const largeData = generateTestData(200);

const CHECKBOX_ROOT_LABEL = 'label[data-scope="checkbox"][data-part="root"]';

describe('DsTable Virtualized', () => {
	it('should show empty state when no data', async () => {
		await page.render(
			<DsTable columns={columns} data={[]} virtualized emptyState={<div>No matching records found</div>} />,
		);

		await expect.element(page.getByText(/no matching records found/i)).toBeVisible();
	});

	it('infers no-data empty state when data is empty and emptyState is omitted', async () => {
		await page.render(<DsTable columns={columns} data={[]} virtualized />);

		await expect.element(page.getByRole('status')).toHaveTextContent('No data to display.');
	});

	it('infers no-matches empty state when filters hide every row', async () => {
		await page.render(
			<DsTable
				columns={columns}
				data={largeData}
				virtualized
				columnFilters={[{ id: 'firstName', value: '__no-match__' }]}
			/>,
		);

		await expect.element(page.getByRole('status')).toHaveTextContent('No matching records found.');
	});

	it('lays out rows that arrive after the first render one below another', async () => {
		const { rerender } = await page.render(
			<div style={{ height: '400px' }}>
				<DsTable columns={columns} data={[]} virtualized />
			</div>,
		);

		await rerender(
			<div style={{ height: '400px' }}>
				<DsTable columns={columns} data={largeData} virtualized />
			</div>,
		);

		await expect.element(page.getByText('First2', { exact: true })).toBeInTheDocument();
		await expect
			.poll(() => {
				const [first, second] = document.querySelectorAll('tbody tr');
				return (second?.getBoundingClientRect().top ?? 0) - (first?.getBoundingClientRect().top ?? 0);
			})
			.toBeGreaterThan(0);
	});

	it('should sort rows, show the sort indicator, and call onSortingChange on header click', async () => {
		const onSortingChange = vi.fn();

		await page.render(
			<div style={{ height: '400px' }}>
				<DsTable columns={columns} data={largeData} virtualized onSortingChange={onSortingChange} />
			</div>,
		);

		const visitsHeader = page.getByText('Visits');
		const firstBodyRow = page.getByRole('row').nth(1);

		await visitsHeader.click();

		await expect.element(firstBodyRow.getByText('First200', { exact: true })).toBeInTheDocument();
		await expect.element(page.getByText('arrow_drop_down')).toBeVisible();
		expect(onSortingChange).toHaveBeenLastCalledWith([{ id: 'visits', desc: true }]);

		await visitsHeader.click();

		await expect.element(firstBodyRow.getByText('First1', { exact: true })).toBeInTheDocument();
		await expect.element(page.getByText('arrow_drop_up')).toBeVisible();
		await expect.element(page.getByText('arrow_drop_down')).not.toBeInTheDocument();
		expect(onSortingChange).toHaveBeenLastCalledWith([{ id: 'visits', desc: false }]);
		expect(onSortingChange).toHaveBeenCalledTimes(2);
	});

	it('should persist selection through scroll', async () => {
		await page.render(
			<div style={{ height: '400px' }}>
				<DsTable columns={columns} data={largeData} virtualized selectable />
			</div>,
		);

		const firstRowRoot = document.querySelector<HTMLLabelElement>(
			`tbody tr:nth-child(1) ${CHECKBOX_ROOT_LABEL}`,
		);
		if (!firstRowRoot) {
			throw new Error('Expected first visible body row checkbox root');
		}

		const firstRowCheckboxInput = page.getByRole('checkbox').nth(1);

		await page.elementLocator(firstRowRoot).click();
		await expect.element(firstRowCheckboxInput).toBeChecked();

		const scrollContainer = document.querySelector('[class*="virtualizedContainer"]');

		if (scrollContainer) {
			scrollContainer.scrollTop = scrollContainer.scrollHeight;
		}

		await expect
			.poll(
				() => {
					const checked = document.querySelectorAll('input[type="checkbox"]:checked');
					return checked.length;
				},
				{ timeout: 2000 },
			)
			.toBe(0);

		if (scrollContainer) {
			scrollContainer.scrollTop = 0;
		}

		await expect.element(firstRowCheckboxInput, { timeout: 2000 }).toBeChecked();
	});

	it('should support expansion with virtualization', async () => {
		await page.render(
			<div style={{ height: '400px' }}>
				<DsTable
					columns={columns}
					data={largeData}
					virtualized
					expandable
					renderExpandedRow={(row) => <div>Expanded: {row.firstName}</div>}
				/>
			</div>,
		);

		await page.getByRole('button', { name: 'Expand row' }).nth(0).click();
		await expect.element(page.getByText('Expanded: First1')).toBeVisible();

		const scrollContainer = document.querySelector('[class*="virtualizedContainer"]');

		if (scrollContainer) {
			scrollContainer.scrollTop = scrollContainer.scrollHeight;
		}

		await expect.element(page.getByText('Expanded: First1'), { timeout: 2000 }).not.toBeInTheDocument();

		if (scrollContainer) {
			scrollContainer.scrollTop = 0;
		}

		await expect.element(page.getByText('Expanded: First1'), { timeout: 2000 }).toBeVisible();
	});

	it('should expand and collapse virtualized rows through the table API', async () => {
		const tableRef: { current: DsTableApi<Person> | null } = { current: null };

		await page.render(
			<div style={{ height: '400px' }}>
				<DsTable
					ref={tableRef}
					columns={columns}
					data={largeData}
					virtualized
					expandable
					renderExpandedRow={(row) => <div>Expanded: {row.firstName}</div>}
				/>
			</div>,
		);

		tableRef.current?.expandRows(['1', '2']);
		await expect.element(page.getByText('Expanded: First1')).toBeVisible();
		await expect.element(page.getByText('Expanded: First2')).toBeVisible();

		tableRef.current?.collapseRow('1');
		await expect.element(page.getByText('Expanded: First1')).not.toBeInTheDocument();
		await expect.element(page.getByText('Expanded: First2')).toBeVisible();

		await page.getByRole('button', { name: 'Collapse row' }).click();
		await expect.element(page.getByText('Expanded: First2')).not.toBeInTheDocument();
		expect(tableRef.current?.getExpandedRowIds()).toEqual([]);
	});

	it('should name the expander per row and expose its state when virtualized', async () => {
		const tableRef: { current: DsTableApi<Person> | null } = { current: null };

		await page.render(
			<div style={{ height: '400px' }}>
				<DsTable
					ref={tableRef}
					columns={columns}
					data={largeData}
					virtualized
					expandable
					renderExpandedRow={(row) => <div>Expanded: {row.firstName}</div>}
					locale={{
						expandRow: (row) => `Expand row ${row.id}`,
						collapseRow: (row) => `Collapse row ${row.id}`,
					}}
				/>
			</div>,
		);

		const expandSecond = page.getByRole('button', { name: 'Expand row 2', exact: true });
		const collapseSecond = page.getByRole('button', { name: 'Collapse row 2', exact: true });

		await expect.element(expandSecond).toHaveAttribute('aria-expanded', 'false');

		await expandSecond.click();
		await expect.element(collapseSecond).toHaveAttribute('aria-expanded', 'true');

		tableRef.current?.collapseAllRows();
		await expect.element(expandSecond).toHaveAttribute('aria-expanded', 'false');
	});

	it('should render expanded content only for expandable rows after expandAllRows when virtualized', async () => {
		const tableRef: { current: DsTableApi<Person> | null } = { current: null };

		await page.render(
			<div style={{ height: '400px' }}>
				<DsTable
					ref={tableRef}
					columns={columns}
					data={largeData}
					virtualized
					expandable={(row) => row.id !== '1'}
					renderExpandedRow={(row) => <div>Expanded: {row.firstName}</div>}
				/>
			</div>,
		);

		tableRef.current?.expandAllRows();

		await expect.element(page.getByText('Expanded: First2')).toBeVisible();
		await expect.element(page.getByText('Expanded: First1')).not.toBeInTheDocument();

		tableRef.current?.collapseAllRows();
		await expect.element(page.getByText('Expanded: First2')).not.toBeInTheDocument();
	});

	describe('with the bulk actions bar', () => {
		const bulkActions: Action<Person>[] = [{ icon: 'delete', label: 'Remove', onClick: () => {} }];

		const getScrollContainer = () => {
			const scrollContainer = document.querySelector('[class*="virtualizedContainer"]');
			if (!scrollContainer) {
				throw new Error('Expected the virtualized scroll container');
			}

			return scrollContainer;
		};

		const scrollToEnd = () => {
			const scrollContainer = getScrollContainer();
			scrollContainer.scrollTop = scrollContainer.scrollHeight;
		};

		it('keeps the last row above the bar at the end of the scroll', async () => {
			await page.render(
				<div style={{ height: '400px' }}>
					<DsTable
						columns={columns}
						data={largeData.slice(0, 50)}
						virtualized
						selectable
						defaultRowSelection={{ '1': true }}
						actions={bulkActions}
					/>
				</div>,
			);

			const toolbar = page.getByRole('toolbar');
			await expect.element(toolbar).toBeVisible();

			await expect
				.poll(() => {
					scrollToEnd();

					const lastRow = page.getByText('First50', { exact: true }).query()?.closest('tr');
					if (!lastRow) {
						return Number.POSITIVE_INFINITY;
					}

					return lastRow.getBoundingClientRect().bottom - toolbar.element().getBoundingClientRect().top;
				})
				.toBeLessThanOrEqual(0);
		});

		it('reports no space left below the content at the end of the scroll', async () => {
			const onScroll = vi.fn<(params: ScrollParams) => void>();

			await page.render(
				<div style={{ height: '400px' }}>
					<DsTable
						columns={columns}
						data={largeData.slice(0, 50)}
						virtualized
						selectable
						defaultRowSelection={{ '1': true }}
						actions={bulkActions}
						onScroll={onScroll}
					/>
				</div>,
			);

			await expect.element(page.getByRole('toolbar')).toBeVisible();

			await expect
				.poll(() => {
					scrollToEnd();
					return Math.round(onScroll.mock.lastCall?.[0].bottomOffset ?? Number.NaN);
				})
				.toBe(0);
		});

		it('still loads more rows when the first page does not fill the table', async () => {
			const onLoadMore = vi.fn();

			await page.render(
				<div style={{ height: '400px' }}>
					<DsTable
						columns={columns}
						data={largeData.slice(0, 3)}
						virtualized
						selectable
						defaultRowSelection={{ '1': true }}
						actions={bulkActions}
						infiniteScroll={{ hasMore: true, isLoadingMore: false, onLoadMore }}
					/>
				</div>,
			);

			await expect.element(page.getByRole('toolbar')).toBeVisible();
			await expect.poll(() => onLoadMore.mock.calls.length).toBeGreaterThan(0);
		});

		it('keeps loading until the rows fill the table with a small threshold', async () => {
			const PAGE_SIZE = 3;

			const Paginated = () => {
				const [count, setCount] = useState(PAGE_SIZE);
				const [isLoadingMore, setIsLoadingMore] = useState(false);

				const loadMore = () => {
					setIsLoadingMore(true);
					setTimeout(() => {
						setCount((current) => current + PAGE_SIZE);
						setIsLoadingMore(false);
					}, 10);
				};

				return (
					<div style={{ height: '400px' }}>
						<DsTable
							columns={columns}
							data={largeData.slice(0, count)}
							virtualized
							selectable
							defaultRowSelection={{ '1': true }}
							actions={bulkActions}
							infiniteScroll={{ hasMore: count < 60, isLoadingMore, onLoadMore: loadMore, thresholdPx: 10 }}
						/>
					</div>
				);
			};

			await page.render(<Paginated />);
			await expect.element(page.getByRole('toolbar')).toBeVisible();

			await expect
				.poll(() => {
					const scrollContainer = getScrollContainer();
					return scrollContainer.scrollHeight - BULK_ACTIONS_RESERVED_SPACE > scrollContainer.clientHeight;
				})
				.toBe(true);
		});
	});
});
