import type React from 'react';
import './ds-table-column.types';
import type { ColumnFiltersState, SortingState, ColumnVisibilityState, RowData } from '@tanstack/react-table';
import type { IconType } from '../ds-icon';
import type { RowAction, SecondaryRowAction } from './components/ds-table-row-actions-cell';
import type { InfiniteScrollConfig, ScrollParams } from './components/ds-table-body-virtualized';
import type { DsColumnDef, DsTableInstance } from './ds-table-features';

/**
 * Row size variants based on Figma design specifications
 */
export type DsTableRowSize = 'small' | 'medium' | 'large' | 'auto';

/**
 * Column ids kept in view during horizontal scroll, per side. Array order is the
 * visual order within each side.
 */
export interface DsTableStickyColumns {
	/**
	 * Column ids stuck to the left edge, after the reorder, expander and select
	 * columns.
	 */
	left?: string[];

	/**
	 * Column ids stuck to the right edge, before the row actions or column
	 * display column.
	 */
	right?: string[];
}

/**
 * Whether the utility columns stay in view during horizontal scroll, per side.
 */
export interface DsTableStickyUtilityColumns {
	/**
	 * The reorder, expander and select columns. They stay sticky while
	 * `stickyColumns.left` has columns, since those follow them.
	 * @default true
	 */
	left?: boolean;

	/**
	 * The row actions column, or the column display column without row actions.
	 * It stays sticky while `stickyColumns.right` has columns, since those
	 * precede it.
	 * @default true
	 */
	right?: boolean;
}

/**
 * Overridable, user-facing strings used by the table (e.g. accessible labels for
 * the column-group collapse toggle). Pass a partial object via the `locale` prop
 * to localize.
 *
 * @template TData - The type of data items in the table
 */
export interface DsTableLocale<TData = unknown> {
	/**
	 * Accessible label for the toggle that collapses a column group.
	 */
	collapseColumnGroup: string;

	/**
	 * Accessible label for the toggle that expands a column group.
	 */
	expandColumnGroup: string;

	/**
	 * Accessible label for the column resize handle.
	 */
	resizeColumn: string;

	/**
	 * Visually hidden header label for the row actions column.
	 */
	rowActions: string;

	/**
	 * Accessible label for the trigger that opens the secondary row actions menu.
	 */
	moreRowActions: string;

	/**
	 * Accessible name for the button that opens the column display popup.
	 */
	columns: string;

	/**
	 * Placeholder for the search field that filters the column display list.
	 */
	searchColumns: string;

	/**
	 * Accessible name for the button that clears the column display search.
	 */
	clearSearch: string;

	/**
	 * Shown in the column display popup when no column matches the search.
	 */
	noMatchingColumns: string;

	/**
	 * Label for the column display checkbox that shows or hides every column.
	 */
	allColumns: string;

	/**
	 * Accessible label prefix for the column display toggle that makes a column
	 * sticky; the column label follows it.
	 */
	stickyColumn: string;

	/**
	 * Accessible label for the header checkbox that selects or deselects every row.
	 */
	selectAllRows: string;

	/**
	 * Accessible label for the checkbox that selects a row.
	 */
	selectRow: string;

	/**
	 * Visually hidden header label for the selection column when `showSelectAllCheckbox` is off.
	 */
	rowSelection: string;

	/**
	 * Accessible name for the button that expands a collapsed row. Pass a function
	 * to name it from the row's data.
	 */
	expandRow: string | ((row: TData) => string);

	/**
	 * Accessible name for the button that collapses an expanded row. Pass a
	 * function to name it from the row's data.
	 */
	collapseRow: string | ((row: TData) => string);
}

/**
 * Default English strings for {@link DsTableLocale}.
 */
