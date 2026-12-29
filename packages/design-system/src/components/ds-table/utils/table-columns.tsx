import type { RowData } from '@tanstack/react-table';
import { DsSkeletonText } from '../../ds-skeleton';
import {
	DsTableHeaderSelectableCell,
	DsTableSelectHeaderLabel,
} from '../components/ds-table-header-selectable-cell';
import { DsTableRowActionsHeader } from '../components/ds-table-row-actions-cell';
import { DsTableRowExpandableCell } from '../components/ds-table-row-expandable-cell';
import { DsTableRowSelectableCell } from '../components/ds-table-row-selectable-cell';
import { resolveUtilityColumnWidth } from './column-size';
import {
	COLUMN_DISPLAY_COLUMN_ID,
	COLUMN_DISPLAY_COLUMN_WIDTH,
	EXPANDER_COLUMN_ID,
	EXPANDER_COLUMN_WIDTH,
	REORDER_COLUMN_ID,
	REORDER_COLUMN_WIDTH,
	ROW_ACTIONS_COLUMN_ID,
	SELECT_COLUMN_ID,
	SELECT_COLUMN_WIDTH,
	SKELETON_ROW_COUNT,
} from './constants';
import type { DsColumnDef } from '../ds-table-features';

export type GetAugmentedColumnsOptions = {
	selectable: boolean;
	expandable: boolean;
	reorderable: boolean;
	virtualized: boolean;
	showSelectAllCheckbox: boolean;
	selectableColumnWidth?: number;
	expandableColumnWidth?: number;
	reorderableColumnWidth?: number;
	rowActionsColumnWidth?: number;
	columnDisplay?: boolean;
};

const EXPLICIT_SIZE_META = { hasExplicitSize: true } as const;

/**
 * Clones leaf defs that authored `size` so `meta.hasExplicitSize` survives
 * TanStack’s default-size merge. Group defs are cloned only to recurse;
 * unsized leaves are returned as-is.
 */
const stampExplicitSize = <TData extends RowData, TValue>(
	columns: readonly DsColumnDef<TData, TValue>[],
): DsColumnDef<TData, TValue>[] =>
	columns.map((column) => {
		if ('columns' in column && column.columns) {
			return { ...column, columns: stampExplicitSize(column.columns) };
		}

		if (column.size === undefined) {
			return column;
		}

		return { ...column, meta: { ...column.meta, ...EXPLICIT_SIZE_META } };
	});

/** Pin min/max so the table-wide resize `minSize` cannot stretch this column. */
const pinUtilityColumnSize = (width: number) => ({
	size: width,
	minSize: width,
	maxSize: width,
});

/**
 * Prepends the builtin select / expander / reorder columns when those features
 * are on, and appends the row actions column when actions are declared, or
 * else the column-display column when `columnDisplay` is set (with row actions,
 * the Columns button shares their column). Reorder is omitted for virtualized
 * tables. Visual order: reorder, expander, select, consumer columns, row
 * actions or column display.
 */
export const getAugmentedColumns = <TData extends RowData, TValue>(
	columns: DsColumnDef<TData, TValue>[],
	{
		selectable,
		expandable,
		reorderable,
		virtualized,
		showSelectAllCheckbox,
		selectableColumnWidth,
		expandableColumnWidth,
		reorderableColumnWidth,
		rowActionsColumnWidth = 0,
		columnDisplay = false,
	}: GetAugmentedColumnsOptions,
): DsColumnDef<TData, TValue>[] => {
	const augmentedColumns: DsColumnDef<TData, TValue>[] = stampExplicitSize(columns);

	if (selectable) {
		const width = resolveUtilityColumnWidth(selectableColumnWidth, SELECT_COLUMN_WIDTH);
		augmentedColumns.unshift({
			id: SELECT_COLUMN_ID,
			...pinUtilityColumnSize(width),
			enableSorting: false,
			enableResizing: false,
			meta: EXPLICIT_SIZE_META,
			header: ({ table }) =>
				showSelectAllCheckbox ? <DsTableHeaderSelectableCell table={table} /> : <DsTableSelectHeaderLabel />,
			cell: ({ row }) => <DsTableRowSelectableCell row={row} />,
		});
	}

	if (expandable) {
		const width = resolveUtilityColumnWidth(expandableColumnWidth, EXPANDER_COLUMN_WIDTH);
		augmentedColumns.unshift({
			id: EXPANDER_COLUMN_ID,
			...pinUtilityColumnSize(width),
			enableSorting: false,
			enableResizing: false,
			meta: EXPLICIT_SIZE_META,
			header: () => null,
			cell: ({ row }) => (row.getCanExpand() ? <DsTableRowExpandableCell row={row} /> : null),
		});
	}

	if (reorderable && !virtualized) {
		const width = resolveUtilityColumnWidth(reorderableColumnWidth, REORDER_COLUMN_WIDTH);
		// Cell is rendered inline by DsTableRow when it encounters REORDER_COLUMN_ID,
		// since the drag handle needs row-level useSortable state.
		augmentedColumns.unshift({
			id: REORDER_COLUMN_ID,
			...pinUtilityColumnSize(width),
			enableSorting: false,
			enableResizing: false,
			meta: EXPLICIT_SIZE_META,
			header: 'Order',
			cell: () => null,
		});
	}

	if (rowActionsColumnWidth > 0) {
		// Cell is rendered by DsTableCell when it encounters ROW_ACTIONS_COLUMN_ID,
		// reading the actions from table context so new action arrays don't rebuild columns.
		augmentedColumns.push({
			id: ROW_ACTIONS_COLUMN_ID,
			...pinUtilityColumnSize(rowActionsColumnWidth),
			enableSorting: false,
			enableResizing: false,
			meta: EXPLICIT_SIZE_META,
			header: () => <DsTableRowActionsHeader />,
			cell: () => null,
		});
	}

	if (columnDisplay && rowActionsColumnWidth === 0) {
		// Header is rendered by DsTableHeader when it encounters COLUMN_DISPLAY_COLUMN_ID,
		// since the button belongs in the top header row even when columns are grouped.
		augmentedColumns.push({
			id: COLUMN_DISPLAY_COLUMN_ID,
			...pinUtilityColumnSize(COLUMN_DISPLAY_COLUMN_WIDTH),
			enableSorting: false,
			enableResizing: false,
			enableHiding: false,
			meta: EXPLICIT_SIZE_META,
			header: () => null,
			cell: () => null,
			loadingCell: () => null,
		});
	}

	return augmentedColumns;
};

// Stable identity, so re-renders don't remount the skeleton and restart its animation.
const DefaultLoadingCell = () => <DsSkeletonText width="60%" />;

export const getLoadingCell = <TData extends RowData, TValue>(column: DsColumnDef<TData, TValue>) =>
	column.loadingCell ?? DefaultLoadingCell;

/**
 * Replaces each leaf `cell` with `loadingCell` (or a default text skeleton).
 * Group columns are cloned with the same transform applied to their children.
 */
export const toSkeletonColumns = <TData extends RowData, TValue>(
	columns: readonly DsColumnDef<TData, TValue>[],
): DsColumnDef<TData, TValue>[] =>
	columns.map((column) =>
		'columns' in column && column.columns
			? { ...column, columns: toSkeletonColumns(column.columns) }
			: { ...column, cell: getLoadingCell(column) },
	);

export const createSkeletonRows = <TData extends { id: string }>(): TData[] =>
	Array.from({ length: SKELETON_ROW_COUNT }, (_, i) => ({ id: `ds-table-skeleton-${String(i)}` }) as TData);
