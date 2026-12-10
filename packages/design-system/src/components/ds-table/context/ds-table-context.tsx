import { createContext, useContext, useMemo, type ReactNode, type RefObject } from 'react';
import type { ColumnVisibilityState, RowData } from '@tanstack/react-table';
import type { DsDataTableProps, DsTableRowSize } from '../ds-table.types';
import type { DsTablePropsWithDefaults } from '../ds-table-defaults';
import type { DsTableResizeContextSlice } from '../hooks/use-column-resize';
import { useEditingState, type UseEditingStateResult } from '../hooks/use-editing-state';

/** Visual phase of the full-height column-resize divider. */
export type DsTableResizePhase = 'hover' | 'dragging';

export interface DsTableContextType<TData extends RowData, TValue>
	extends Partial<DsDataTableProps<TData, TValue>>, UseEditingStateResult<TData, TValue> {
	/**
	 * Whether the table is virtualized
	 * @default false
	 */
	virtualized?: boolean;
	/**
	 * Row size variant
	 * @default 'medium'
	 */
	rowSize: DsTableRowSize;
	/**
	 * ID of the currently active row
	 */
	activeRowId?: string | null;
	/**
	 * Toggles the collapsed state of a column group by its id.
	 */
	onToggleColumnGroup?: (groupId: string) => void;
	/**
	 * Ref to the table scroll container (both axes). Anchors the full-height
	 * resize drag indicator, measures boundary offsets while resizing, and is the
	 * virtualizer's scroll element.
	 */
	scrollContainerRef: RefObject<HTMLDivElement | null>;
	/**
	 * True once every visible leaf has a `columnSizing` entry (snapshotted or
	 * user-resized), so cells should read widths from CSS variables.
	 */
	resizeSizingReady?: boolean;
	/**
	 * Reports hover on a resize handle. Pass the column id and boundary x-offset
	 * (relative to the scroll container), or `null` to clear.
	 */
	onResizeHover?: (columnId: string | null, offset: number | null) => void;
	/**
	 * Captures the cell right-edge offset at pointer-down so the overlay can
	 * follow `columnResizing.deltaOffset` without extra context updates.
	 */
	onResizeDragStart?: (offset: number) => void;
	/**
	 * Restores snapshotted (or `columnDef.size`) widths for the given leaf ids.
	 */
	onResizeReset?: (columnIds: string[]) => void;
	/**
	 * Keyboard resize for a focused handle: signed px `delta` applied to the
	 * boundary header's column (leaf or group). Clamps and fires persist.
	 */
	onResizeKeyboardNudge?: (columnId: string, delta: number) => void;
	/**
	 * Which columns the user chose to show. Collapsing a group hides columns
	 * without changing this.
	 */
	columnVisibility: ColumnVisibilityState;
	/**
	 * Every consumer leaf column id: `columnOrder` (controlled or tracked) completed with the
	 * unlisted leaves. Sticky columns render first, in this order only with `reorderableColumns`.
	 */
	columnOrder: string[];
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const DsTableContext = createContext<DsTableContextType<any, any> | null>(null);

export const useDsTableContext = <TData extends RowData, TValue>(): DsTableContextType<TData, TValue> => {
	const context = useContext(DsTableContext);
	if (!context) {
		throw new Error('useDsTableContext must be used within DsTable');
	}
	return context as DsTableContextType<TData, TValue>;
};

interface DsTableContextProviderDerived {
	grouping: {
		collapsedColumnGroups: string[];
		onToggleColumnGroup: (groupId: string) => void;
	};
	resize: DsTableResizeContextSlice;
	columnVisibility: ColumnVisibilityState;
	columnOrder: string[];
}

export interface DsTableContextProviderProps<TData extends RowData, TValue> {
	tableProps: DsTablePropsWithDefaults<TData, TValue>;
	derived: DsTableContextProviderDerived;
	children: ReactNode;
}

/**
 * Assembles {@link DsTableContext} from public table props plus derived grouping
 * and resize slices. Owns inline-edit state. Picks context fields from
 * `tableProps` and ignores the rest (`columns`, `data`, etc.).
 */
export const DsTableContextProvider = <TData extends RowData, TValue>({
	tableProps,
	derived,
	children,
}: DsTableContextProviderProps<TData, TValue>) => {
	const {
		stickyHeader,
		bordered,
		fullWidth,
		rowSize,
		expandable,
		selectable,
		reorderable,
		showSelectAllCheckbox,
		loading,
		onRowClick,
		onRowDoubleClick,
		primaryRowActions,
		secondaryRowActions,
		renderExpandedRow,
		virtualized,
		activeRowId,
		locale,
		onCellEdit,
		onCellValidate,
		columnDisplay,
		reorderableColumns,
	} = tableProps;

	const { collapsedColumnGroups, onToggleColumnGroup } = derived.grouping;
	const { columnVisibility, columnOrder } = derived;
	const {
		resizableColumns,
		resizeSizingReady,
		scrollContainerRef,
		onResizeHover,
		onResizeDragStart,
		onResizeReset,
		onResizeKeyboardNudge,
	} = derived.resize;

	const { editing, beginEdit, setDraft, commit, cancel } = useEditingState<TData, TValue>(
		onCellEdit,
		onCellValidate,
	);

	const contextValue: DsTableContextType<TData, TValue> = useMemo(
		() => ({
			stickyHeader,
			bordered,
			fullWidth,
			rowSize,
			expandable,
			selectable,
			reorderable,
			showSelectAllCheckbox,
			loading,
			onRowClick: loading ? undefined : onRowClick,
			onRowDoubleClick: loading ? undefined : onRowDoubleClick,
			primaryRowActions,
			secondaryRowActions,
			renderExpandedRow,
			virtualized,
			activeRowId,
			collapsedColumnGroups,
			onToggleColumnGroup,
			columnVisibility,
			columnOrder,
			columnDisplay,
			reorderableColumns,
			locale,
			onCellEdit,
			resizableColumns,
			resizeSizingReady,
			scrollContainerRef,
			onResizeHover,
			onResizeDragStart,
			onResizeReset,
			onResizeKeyboardNudge,
			editing,
			beginEdit,
			setDraft,
			commit,
			cancel,
		}),
		[
			stickyHeader,
			bordered,
			fullWidth,
			rowSize,
			expandable,
			selectable,
			reorderable,
			showSelectAllCheckbox,
			loading,
			onRowClick,
			onRowDoubleClick,
			primaryRowActions,
			secondaryRowActions,
			renderExpandedRow,
			virtualized,
			activeRowId,
			collapsedColumnGroups,
			onToggleColumnGroup,
			columnVisibility,
			columnOrder,
			columnDisplay,
			reorderableColumns,
			locale,
			onCellEdit,
			resizableColumns,
			resizeSizingReady,
			scrollContainerRef,
			onResizeHover,
			onResizeDragStart,
			onResizeReset,
			onResizeKeyboardNudge,
			editing,
			beginEdit,
			setDraft,
			commit,
			cancel,
		],
	);

	return <DsTableContext.Provider value={contextValue}>{children}</DsTableContext.Provider>;
};

DsTableContextProvider.displayName = 'DsTableContextProvider';