export const defaultDsTableLocale: DsTableLocale = Object.freeze({
	collapseColumnGroup: 'Collapse column group',
	expandColumnGroup: 'Expand column group',
	resizeColumn: 'Resize column',
	rowActions: 'Row actions',
	moreRowActions: 'More actions',
	columns: 'Columns',
	searchColumns: 'Search',
	clearSearch: 'Clear search',
	noMatchingColumns: 'No matches',
	allColumns: 'All columns',
	stickyColumn: 'Sticky',
	selectAllRows: 'Select all rows',
	selectRow: 'Select row',
	rowSelection: 'Row selection',
	expandRow: 'Expand row',
	collapseRow: 'Collapse row',
});

/**
 * API for programmatically controlling a DsTable component.
 * This interface provides methods to interact with the table's selection, sorting, filtering, and pagination features.
 *
 * @template TData - The type of data items in the table
 *
 * @example
 * ```tsx
 * const tableRef = useRef<DsTableApi<Person>>(null);
 *
 * // Select a specific row
 * tableRef.current?.selectRow('row-1');
 *
 * // Select multiple rows
 * tableRef.current?.selectRows(['row-1', 'row-2', 'row-3']);
 *
 * // Get all selected rows
 * const selected = tableRef.current?.getSelectedRows();
 * ```
 */
export interface DsTableApi<TData extends RowData> {
	/**
	 * Selects a single row by its ID.
	 *
	 * @param rowId - The unique identifier of the row to select
	 *
	 * @example
	 * ```tsx
	 * tableRef.current?.selectRow('user-123');
	 * ```
	 */
	selectRow: (rowId: string) => void;

	/**
	 * Deselects a single row by its ID.
	 *
	 * @param rowId - The unique identifier of the row to deselect
	 *
	 * @example
	 * ```tsx
	 * tableRef.current?.deselectRow('user-123');
	 * ```
	 */
	deselectRow: (rowId: string) => void;

	/**
	 * Selects all visible rows in the table.
	 * This includes rows that are currently filtered or paginated.
	 *
	 * @example
	 * ```tsx
	 * tableRef.current?.selectAllRows();
	 * ```
	 */
	selectAllRows: () => void;

	/**
	 * Deselects all rows in the table.
	 * Clears the current selection state.
	 *
	 * @example
	 * ```tsx
	 * tableRef.current?.deselectAllRows();
	 * ```
	 */
	deselectAllRows: () => void;

	/**
	 * Selects multiple rows by their IDs.
	 *
	 * @param rowIds - Array of unique identifiers for the rows to select
	 *
	 * @example
	 * ```tsx
	 * tableRef.current?.selectRows(['user-1', 'user-2', 'user-3']);
	 * ```
	 */
	selectRows: (rowIds: string[]) => void;

	/**
	 * Returns an array of all currently selected row data.
	 *
	 * @returns Array of selected row data objects
	 *
	 * @example
	 * ```tsx
	 * const selectedUsers = tableRef.current?.getSelectedRows();
	 * console.log('Selected users:', selectedUsers);
	 * ```
	 */
	getSelectedRows: () => TData[];

	/**
	 * Expands a single row by its ID.
	 *
	 * @param rowId - The unique identifier of the row to expand
	 *
	 * @example
	 * ```tsx
	 * tableRef.current?.expandRow('user-123');
	 * ```
	 */
	expandRow: (rowId: string) => void;

	/**
	 * Collapses a single row by its ID.
	 *
	 * @param rowId - The unique identifier of the row to collapse
	 *
	 * @example
	 * ```tsx
	 * tableRef.current?.collapseRow('user-123');
	 * ```
	 */
	collapseRow: (rowId: string) => void;

	/**
	 * Expands all rows in the table.
	 *
	 * @example
	 * ```tsx
	 * tableRef.current?.expandAllRows();
	 * ```
	 */
	expandAllRows: () => void;

	/**
	 * Collapses all rows in the table.
	 *
	 * @example
	 * ```tsx
	 * tableRef.current?.collapseAllRows();
	 * ```
	 */
	collapseAllRows: () => void;

