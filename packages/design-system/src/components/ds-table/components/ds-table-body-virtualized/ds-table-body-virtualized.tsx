import { useLayoutEffect, useRef, type RefObject, type ReactNode } from 'react';
import { constructRow, type RowSelectionState, type RowData } from '@tanstack/react-table';
import { defaultRangeExtractor, useVirtualizer, type Range, type Virtualizer } from '@tanstack/react-virtual';
import styles from './ds-table-body-virtualized.module.scss';
import { DsTableRowVirtualized } from '../ds-table-row-virtualized';
import { DsTableBottomRow } from '../ds-table-bottom-row';
import type { DsTableBodyVirtualizedProps } from './ds-table-body-virtualized.types';
import { TableBody, TableRow, TableCell } from '../core-table';
import { useInfiniteScroll } from './use-infinite-scroll';
import { useBodyOffsetTop } from './use-body-offset-top';
import { useDsTableContext } from '../../context/ds-table-context';
import type { DsRow } from '../../ds-table-features';
import { isRowExpanded } from '../../utils/row-expansion';
import { LOADING_COMPONENT_KEY, LOADING_ROW_ID } from '../../utils/constants';

interface VirtualizedRowItem<TData extends RowData> {
	key: string;
	row: DsRow<TData>;
	isExpandedRowContent?: boolean;
	isLoadingRow?: boolean;
}

interface VirtualizedLoadingComponentItem {
	key: string;
	loadingComponent: ReactNode;
}

type VirtualizedBodyItem<TData extends RowData> = VirtualizedRowItem<TData> | VirtualizedLoadingComponentItem;

const isEmptyContent = (content: ReactNode) =>
	content === undefined || content === null || typeof content === 'boolean' || content === '';

