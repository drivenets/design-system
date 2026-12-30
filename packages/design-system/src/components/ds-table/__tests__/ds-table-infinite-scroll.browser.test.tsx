import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { page } from 'vitest/browser';
import DsTable from '../ds-table';
import { columns, type Person } from '../stories/common/story-data';
import { type DsColumnDef } from '../ds-table-features';
import type { InfiniteScrollConfig } from '../components/ds-table-body-virtualized';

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

const getScrollContainer = (): HTMLElement => {
	const el = document.querySelector<HTMLElement>('[class*="virtualizedContainer"]');
	if (!el) {
		throw new Error('Expected virtualized scroll container');
	}
	return el;
};

describe('DsTable infinite scroll', () => {
	it('calls onLoadMore when scrolled within thresholdPx of bottom', async () => {
		const onLoadMore = vi.fn();
		const tallData = generateTestData(200);

		await page.render(
			<div style={{ height: '400px' }}>
				<DsTable
					columns={columns}
					data={tallData}
					virtualized
					infiniteScroll={{
						hasMore: true,
						isLoadingMore: false,
						onLoadMore,
						thresholdPx: 200,
						autoFill: false,
					}}
				/>
			</div>,
		);

		const container = getScrollContainer();
		container.scrollTop = container.scrollHeight - container.clientHeight - 100;

		await expect.poll(() => onLoadMore.mock.calls.length, { timeout: 2000 }).toBeGreaterThan(0);
	});

	it('does not call onLoadMore when hasMore is false', async () => {
		const onLoadMore = vi.fn();
		const tallData = generateTestData(200);

		await page.render(
			<div style={{ height: '400px' }}>
				<DsTable
					columns={columns}
					data={tallData}
					virtualized
					infiniteScroll={{
						hasMore: false,
						isLoadingMore: false,
						onLoadMore,
						thresholdPx: 200,
						autoFill: false,
					}}
				/>
			</div>,
		);

		const container = getScrollContainer();
		container.scrollTop = container.scrollHeight;

		await new Promise((resolve) => setTimeout(resolve, 200));
		expect(onLoadMore).not.toHaveBeenCalled();
	});

	it('does not call onLoadMore while isLoadingMore is true', async () => {
		const onLoadMore = vi.fn();
		const tallData = generateTestData(200);

		await page.render(
			<div style={{ height: '400px' }}>
				<DsTable
					columns={columns}
					data={tallData}
					virtualized
					infiniteScroll={{
						hasMore: true,
						isLoadingMore: true,
						onLoadMore,
						thresholdPx: 200,
						autoFill: false,
					}}
				/>
			</div>,
		);

		const container = getScrollContainer();
		container.scrollTop = container.scrollHeight;

		await new Promise((resolve) => setTimeout(resolve, 200));
		expect(onLoadMore).not.toHaveBeenCalled();
	});

	it('autoFill triggers onLoadMore on mount when content does not fill the viewport', async () => {
		const onLoadMore = vi.fn();
		const shortData = generateTestData(3);

		await page.render(
			<div style={{ height: '800px' }}>
				<DsTable
					columns={columns}
					data={shortData}
					virtualized
					infiniteScroll={{
						hasMore: true,
						isLoadingMore: false,
						onLoadMore,
						autoFill: true,
					}}
				/>
			</div>,
		);

		await expect.poll(() => onLoadMore.mock.calls.length, { timeout: 2000 }).toBeGreaterThan(0);
	});

	it('autoFill=false does NOT trigger onLoadMore on mount when content is short', async () => {
		const onLoadMore = vi.fn();
		const shortData = generateTestData(3);

		await page.render(
			<div style={{ height: '800px' }}>
				<DsTable
					columns={columns}
					data={shortData}
					virtualized
					infiniteScroll={{
						hasMore: true,
						isLoadingMore: false,
						onLoadMore,
						autoFill: false,
					}}
				/>
			</div>,
		);

		await new Promise((resolve) => setTimeout(resolve, 200));
		expect(onLoadMore).not.toHaveBeenCalled();
	});

	it('autoFill requests again when other rows replace the same number of rows', async () => {
		const onLoadMore = vi.fn();
		const renderTable = (data: Person[]) => (
			<div style={{ height: '800px' }}>
				<DsTable columns={columns} data={data} virtualized infiniteScroll={{ hasMore: true, onLoadMore }} />
			</div>
		);
		const allRows = generateTestData(6);

		const { rerender } = await page.render(renderTable(allRows.slice(0, 3)));
		await expect.poll(() => onLoadMore.mock.calls.length).toBeGreaterThan(0);

		onLoadMore.mockClear();
		await rerender(renderTable(allRows.slice(0, 3)));
		await expect.element(page.getByText('First3')).toBeVisible();
		expect(onLoadMore).not.toHaveBeenCalled();

		await rerender(renderTable(allRows.slice(3)));
		await expect.element(page.getByText('First6')).toBeVisible();
		await expect.poll(() => onLoadMore.mock.calls.length).toBeGreaterThan(0);
	});
});