	/**
	 * Expands multiple rows by their IDs.
	 *
	 * @param rowIds - Array of unique identifiers for the rows to expand
	 *
	 * @example
	 * ```tsx
	 * tableRef.current?.expandRows(['user-1', 'user-2', 'user-3']);
	 * ```
	 */
	expandRows: (rowIds: string[]) => void;

	/**
	 * Returns the IDs of all currently expanded rows. Pass them back to `expandRows`
	 * to restore the expansion state, e.g. after navigating away and back.
	 * Restore after the table data has loaded: changing `data` resets the expansion state.
	 *
	 * @returns Array of expanded row IDs
	 *
	 * @example
	 * ```tsx
	 * const expandedRowIds = tableRef.current?.getExpandedRowIds();
	 * ```
	 */
	getExpandedRowIds: () => string[];

	/**
	 * Sets the sort as if the user had clicked the column headers, e.g. to apply a saved sort to a
	 * table that is already mounted. Pass an empty array to clear it. `onSortingChange` is called
	 * with the new sort.
	 *
	 * @param sorting - The sort to apply, as a list of column ids and directions
	 *
	 * @example
	 * ```tsx
	 * tableRef.current?.setSorting([{ id: 'lastName', desc: true }]);
	 * ```
	 */
	setSorting: (sorting: SortingState) => void;

	/**
	 * Returns the current sort. Pass it to `initialSorting` to restore it when the table mounts
	 * again.
	 *
	 * @returns The current sort, empty when the table is not sorted
	 *
	 * @example
	 * ```tsx
	 * const sorting = tableRef.current?.getSorting();
	 * ```
	 */
	getSorting: () => SortingState;
}

export type { InfiniteScrollConfig };

/**
 * Represents a bulk action that can be performed on multiple selected rows
 */
export interface Action<TData extends RowData> {
	/**
	 * Icon to be displayed for the action
	 */
	icon: IconType;

	/**
	 * Label text for the action
	 */
	label: string;

	/**
	 * Function to be called when the action is clicked, receives the selected rows as parameter
	 */
	onClick: (rows: TData[]) => void;
}

export interface DsDataTableProps<TData extends RowData, TValue> {
	/**
	 * Ref to the table API
	 */
	ref?: React.RefObject<DsTableApi<TData> | null>;

	/**
	 * Columns of the table
	 */
	columns: DsColumnDef<TData, TValue>[];

	/**
	 * Data of the table
	 */
	data: TData[];

	/**
	 * Optional content rendered in a pinned controls bar above the table header
	 * (e.g. filters, action buttons). Layout is owned by the consumer.
	 */
	controls?: React.ReactNode;

	/**
	 * Whether the table is virtualized. The table takes its height from its
	 * parent, so the parent needs a bounded height; without one the table
	 * collapses to zero height.
	 * @default false
	 */
	virtualized?: boolean;

	/**
	 * Options for the virtualized table
	 */
	virtualizedOptions?: {
		/**
		 * Estimate size of the table
		 */
		estimateSize?: number;

		/**
		 * Overscan of the table
		 */
		overscan?: number;
	};

	/**
	 * Class name of the table
	 */
	className?: string;

	/**
	 * Function to handle row click
	 */
	onRowClick?: (row: TData) => void;

	/**
	 * Function to handle row double click
	 */
	onRowDoubleClick?: (row: TData) => void;

	/**
	 * ID of the currently active row (useful for showing drawer/panel associations)
	 * When set, the row with this ID will be visually highlighted with a persistent active state
	 * @example
	 * ```tsx
	 * const [activeRowId, setActiveRowId] = useState<string | null>(null);
	 * const [isDrawerOpen, setIsDrawerOpen] = useState(false);
	 *
	 * <DsTable
	 *   activeRowId={isDrawerOpen ? activeRowId : null}
	 *   onRowClick={(row) => {
	 *     setActiveRowId(row.id);
	 *     setIsDrawerOpen(true);
	 *   }}
	 * />
	 * ```
	 */
	activeRowId?: string | null;