export const DsTableBodyVirtualized = <TData extends RowData>({
	table,
	emptyState,
	estimateSize,
	overscan,
	paddingEnd = 0,
	onScroll,
	rowSelection,
	infiniteScroll,
}: DsTableBodyVirtualizedProps<TData>) => {
	const rowsMapRef = useRef(new Map<string, HTMLTableRowElement>());
	const rowHeightsMapRef = useRef(new Map<string, number>());
	const tbodyRef = useRef<HTMLTableSectionElement>(null);
	const { scrollContainerRef, loading } = useDsTableContext<TData, unknown>();
	const scrollMargin = useBodyOffsetTop(tbodyRef);

	const { rows } = table.getRowModel();

	const loadingComponent = infiniteScroll?.loadingComponent;
	const isLoadingMore =
		!loading && !!infiniteScroll?.isLoadingMore && (infiniteScroll.hasMore || loadingComponent !== undefined);
	const showLoadingComponent =
		!loading && !isEmptyContent(loadingComponent) && (rows.length > 0 || isLoadingMore);

	const items: VirtualizedBodyItem<TData>[] = rows.flatMap((row) =>
		isRowExpanded(row)
			? [
					{ key: row.id, row },
					{ key: `${row.id}-expanded-content`, row, isExpandedRowContent: true },
				]
			: [{ key: row.id, row }],
	);

	if (showLoadingComponent) {
		items.push({ key: LOADING_COMPONENT_KEY, loadingComponent });
	} else if (isLoadingMore && loadingComponent === undefined) {
		// Built outside the row model, so selection and row counts ignore it.
		const loadingRow = constructRow(
			table,
			LOADING_ROW_ID,
			{ id: LOADING_ROW_ID } as RowData as TData,
			rows.length,
			0,
		);
		items.push({ key: LOADING_ROW_ID, row: loadingRow, isLoadingRow: true });
	}

	// Out of view, the bottom row must keep its measured height and the focus or state in its content.
	const extractRange = (range: Range) => {
		const indexes = defaultRangeExtractor(range);
		const lastIndex = range.count - 1;

		return showLoadingComponent && indexes.at(-1) !== lastIndex ? [...indexes, lastIndex] : indexes;
	};

	const getItemKey = (index: number) => items[index]?.key ?? String(index);

	const { loadDataIfNeeded } = useInfiniteScroll(
		scrollContainerRef,
		rows.length,
		rows.at(-1)?.id,
		infiniteScroll,
		paddingEnd,
	);

	const rowVirtualizer = useVirtualizer<HTMLElement, HTMLTableRowElement>({
		count: items.length,
		estimateSize: (index) => {
			const cachedHeight = rowHeightsMapRef.current.get(getItemKey(index));
			return cachedHeight || estimateSize;
		}, // estimate row height for accurate scrollbar dragging
		getItemKey,
		getScrollElement: () => scrollContainerRef.current,
		// Rows start below the sticky header inside the scroll container.
		scrollMargin,
		paddingEnd,
		// measure dynamic row height, except in firefox because it measures table border height incorrectly
		measureElement:
			typeof window !== 'undefined' && navigator.userAgent.indexOf('Firefox') === -1
				? (element) => element.getBoundingClientRect().height
				: undefined,
		overscan: overscan ?? 5,
		rangeExtractor: extractRange,
		onChange: (instance, sync) => {
			requestAnimationFrame(() => {
				instance.getVirtualItems().forEach((virtualRow) => {
					const row = rowsMapRef.current.get(String(virtualRow.key));
					if (!row) {
						return;
					}

					const start = virtualRow.start - instance.options.scrollMargin;
					row.style.transform = `translateY(${start.toString()}px)`;
				});
			});

			if (sync) {
				if (onScroll) {
					const scrollOffset = instance.scrollOffset || 0;
					// Rows only: the sticky header (`scrollMargin`) is not part of the
					// scrolled content or of the area rows are visible in.
					const totalContentHeight = instance.getTotalSize();
					const viewportHeight = (instance.scrollElement?.clientHeight ?? 0) - instance.options.scrollMargin;
					const scrollDirection = instance.scrollDirection;

					if (viewportHeight > 0) {
						const bottomOffset = totalContentHeight - (scrollOffset + viewportHeight);

						onScroll({ scrollOffset, totalContentHeight, viewportHeight, bottomOffset, scrollDirection });
					}
				}

				loadDataIfNeeded();
			}
		},
	});

	// `useTable` returns a new `table` on every DsTable render, so rows are re-measured once per render.
	useLayoutEffect(() => {
		rowVirtualizer.measure();
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [table]);

	return (
		<DsTableBody
			ref={tbodyRef}
			rowsMapRef={rowsMapRef}
			rowHeightsMapRef={rowHeightsMapRef}
			rowVirtualizer={rowVirtualizer}
			items={items}
			columnCount={table.getVisibleLeafColumns().length}
			isBusy={loading || isLoadingMore}
			emptyState={emptyState}
			rowSelection={rowSelection}
		/>
	);
};

interface DsTableBodyProps<TData extends RowData> {
	ref: RefObject<HTMLTableSectionElement | null>;
	rowVirtualizer: Virtualizer<HTMLElement, HTMLTableRowElement>;
	rowsMapRef: RefObject<Map<string, HTMLTableRowElement>>;
	rowHeightsMapRef: RefObject<Map<string, number>>;
	items: VirtualizedBodyItem<TData>[];
	columnCount: number;
	isBusy?: boolean;
	emptyState?: ReactNode;
	rowSelection: RowSelectionState;
}

export function DsTableBody<TData extends RowData>({
	ref,
	rowVirtualizer,
	rowsMapRef,
	rowHeightsMapRef,
	items,
	columnCount,
	isBusy,
	emptyState,
	rowSelection,
}: DsTableBodyProps<TData>) {
	const virtualRows = rowVirtualizer.getVirtualItems();
	const totalSize = rowVirtualizer.getTotalSize();

	// Gate the empty state on the item count, not on rendered virtual rows.
	// getVirtualItems() transiently returns [] while the virtualizer re-measures
	// after a `data` swap; rendering nothing for that frame avoids an empty-state flash.
	const hasNoItems = items.length === 0;

	const registerRow = (key: string, row: HTMLTableRowElement | null) => {
		if (row) {
			rowVirtualizer.measureElement(row);
			rowsMapRef.current.set(key, row);
			rowHeightsMapRef.current.set(key, row.getBoundingClientRect().height);
		} else {
			rowsMapRef.current.delete(key);
		}
	};

	return (
		// The body takes the full virtual height so the scroll container (and the
		// sticky header in it) scrolls the whole list. Without data it fills the
		// container for the Empty state.
		<TableBody
			ref={ref}
			className={styles.body}
			style={hasNoItems ? undefined : { height: totalSize }}
			aria-busy={isBusy || undefined}
		>
			{virtualRows.length > 0 ? (
				virtualRows.map((virtualRow) => {
					const item = items[virtualRow.index];
					if (!item) {
						return null;
					}

					const rowRef = (row: HTMLTableRowElement | null) => registerRow(String(virtualRow.key), row);

					if ('loadingComponent' in item) {
						return (
							<DsTableBottomRow
								key={virtualRow.key}
								ref={rowRef}
								index={virtualRow.index}
								columnCount={columnCount}
							>
								{item.loadingComponent}
							</DsTableBottomRow>
						);
					}

					return (
						<DsTableRowVirtualized
							key={virtualRow.key}
							row={item.row}
							isSelected={!!rowSelection[item.row.id]}
							isExpandedRowContent={item.isExpandedRowContent}
							isLoadingRow={item.isLoadingRow}
							rowRef={rowRef}
							virtualRow={virtualRow}
						/>
					);
				})
			) : hasNoItems ? (
				<TableRow className={styles.emptyStateRow}>
					<TableCell className={styles.emptyState}>{emptyState}</TableCell>
				</TableRow>
			) : null}
		</TableBody>
	);
}