const getBody = (): HTMLElement => {
	const el = document.querySelector<HTMLElement>('tbody');
	if (!el) {
		throw new Error('Expected table body');
	}
	return el;
};

// The loading row is hidden from the accessibility tree, so roles cannot find it.
const getLoadingRows = () =>
	Array.from(document.querySelectorAll<HTMLElement>('tbody > tr[aria-hidden="true"]'));

const getLoadingRow = (): HTMLElement => {
	const [row] = getLoadingRows();
	if (!row) {
		throw new Error('Expected a loading row');
	}
	return row;
};

const createInfiniteScroll = (config: Partial<InfiniteScrollConfig> = {}): InfiniteScrollConfig => ({
	hasMore: true,
	isLoadingMore: true,
	onLoadMore: vi.fn(),
	...config,
});

describe('DsTable infinite scroll loading row', () => {
	it('shows one loading row below the last data row and removes it when the page arrives', async () => {
		const renderTable = (count: number, isLoadingMore: boolean) => (
			<div style={{ height: '600px' }}>
				<DsTable
					columns={columns}
					data={generateTestData(count)}
					virtualized
					infiniteScroll={createInfiniteScroll({ isLoadingMore, autoFill: false })}
				/>
			</div>
		);

		const { rerender } = await page.render(renderTable(3, false));
		await expect.element(page.getByText('First3')).toBeVisible();
		expect(getLoadingRows()).toHaveLength(0);

		await rerender(renderTable(3, true));
		await expect.poll(() => getLoadingRows().length).toBe(1);
		await expect
			.poll(() => {
				const lastRow = page.getByRole('row').last().element();
				return Math.round(
					getLoadingRow().getBoundingClientRect().top - lastRow.getBoundingClientRect().bottom,
				);
			})
			.toBe(0);

		await rerender(renderTable(6, false));
		await expect.element(page.getByText('First6')).toBeVisible();
		expect(getLoadingRows()).toHaveLength(0);
	});

	it('lets the user scroll the loading row fully into view', async () => {
		await page.render(
			<div style={{ height: '400px' }}>
				<DsTable
					columns={columns}
					data={generateTestData(200)}
					virtualized
					infiniteScroll={createInfiniteScroll()}
				/>
			</div>,
		);

		const container = getScrollContainer();
		container.scrollTop = container.scrollHeight;

		await expect.poll(() => getLoadingRows().length).toBe(1);
		await expect
			.poll(() => {
				container.scrollTop = container.scrollHeight;
				const { top, bottom } = getLoadingRow().getBoundingClientRect();
				const bounds = container.getBoundingClientRect();
				return top > bounds.top && bottom <= bounds.bottom + 1;
			})
			.toBe(true);
	});

	it.each([
		['hasMore is false', { infiniteScroll: createInfiniteScroll({ hasMore: false }) }],
		['infiniteScroll is not set', {}],
		['the whole table is loading', { infiniteScroll: createInfiniteScroll(), loading: true }],
	])('does not show the loading row when %s', async (_name, props) => {
		await page.render(
			<div style={{ height: '600px' }}>
				<DsTable columns={columns} data={generateTestData(3)} virtualized {...props} />
			</div>,
		);

		await expect.poll(() => page.getByRole('row').all().length).toBeGreaterThan(1);
		expect(getLoadingRows()).toHaveLength(0);
	});

	it('shows the loading row in place of the empty state while the first rows load', async () => {
		const renderTable = (isLoadingMore: boolean) => (
			<div style={{ height: '600px' }}>
				<DsTable
					columns={columns}
					data={[]}
					virtualized
					emptyState="Nothing here"
					infiniteScroll={createInfiniteScroll({ isLoadingMore })}
				/>
			</div>
		);

		const { rerender } = await page.render(renderTable(true));
		await expect.poll(() => getLoadingRows().length).toBe(1);
		await expect.element(page.getByText('Nothing here')).not.toBeInTheDocument();

		await rerender(renderTable(false));
		await expect.element(page.getByText('Nothing here')).toBeVisible();
		expect(getLoadingRows()).toHaveLength(0);
	});

	it('marks the body as busy and keeps the loading row out of the rows', async () => {
		const renderTable = (isLoadingMore: boolean) => (
			<div style={{ height: '600px' }}>
				<DsTable
					columns={columns}
					data={generateTestData(3)}
					virtualized
					infiniteScroll={createInfiniteScroll({ isLoadingMore, autoFill: false })}
				/>
			</div>
		);

		const { rerender } = await page.render(renderTable(true));
		await expect.poll(() => getLoadingRows().length).toBe(1);
		expect(getBody().getAttribute('aria-busy')).toBe('true');
		expect(page.getByRole('row').all()).toHaveLength(4);

		await rerender(renderTable(false));
		await expect.poll(() => getBody().hasAttribute('aria-busy')).toBe(false);
	});

	it('renders a custom loadingCell only in the loading row', async () => {
		const customColumns: DsColumnDef<Person>[] = columns.map((column, index) =>
			index === 0
				? Object.assign({}, column, { loadingCell: () => <span data-testid="custom-loading-cell" /> })
				: column,
		);

		await page.render(
			<div style={{ height: '600px' }}>
				<DsTable
					columns={customColumns}
					data={generateTestData(3)}
					virtualized
					infiniteScroll={createInfiniteScroll()}
				/>
			</div>,
		);

		await expect.poll(() => getLoadingRows().length).toBe(1);
		expect(document.querySelectorAll('[data-testid="custom-loading-cell"]')).toHaveLength(1);
		expect(getLoadingRow().querySelectorAll('[data-testid="custom-loading-cell"]')).toHaveLength(1);
		expect(getLoadingRow().querySelectorAll('td [aria-hidden="true"]')).toHaveLength(columns.length - 1);
	});

	it('keeps the same skeleton elements across re-renders', async () => {
		const renderTable = () => (
			<div style={{ height: '600px' }}>
				<DsTable
					columns={columns}
					data={generateTestData(3)}
					virtualized
					infiniteScroll={createInfiniteScroll()}
				/>
			</div>
		);
		const getSkeletons = () => Array.from(getLoadingRow().querySelectorAll('td [aria-hidden="true"]'));

		const { rerender } = await page.render(renderTable());
		await expect.poll(() => getLoadingRows().length).toBe(1);
		const skeletons = getSkeletons();

		await rerender(renderTable());

		expect(getSkeletons().every((skeleton, index) => skeleton === skeletons[index])).toBe(true);
	});

	it('has no controls and runs no row callbacks for the loading row', async () => {
		const data = generateTestData(3);
		const dataIds = data.map((row) => row.id);
		const onRowClick = vi.fn();
		const onRowDoubleClick = vi.fn();
		const expandable = vi.fn<(row: Person) => boolean>(() => true);
		const hidden = vi.fn<(row: Person) => boolean>(() => false);

		await page.render(
			<div style={{ height: '600px' }}>
				<DsTable
					columns={columns}
					data={data}
					virtualized
					selectable
					expandable={expandable}
					renderExpandedRow={(row) => row.firstName}
					primaryRowActions={[{ icon: 'edit', label: 'Edit', hidden, onClick: vi.fn() }]}
					onRowClick={onRowClick}
					onRowDoubleClick={onRowDoubleClick}
					infiniteScroll={createInfiniteScroll()}
				/>
			</div>,
		);

		await expect.poll(() => getLoadingRows().length).toBe(1);
		expect(getLoadingRow().querySelectorAll('button, input, a, [tabindex]')).toHaveLength(0);

		await page.elementLocator(getLoadingRow()).dblClick();
		expect(onRowClick).not.toHaveBeenCalled();
		expect(onRowDoubleClick).not.toHaveBeenCalled();

		expect(hidden).toHaveBeenCalled();
		for (const [row] of [...expandable.mock.calls, ...hidden.mock.calls]) {
			expect(dataIds).toContain(row.id);
		}
	});

	it('keeps select all limited to the loaded rows', async () => {
		const onSelectionChange = vi.fn<(selection: Record<string, boolean>) => void>();

		await page.render(
			<div style={{ height: '600px' }}>
				<DsTable
					columns={columns}
					data={generateTestData(3)}
					virtualized
					selectable
					onSelectionChange={onSelectionChange}
					infiniteScroll={createInfiniteScroll()}
				/>
			</div>,
		);

		await expect.poll(() => getLoadingRows().length).toBe(1);
		await page.getByRole('columnheader').first().getByRole('checkbox').click({ force: true });

		await expect.poll(() => onSelectionChange.mock.lastCall?.[0]).toEqual({ 1: true, 2: true, 3: true });
	});

	it('aligns the loading row with the columns and keeps sticky columns in place on scroll', async () => {
		const wideColumns = columns.map((column) => Object.assign({}, column, { size: 300 }));

		await page.render(
			<div style={{ height: '600px', width: '700px' }}>
				<DsTable
					columns={wideColumns}
					data={generateTestData(3)}
					virtualized
					stickyColumns={{ left: ['firstName'] }}
					infiniteScroll={createInfiniteScroll()}
				/>
			</div>,
		);

		await expect.poll(() => getLoadingRows().length).toBe(1);

		const getCellLefts = (row: Element) =>
			Array.from(row.children).map((cell) => Math.round(cell.getBoundingClientRect().left));

		const container = getScrollContainer();
		container.scrollLeft = 200;

		await expect.poll(() => container.scrollLeft).toBe(200);
		await expect
			.poll(() => getCellLefts(getLoadingRow()))
			.toEqual(getCellLefts(page.getByRole('row').last().element()));
		expect(getCellLefts(getLoadingRow())[0]).toBe(Math.round(container.getBoundingClientRect().left));
	});

	it('keeps requesting pages until the content is scrollable', async () => {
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
						data={generateTestData(count)}
						virtualized
						infiniteScroll={{ hasMore: count < 60, isLoadingMore, onLoadMore: loadMore, thresholdPx: 0 }}
					/>
				</div>
			);
		};

		await page.render(<Paginated />);

		await expect
			.poll(() => {
				const { scrollHeight, clientHeight } = getScrollContainer();
				return getLoadingRows().length === 0 && scrollHeight > clientHeight;
			})
			.toBe(true);
	});
});