	/**
	 * Replaces the inferred **Empty state**. When omitted, the table renders
	 * `DsEmptyState` as `noData` if `data` is empty, or `noMatches` if `data`
	 * has rows but filters hide all of them.
	 */
	emptyState?: React.ReactNode;

	/**
	 * Whether the table has sticky header
	 */
	stickyHeader?: boolean;

	/**
	 * Whether the table has zebra stripes
	 */
	zebra?: boolean;

	/**
	 * Whether the table has bordered cells
	 */
	bordered?: boolean;

	/**
	 * Whether the table is full width
	 */
	fullWidth?: boolean;

	/**
	 * Row size variant (small: 36px, medium: 48px, large: 64px). `auto` grows each
	 * row to fit its content, at least the medium height, and cell text wraps
	 * instead of being clamped to two lines.
	 * @default 'medium'
	 */
	rowSize?: DsTableRowSize;

	/**
	 * Enables resizing columns by dragging the right edge of a header cell.
	 * Double-click a handle to restore the column's original width. Opt out per
	 * column with `columnDef.enableResizing: false`. Leaf columns may set
	 * `minSize` and `maxSize`. Those bounds on a column group are ignored.
	 * @default false
	 */
	resizableColumns?: boolean;

	/**
	 * Persisted column widths as a column id → width (px) map, e.g. a map saved
	 * from {@link onColumnSizingChange}. Pass it (typically on the next mount) to
	 * restore widths; columns absent from the map are measured and sized
	 * automatically. This seeds widths — live resizing still updates them
	 * internally — so it is not a fully controlled value. Ids for the utility
	 * columns are ignored: select, expander, and reorder widths come from the
	 * matching `*ColumnWidth` props; row actions and column display widths are
	 * fixed.
	 */
	columnSizing?: Record<string, number>;

	/**
	 * Called with the next column id → width (px) map when a resize finishes
	 * (drag end, double-click restore, or keyboard nudge). Use this to persist
	 * widths across sessions. Select, expander, reorder, row actions, and column
	 * display utility columns are omitted from the map.
	 */
	onColumnSizingChange?: (columnSizing: Record<string, number>) => void;

	/**
	 * When `true`, renders placeholder skeleton rows instead of the data. Column
	 * headers stay intact and row interactions are disabled while loading.
	 * @default false
	 */
	loading?: boolean;

	/**
	 * Whether the table is expandable or if an individual row should be expandable
	 */
	expandable?: boolean | ((row: TData) => boolean);

	/**
	 * Width in px of the expander utility column. Ignored when `expandable` is
	 * off. Non-finite or `<= 0` falls back to the default. The column is not
	 * user-resizable. Wins over a `columnSizing` entry for this column.
	 * @default 36
	 */
	expandableColumnWidth?: number;

	/**
	 * Function to render the expanded row
	 */
	renderExpandedRow?: (row: TData) => React.ReactNode;

	/**
	 * Function to handle table creation
	 */
	onTableCreated?: (table: DsTableInstance<TData>) => void;

	/**
	 * Whether the table rows are selectable. Can be a boolean or a function that receives row data and returns whether it can be selected.
	 * @default false
	 * @example
	 * ```tsx
	 * // Enable selection for all rows
	 * selectable={true}
	 *
	 * // Disable selection for rows where status is 'archived'
	 * selectable={(rowData) => rowData.status !== 'archived'}
	 *
	 * // Limit selection to max 3 rows (note: use state to track current selection)
	 * selectable={(rowData) => {
	 *   // This will be called for each row during render
	 *   const selectedIds = Object.keys(rowSelection).filter(id => rowSelection[id]);
	 *   return selectedIds.includes(rowData.id) || selectedIds.length < 3;
	 * }}
	 * ```
	 */
	selectable?: boolean | ((rowData: TData) => boolean);

	/**
	 * Width in px of the select utility column. Ignored when `selectable` is
	 * off. Non-finite or `<= 0` falls back to the default. The column is not
	 * user-resizable. Wins over a `columnSizing` entry for this column.
	 * @default 36
	 */
	selectableColumnWidth?: number;

	/**
	 * Whether to show the select/deselect all checkbox in the header
	 * @default true
	 */
	showSelectAllCheckbox?: boolean;

	/**
	 * Selected rows, keyed by row `id`. Makes selection controlled: the table shows exactly
	 * these rows as selected and reports every change through `onSelectionChange`, so keep
	 * the value in your own state. Leave it out for a table that keeps its own selection.
	 *
	 * @example
	 * ```tsx
	 * const [rowSelection, setRowSelection] = useState<Record<string, boolean>>({ '1': true });
	 *
	 * <DsTable selectable rowSelection={rowSelection} onSelectionChange={setRowSelection} />
	 * ```
	 */
	rowSelection?: Record<string, boolean>;

	/**
	 * Rows selected when the table mounts, keyed by row `id`, for a table that keeps its own
	 * selection. Read once: later changes are ignored. Ignored when `rowSelection` is set.
	 *
	 * @example
	 * ```tsx
	 * <DsTable selectable defaultRowSelection={{ '1': true, '3': true }} />
	 * ```
	 */
	defaultRowSelection?: Record<string, boolean>;

	/**
	 * Called with the full selection, keyed by row `id`, whenever the user or `ref` changes it.
	 * Required to update `rowSelection` when selection is controlled.
	 */
	onSelectionChange?: (selectedRows: Record<string, boolean>) => void;

	/**
	 * Sort the table starts with, e.g. one saved from `onSortingChange`. Read once when the table
	 * mounts: later changes are ignored, and sorting stays in the table's own state. Use the
	 * `setSorting` method of `ref` to change the sort of a mounted table.
	 *
	 * @example
	 * ```tsx
	 * <DsTable initialSorting={[{ id: 'lastName', desc: true }]} onSortingChange={saveSorting} />
	 * ```
	 */
	initialSorting?: SortingState;

	/**
	 * Whether clicking a sorted header past its second direction clears the sort. Set to `false` to
	 * make header clicks only switch between ascending and descending, e.g. for a table with a
	 * meaningful default order. `setSorting([])` on `ref` clears the sort either way.
	 *
	 * @default true
	 */
	enableSortingRemoval?: boolean;

	/**
	 * Function to handle sorting change
	 */
	onSortingChange?: (sorting: SortingState) => void;

	/**
	 * Function to handle scroll events in virtualized tables.
	 * Called when the user scrolls within the table container.
	 *
	 * @param params - Scroll parameters containing scroll position and dimensions
	 *
	 * @example
	 * ```tsx
	 * const handleScroll = ({ scrollOffset, totalContentHeight, viewportHeight }) => {
	 *   const distanceFromBottom = totalContentHeight - scrollOffset - viewportHeight;
	 *   if (distanceFromBottom < 500) {
	 *     // Fetch more data when within 500px of bottom
	 *     fetchNextPage();
	 *   }
	 * };
	 * ```
	 */
	onScroll?: (params: ScrollParams) => void;

	/**
	 * Configures infinite scroll for the virtualized table. The Table owns viewport/scroll
	 * detection and the auto-fill loop; the consumer owns fetching, pagination state,
	 * error handling, and retry.
	 *
	 * Only takes effect when `virtualized` is `true`. Passing this prop without
	 * `virtualized` is ignored.
	 *
	 * @example
	 * ```tsx
	 * <DsTable
	 *   virtualized
	 *   data={rows}
	 *   columns={columns}
	 *   infiniteScroll={{
	 *     hasMore,
	 *     isLoadingMore,
	 *     onLoadMore: fetchNextPage,
	 *   }}
	 * />
	 * ```
	 */
	infiniteScroll?: InfiniteScrollConfig;

	/**
	 * Actions to be shown in the bulk actions
	 */
	actions?: Action<TData>[];