describe('DsTable infinite scroll loading component', () => {
	const getContentRow = (text: string): HTMLElement => {
		const row = page.getByText(text).element().closest('tr');
		if (!row) {
			throw new Error(`Expected a table row around "${text}"`);
		}
		return row;
	};

	it('shows custom content in place of the loading row, below the last row and across the table', async () => {
		await page.render(
			<div style={{ height: '600px' }}>
				<DsTable
					columns={columns}
					data={generateTestData(3)}
					virtualized
					infiniteScroll={createInfiniteScroll({ loadingComponent: 'Loading more people' })}
				/>
			</div>,
		);

		await expect.element(page.getByText('Loading more people')).toBeVisible();
		expect(getLoadingRows()).toHaveLength(0);
		expect(getBody().getAttribute('aria-busy')).toBe('true');

		await expect
			.poll(() => {
				const lastRow = getContentRow('First3').getBoundingClientRect();
				const { top, left, right } = getContentRow('Loading more people').getBoundingClientRect();
				return [top - lastRow.bottom, left - lastRow.left, right - lastRow.right].map(Math.round);
			})
			.toEqual([0, 0, 0]);
	});

	it('replaces the built-in loading row only when it is set', async () => {
		const renderTable = (loadingComponent: InfiniteScrollConfig['loadingComponent']) => (
			<div style={{ height: '600px' }}>
				<DsTable
					columns={columns}
					data={generateTestData(3)}
					virtualized
					infiniteScroll={createInfiniteScroll({ loadingComponent })}
				/>
			</div>
		);

		const { rerender } = await page.render(renderTable(undefined));
		await expect.poll(() => getLoadingRows().length).toBe(1);

		await rerender(renderTable('Loading more people'));
		await expect.element(page.getByText('Loading more people')).toBeVisible();
		expect(getLoadingRows()).toHaveLength(0);

		await rerender(renderTable(null));
		await expect.element(page.getByText('Loading more people')).not.toBeInTheDocument();
		await expect.element(page.getByText('First3')).toBeVisible();
		expect(getLoadingRows()).toHaveLength(0);
		expect(page.getByRole('row').all()).toHaveLength(4);
	});

	it('shows custom content when no page is loading', async () => {
		await page.render(
			<div style={{ height: '600px' }}>
				<DsTable
					columns={columns}
					data={generateTestData(3)}
					virtualized
					infiniteScroll={createInfiniteScroll({
						hasMore: false,
						isLoadingMore: false,
						loadingComponent: 'End of list',
					})}
				/>
			</div>,
		);

		await expect.element(page.getByText('End of list')).toBeVisible();
		expect(getBody().hasAttribute('aria-busy')).toBe(false);
	});

	it.each([0, 3])('treats a page loaded from a button as loading with %i rows', async (rowCount) => {
		await page.render(
			<div style={{ height: '600px' }}>
				<DsTable
					columns={columns}
					data={generateTestData(rowCount)}
					virtualized
					emptyState="Nothing here"
					infiniteScroll={createInfiniteScroll({ hasMore: false, loadingComponent: 'Loading more people' })}
				/>
			</div>,
		);

		await expect.element(page.getByText('Loading more people')).toBeVisible();
		await expect.element(page.getByText('Nothing here')).not.toBeInTheDocument();
		expect(getBody().getAttribute('aria-busy')).toBe('true');
	});

	it('keeps the start of content wider than the table in view', async () => {
		await page.render(
			<div style={{ height: '600px', width: '300px' }}>
				<DsTable
					columns={columns}
					data={generateTestData(3)}
					virtualized
					infiniteScroll={createInfiniteScroll({
						loadingComponent: <div style={{ flex: 'none', width: 900 }}>Loading more people</div>,
					})}
				/>
			</div>,
		);

		const content = page.getByText('Loading more people');
		await expect.element(content).toBeVisible();
		expect(content.element().getBoundingClientRect().left).toBeGreaterThanOrEqual(
			getScrollContainer().getBoundingClientRect().left,
		);
	});

	it('hides custom content while the whole table is loading', async () => {
		const renderTable = (loading: boolean) => (
			<div style={{ height: '600px' }}>
				<DsTable
					columns={columns}
					data={generateTestData(3)}
					virtualized
					loading={loading}
					infiniteScroll={createInfiniteScroll({ loadingComponent: 'Loading more people' })}
				/>
			</div>
		);

		const { rerender } = await page.render(renderTable(false));
		await expect.element(page.getByText('Loading more people')).toBeVisible();

		await rerender(renderTable(true));
		await expect.element(page.getByText('Loading more people')).not.toBeInTheDocument();
	});

	it('shows the empty state in place of custom content unless the first rows load', async () => {
		const renderTable = (
			isLoadingMore: boolean,
			loadingComponent: InfiniteScrollConfig['loadingComponent'] = 'Custom content',
		) => (
			<div style={{ height: '600px' }}>
				<DsTable
					columns={columns}
					data={[]}
					virtualized
					emptyState="Nothing here"
					infiniteScroll={createInfiniteScroll({ isLoadingMore, loadingComponent })}
				/>
			</div>
		);

		const { rerender } = await page.render(renderTable(true));
		await expect.element(page.getByText('Custom content')).toBeVisible();
		await expect.element(page.getByText('Nothing here')).not.toBeInTheDocument();

		await rerender(renderTable(false));
		await expect.element(page.getByText('Nothing here')).toBeVisible();
		await expect.element(page.getByText('Custom content')).not.toBeInTheDocument();

		await rerender(renderTable(true, null));
		await expect.poll(() => getBody().getAttribute('aria-busy')).toBe('true');
		await expect.element(page.getByText('Nothing here')).toBeVisible();
	});

	it('lets the user scroll content of any height fully into view, also after it grows', async () => {
		const GrowingContent = () => {
			const [height, setHeight] = useState(150);

			return (
				<button type="button" style={{ height }} onClick={() => setHeight(280)}>
					Show details
				</button>
			);
		};

		await page.render(
			<div style={{ height: '400px' }}>
				<DsTable
					columns={columns}
					data={generateTestData(200)}
					virtualized
					infiniteScroll={createInfiniteScroll({ loadingComponent: <GrowingContent /> })}
				/>
			</div>,
		);

		const container = getScrollContainer();
		const expectContentInView = async (height: number) => {
			await expect
				.poll(() => {
					const content = page.getByRole('button', { name: 'Show details' }).query();
					if (!content) {
						return null;
					}

					const { top, bottom } = content.getBoundingClientRect();
					const headerBottom = getContentRow('First Name').getBoundingClientRect().bottom;
					const contentRow = getContentRow('Show details').getBoundingClientRect();

					return {
						height: Math.round(bottom - top),
						isFullyVisible: top >= headerBottom && bottom <= container.getBoundingClientRect().bottom + 1,
						gapToLastRow: Math.round(
							contentRow.top - getContentRow('First200').getBoundingClientRect().bottom,
						),
					};
				})
				.toEqual({ height, isFullyVisible: true, gapToLastRow: 0 });
		};

		await expect.element(page.getByText('First1', { exact: true })).toBeVisible();
		container.scrollTop = container.scrollHeight;
		await expectContentInView(150);

		const heightBeforeGrowth = container.scrollHeight;
		await page.getByRole('button', { name: 'Show details' }).click();
		await expect.poll(() => container.scrollHeight - heightBeforeGrowth).toBe(130);
		container.scrollTop = container.scrollHeight;
		await expectContentInView(280);
	});

	it('keeps content in the visible width and sticky columns in place on horizontal scroll', async () => {
		const wideColumns = columns.map((column) => Object.assign({}, column, { size: 300 }));

		await page.render(
			<div style={{ height: '600px', width: '700px' }}>
				<DsTable
					columns={wideColumns}
					data={generateTestData(3)}
					virtualized
					stickyColumns={{ left: ['firstName'] }}
					infiniteScroll={createInfiniteScroll({
						loadingComponent: <div style={{ width: '100%' }}>Loading more people</div>,
					})}
				/>
			</div>,
		);

		const content = page.getByText('Loading more people');
		await expect.element(content).toBeVisible();

		const container = getScrollContainer();
		const getOffsets = () => {
			const bounds = container.getBoundingClientRect();
			const { left, right } = content.element().getBoundingClientRect();
			return {
				isCentered: Math.abs(left - bounds.left - (bounds.right - right)) <= 1,
				isInView: left >= bounds.left && right <= bounds.right,
				stickyLeft: Math.round(
					page.getByRole('cell', { name: 'First1' }).element().getBoundingClientRect().left - bounds.left,
				),
			};
		};

		for (const scrollLeft of [0, 200, container.scrollWidth - container.clientWidth]) {
			container.scrollLeft = scrollLeft;
			await expect.poll(() => Math.round(container.scrollLeft)).toBe(scrollLeft);
			await expect.poll(getOffsets).toEqual({ isCentered: true, isInView: true, stickyLeft: 0 });
		}
	});

	it('keeps focus on a control in custom content when new rows push it out of view', async () => {
		const Paginated = () => {
			const [count, setCount] = useState(20);

			return (
				<div style={{ height: '400px' }}>
					<DsTable
						columns={columns}
						data={generateTestData(count)}
						virtualized
						infiniteScroll={createInfiniteScroll({
							hasMore: false,
							isLoadingMore: false,
							loadingComponent: (
								<button type="button" onClick={() => setCount((current) => current + 100)}>
									Load more
								</button>
							),
						})}
					/>
				</div>
			);
		};

		await page.render(<Paginated />);

		const container = getScrollContainer();
		const button = page.getByRole('button', { name: 'Load more' });
		await button.click();

		await expect.poll(() => container.scrollHeight).toBeGreaterThan(5000);
		await expect
			.poll(() => button.element().getBoundingClientRect().top - container.getBoundingClientRect().bottom)
			.toBeGreaterThan(1000);
		await expect.element(button).toHaveFocus();
	});

	it('runs the controls in custom content without row callbacks', async () => {
		const onLoadMore = vi.fn();
		const onRowClick = vi.fn();
		const onRowDoubleClick = vi.fn();

		await page.render(
			<div style={{ height: '600px' }}>
				<DsTable
					columns={columns}
					data={generateTestData(3)}
					virtualized
					onRowClick={onRowClick}
					onRowDoubleClick={onRowDoubleClick}
					infiniteScroll={createInfiniteScroll({
						hasMore: false,
						isLoadingMore: false,
						loadingComponent: (
							<button type="button" onClick={onLoadMore}>
								Load more
							</button>
						),
					})}
				/>
			</div>,
		);

		await page.getByRole('button', { name: 'Load more' }).dblClick();

		expect(onLoadMore).toHaveBeenCalledTimes(2);
		expect(onRowClick).not.toHaveBeenCalled();
		expect(onRowDoubleClick).not.toHaveBeenCalled();
	});
});