	/**
	 * Primary actions shown as icon buttons on each row, in a trailing column sized
	 * to fit every declared primary action plus the "more" trigger
	 */
	primaryRowActions?: RowAction<TData>[];

	/**
	 * Secondary actions shown in a "more" dropdown on each row, in the same trailing column
	 * as `primaryRowActions`
	 */
	secondaryRowActions?: SecondaryRowAction<TData>[];

	/**
	 * Whether the table rows are reorderable via drag & drop
	 * @note This feature does not work when virtualization is enabled
	 */
	reorderable?: boolean;

	/**
	 * Width in px of the reorder utility column. Ignored when `reorderable` is
	 * off or the table is virtualized. Non-finite or `<= 0` falls back to the
	 * default. The column is not user-resizable. Wins over a `columnSizing`
	 * entry for this column.
	 * @default 60
	 */
	reorderableColumnWidth?: number;

	/**
	 * Callback when the order of rows changes via drag & drop
	 */
	onOrderChange?: (newData: TData[]) => void;

	/**
	 * External column filters state
	 */
	columnFilters?: ColumnFiltersState;

	/**
	 * Callback when column filters change
	 */
	onColumnFiltersChange?: (filters: ColumnFiltersState) => void;

	/**
	 * Adds a Columns button to the header for showing and hiding columns and
	 * making them sticky on the left. A right sticky column reads as sticky, and
	 * its toggle clears it. Uses `columnVisibility` / `onColumnVisibilityChange`
	 * and `stickyColumns` / `onStickyColumnsChange`; set
	 * `meta.columnDisplayLabel` on columns whose `header` is not a string.
	 * @default false
	 */
	columnDisplay?: boolean;

	/**
	 * Lets users drag columns within their group in the `columnDisplay` popup. Pinning
	 * moves a column to the end of the left-sticky block, unpinning to the start of the rest.
	 * @default false
	 */
	reorderableColumns?: boolean;

	/**
	 * External column visibility state. When omitted, the table tracks visibility
	 * itself and still calls `onColumnVisibilityChange`.
	 * @example
	 * ```tsx
	 * const [columnVisibility, setColumnVisibility] = useState<ColumnVisibilityState>({
	 *   age: false, // hide age column
	 *   status: true, // show status column
	 * });
	 *
	 * <DsTable
	 *   columnVisibility={columnVisibility}
	 *   onColumnVisibilityChange={setColumnVisibility}
	 * />
	 * ```
	 */
	columnVisibility?: ColumnVisibilityState;

	/**
	 * Callback when column visibility changes
	 */
	onColumnVisibilityChange?: (visibility: ColumnVisibilityState) => void;

	/**
	 * Leaf column ids in display order; pass with `onColumnOrderChange` to control it.
	 *
	 * - Groups stay whole; unlisted columns go after the listed ones among their siblings.
	 * - Utility columns keep their positions.
	 *
	 * @example
	 * ```tsx
	 * const [columnOrder, setColumnOrder] = useState(['lastName', 'firstName']);
	 *
	 * <DsTable
	 *   columnDisplay
	 *   reorderableColumns
	 *   columnOrder={columnOrder}
	 *   onColumnOrderChange={setColumnOrder}
	 * />
	 * ```
	 */
	columnOrder?: string[];

	/** Called with the new leaf column order after a drop, or a pin that moves a column. */
	onColumnOrderChange?: (columnOrder: string[]) => void;

	/**
	 * Columns kept in view during horizontal scroll. Omit for uncontrolled state;
	 * pass it with `onStickyColumnsChange` to control it.
	 *
	 * - The reorder, expander and select columns are sticky left, before
	 *   these columns. The row actions column (or, without row actions, the
	 *   `columnDisplay` column) is sticky right, after them. Listing their ids
	 *   has no effect; use `stickyUtilityColumns` to let them scroll.
	 * - Listing a group id, or any leaf of a group, makes every leaf of that
	 *   top-level group sticky.
	 * - A sticky column without `size` renders at a fixed width (its
	 *   `getSize()`, 150px by default) instead of filling.
	 * - A column hidden via `columnVisibility` stays listed and is sticky again
	 *   when shown.
	 * - Sticky columns wider than the table viewport are not handled; keep their
	 *   total width below the visible width.
	 *
	 * @example
	 * ```tsx
	 * const [stickyColumns, setStickyColumns] = useState<DsTableStickyColumns>({
	 *   left: ['firstName'],
	 *   right: ['status'],
	 * });
	 *
	 * <DsTable
	 *   stickyColumns={stickyColumns}
	 *   onStickyColumnsChange={setStickyColumns}
	 * />
	 * ```
	 */
	stickyColumns?: DsTableStickyColumns;

	/**
	 * Called with the next sticky columns when a column is made sticky or not
	 * from the `columnDisplay` popup or through the TanStack column API (e.g.
	 * `column.pin('start')` in a header renderer). Contains consumer column ids
	 * only, never utility column ids.
	 */
	onStickyColumnsChange?: (stickyColumns: DsTableStickyColumns) => void;

	/**
	 * Lets the utility columns of a side scroll with the content instead of
	 * staying in view, for example in a table nested in an expanded row.
	 * @default { left: true, right: true }
	 * @example
	 * ```tsx
	 * <DsTable expandable secondaryRowActions={actions} stickyUtilityColumns={{ left: false, right: false }} />
	 * ```
	 */
	stickyUtilityColumns?: DsTableStickyUtilityColumns;

	/**
	 * Controlled list of collapsed column-group ids. A group is collapsible when its
	 * column def sets `meta.group.collapsible`; collapsing hides every leaf column in
	 * the group except those marked `meta.keepVisibleWhenCollapsed`. Omit for
	 * uncontrolled behavior (seeded from `meta.group.defaultCollapsed`).
	 *
	 * @example
	 * ```tsx
	 * const [collapsed, setCollapsed] = useState<string[]>(['equipment']);
	 *
	 * <DsTable
	 *   collapsedColumnGroups={collapsed}
	 *   onCollapsedColumnGroupsChange={setCollapsed}
	 * />
	 * ```
	 */
	collapsedColumnGroups?: string[];

	/**
	 * Callback fired with the next list of collapsed group ids when a group's
	 * collapse toggle is clicked.
	 */
	onCollapsedColumnGroupsChange?: (collapsedGroupIds: string[]) => void;

	/**
	 * Overrides for user-facing strings (e.g. column-group toggle labels). Merged
	 * over the built-in English defaults.
	 */
	locale?: Partial<DsTableLocale<TData>>;

	/**
	 * Commits an edited cell value. Runs when the user confirms (check button or
	 * Enter) after `onCellValidate` passes. This is the authoritative commit: use it
	 * for server-side validation and persistence. Return `void`/`null` to accept
	 * (closes the editor) or an error `string` to reject (keeps the cell open with
	 * the message); may be async. While a returned Promise is pending the editor is
	 * locked. `signal` is aborted when the edit is cancelled (Cancel/Escape) or
	 * superseded by opening another cell, so in-flight requests can be cancelled.
	 */
	onCellEdit?: (
		row: TData,
		columnId: string,
		value: TValue,
		signal: AbortSignal,
	) => string | null | undefined | Promise<string | null | undefined>;

	/**
	 * Synchronous, per-keystroke validation for the active editor. Runs live on
	 * every draft change and once more as a pre-commit gate before `onCellEdit`.
	 * Return `null` to allow or an error `string` to reject. A live error is shown
	 * inline and disables the Confirm button; `onCellEdit` never runs while the
	 * value is invalid. Keep it pure and cheap — for async or server-side checks,
	 * use `onCellEdit` instead.
	 */
	onCellValidate?: (row: TData, columnId: string, value: TValue) => string | null;
}
