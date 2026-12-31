/* eslint-disable react-hooks/preserve-manual-memoization -- `ds-table/` is excluded from the React Compiler build. */
import * as React from 'react';
import { useImperativeHandle, useMemo } from 'react';
import {
	type RowSelectionState,
	type ColumnFiltersState,
	useTable,
	type ColumnVisibilityState,
	functionalUpdate,
	type Updater,
} from '@tanstack/react-table';
import classnames from 'classnames';
import { Table, TableBody, TableCell, TableRow } from './components/core-table';
import { DsBulkActions } from '../ds-bulk-actions';
import { DsTableHeader } from './components/ds-table-header';
import { DsTableResizeOverlay } from './components/ds-table-resize-overlay';
import styles from './ds-table.module.scss';
import type { DsDataTableProps, DsTableRowSize } from './ds-table.types';
import { applyDsTableDefaults } from './ds-table-defaults';
import { dsTableFeatures, type DsColumnDef, type DsTableInstance } from './ds-table-features';
import { DsTableRow } from './components/ds-table-row';
import { useDragAndDrop } from './hooks/use-drag-and-drop';
import { useColumnResize } from './hooks/use-column-resize';
import { useColumnOrder } from './hooks/use-column-order';
import { useTableVisibleWidth } from './hooks/use-table-visible-width';
import { useStickyScrollState } from './hooks/use-sticky-scroll-state';
import { DsTableContextProvider } from './context/ds-table-context';
import { DsTableBodyVirtualized } from './components/ds-table-body-virtualized';
import { useColumnGroups } from './grouping';
import { DsEmptyState } from '../ds-empty-state';
import { getRowActionsColumnWidth, getUtilityColumnSizing } from './utils/column-size';
import { createSkeletonRows, getAugmentedColumns, toSkeletonColumns } from './utils/table-columns';
import { createTableApi } from './utils/table-api';
import { toRowSelectionState } from './utils/row-selection';
import { areBodiesFrozen } from './utils/frozen-body';
import { BULK_ACTIONS_RESERVED_SPACE } from './utils/constants';

// Row size to pixel height mapping (matches CSS variables)
const ROW_SIZE_HEIGHT_MAP: Record<DsTableRowSize, number> = {
	small: 36,
	medium: 48,
	large: 64,
	auto: 48,
};

/**
 * Design system Table component
 */
const DsTable = <TData extends { id: string }, TValue>(props: DsDataTableProps<TData, TValue>) => {
	const tableProps = applyDsTableDefaults(props);
	const {
		ref,
		columns: rawColumns,
		data: tableData,
		controls,
		virtualized,
		virtualizedOptions,
		className,
		emptyState,
		bordered,
		fullWidth,
		rowSize,
		loading,
		expandable,
		selectable,
		showSelectAllCheckbox,
		onSelectionChange,
		rowSelection: externalRowSelection,
		defaultRowSelection,
		initialSorting,
		enableSortingRemoval,
		onSortingChange,
		onScroll,
		actions,
		reorderable,
		onOrderChange,
		columnFilters: externalColumnFilters,
		onColumnFiltersChange,
		columnVisibility: externalColumnVisibility,
		onColumnVisibilityChange,
		collapsedColumnGroups: externalCollapsedColumnGroups,
		onCollapsedColumnGroupsChange,
		infiniteScroll,
		resizableColumns,
		columnSizing,
		onColumnSizingChange,
		selectableColumnWidth,
		expandableColumnWidth,
		reorderableColumnWidth,
		primaryRowActions,
		secondaryRowActions,
		columnDisplay,
		reorderableColumns,
		columnOrder: externalColumnOrder,
		onColumnOrderChange,
		stickyColumns: externalStickyColumns,
		onStickyColumnsChange,
		stickyUtilityColumns,
	} = tableProps;
	// Column defs are invariant in `TValue`; widen like TanStack's `columnHelper.columns`.
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	const columnsProp: DsColumnDef<TData, any>[] = rawColumns;
	const [data, setData] = React.useState(tableData);
	const [internalColumnFilters, setInternalColumnFilters] = React.useState<ColumnFiltersState>([]);
	const [internalColumnVisibility, setInternalColumnVisibility] = React.useState<ColumnVisibilityState>({});

	const { DragWrapper, SortableWrapper } = useDragAndDrop<TData>({
		isDragEnabled: reorderable && !virtualized,
		onOrderChange: (newData) => {
			setData(newData);
			onOrderChange?.(newData);
		},
		items: data,
	});

	const columnFilters = externalColumnFilters ?? internalColumnFilters;
	const handleColumnFiltersChange = (updater: Updater<ColumnFiltersState>) => {
		const newFilters = functionalUpdate(updater, columnFilters);

		if (externalColumnFilters === undefined) {
			setInternalColumnFilters(newFilters);
		}

		onColumnFiltersChange?.(newFilters);
	};

	const isSelectionControlled = externalRowSelection !== undefined;
	const controlledRowSelection = useMemo(
		() => (externalRowSelection ? toRowSelectionState(externalRowSelection) : undefined),
		[externalRowSelection],
	);
	const [initialRowSelection] = React.useState(() =>
		defaultRowSelection ? toRowSelectionState(defaultRowSelection) : undefined,
	);
	// Changes made in one tick build on each other; after it the prop is the base again, even if the parent rejected them.
	const pendingRowSelectionRef = React.useRef<RowSelectionState | undefined>(undefined);
	const handleRowSelectionChange = (updater: Updater<RowSelectionState>) => {
		const nextRowSelection = functionalUpdate(
			updater,
			pendingRowSelectionRef.current ?? controlledRowSelection ?? {},
		);

		if (pendingRowSelectionRef.current === undefined) {
			queueMicrotask(() => {
				pendingRowSelectionRef.current = undefined;
			});
		}

		pendingRowSelectionRef.current = nextRowSelection;
		onSelectionChange?.(nextRowSelection);
	};

	const baseColumnVisibility = externalColumnVisibility ?? internalColumnVisibility;
	// Applied to the consumer's visibility only, so collapsed groups never leak into it.
	const handleColumnVisibilityChange = (updater: Updater<ColumnVisibilityState>) => {
		const newVisibility = functionalUpdate(updater, baseColumnVisibility);

		if (externalColumnVisibility === undefined) {
			setInternalColumnVisibility(newVisibility);
		}

		onColumnVisibilityChange?.(newVisibility);
	};

	const { collapsedColumnGroups, toggleColumnGroup, collapsedVisibility } = useColumnGroups({
		columns: columnsProp,
		collapsedColumnGroups: externalCollapsedColumnGroups,
		onCollapsedColumnGroupsChange,
	});

	const columnVisibility = useMemo(
		() => ({ ...baseColumnVisibility, ...collapsedVisibility }),
		[baseColumnVisibility, collapsedVisibility],
	);

	// Boolean flags only — an inline `selectable` / `expandable` callback must
	// not rebuild column defs (and remount cells) on every parent render.
	const hasSelectColumn = Boolean(selectable);
	const hasExpanderColumn = Boolean(expandable);
	// Width from counts only — inline action arrays must not rebuild column defs.
	const rowActionsColumnWidth = getRowActionsColumnWidth(
		primaryRowActions.length,
		(secondaryRowActions?.length ?? 0) > 0,
	);
	const columns = useMemo(
		() =>
			getAugmentedColumns(columnsProp, {
				selectable: hasSelectColumn,
				expandable: hasExpanderColumn,
				reorderable,
				virtualized,
				showSelectAllCheckbox,
				selectableColumnWidth,
				expandableColumnWidth,
				reorderableColumnWidth,
				rowActionsColumnWidth,
				columnDisplay,
			}),
		[
			columnsProp,
			hasSelectColumn,
			hasExpanderColumn,
			reorderable,
			virtualized,
			showSelectAllCheckbox,
			selectableColumnWidth,
			expandableColumnWidth,
			reorderableColumnWidth,
			rowActionsColumnWidth,
			columnDisplay,
		],
	);

	const {
		columnOrder,
		tableColumnOrder,
		columnPinning,
		onColumnOrderChange: handleColumnOrderChange,
		onColumnPinningChange: handleColumnPinningChange,
	} = useColumnOrder({
		columnDefs: columnsProp,
		tableColumnDefs: columns,
		columnOrder: externalColumnOrder,
		onColumnOrderChange,
		stickyColumns: externalStickyColumns,
		onStickyColumnsChange,
		stickyUtilityColumns,
		reorderEnabled: reorderableColumns && columnDisplay,
	});

	const skeletonColumns = useMemo(() => toSkeletonColumns(columns), [columns]);
	const skeletonData = useMemo(() => createSkeletonRows<TData>(), []);
	const utilityColumnSizing = useMemo(() => getUtilityColumnSizing(columns), [columns]);
	const sourceDataLength = (reorderable ? data : tableData).length;
	const inferredEmptyState = useMemo(
		() => <DsEmptyState variant={sourceDataLength === 0 ? 'noData' : 'noMatches'} />,
		[sourceDataLength],
	);
	const resolvedEmptyState = emptyState ?? inferredEmptyState;

	const resize = useColumnResize<TData>({
		enabled: resizableColumns,
		columnSizing,
		onColumnSizingChange,
		columns,
		columnVisibility,
		utilityColumnSizing,
	});

	const table = useTable({
		features: dsTableFeatures,
		data: loading ? skeletonData : reorderable ? data : tableData,
		columns: loading ? skeletonColumns : columns,
		onColumnFiltersChange: handleColumnFiltersChange,
		onColumnVisibilityChange: handleColumnVisibilityChange,
		onColumnPinningChange: handleColumnPinningChange,
		onColumnOrderChange: handleColumnOrderChange,
		getRowId: (row) => row.id,
		// TanStack resets expansion whenever `data` changes identity; keep it across re-renders.
		autoResetExpanded: false,
		getRowCanExpand: typeof expandable === 'function' ? (row) => expandable(row.original) : () => expandable,
		...resize.tableOptions,
		initialState: {
			...resize.tableOptions.initialState,
			...(initialSorting ? { sorting: initialSorting } : {}),
			...(initialRowSelection && !isSelectionControlled ? { rowSelection: initialRowSelection } : {}),
		},
		state: {
			columnFilters,
			columnVisibility,
			columnPinning,
			columnOrder: tableColumnOrder,
			...(controlledRowSelection ? { rowSelection: controlledRowSelection } : {}),
		},
		// Always passed: TanStack merges options, so an omitted handler would keep the controlled one.
		onRowSelectionChange: (updater) => {
			if (isSelectionControlled) {
				handleRowSelectionChange(updater);
				return;
			}

			table.baseAtoms.rowSelection.set((old) => functionalUpdate(updater, old));
		},
		enableSortingRemoval,
		enableRowSelection: typeof selectable === 'function' ? (row) => selectable(row.original) : selectable,
	});

	const onSortingChangeRef = React.useRef(onSortingChange);
	onSortingChangeRef.current = onSortingChange;

	React.useEffect(() => {
		const { unsubscribe } = table.atoms.sorting.subscribe((nextSorting) =>
			onSortingChangeRef.current?.(nextSorting),
		);
		return unsubscribe;
	}, [table.atoms.sorting]);

	const onSelectionChangeRef = React.useRef(onSelectionChange);
	onSelectionChangeRef.current = onSelectionChange;
	const isSelectionControlledRef = React.useRef(isSelectionControlled);
	isSelectionControlledRef.current = isSelectionControlled;

	React.useEffect(() => {
		// A controlled table reports changes from `onRowSelectionChange`; the atom only mirrors the prop.
		const { unsubscribe } = table.atoms.rowSelection.subscribe((nextRowSelection) => {
			if (!isSelectionControlledRef.current) {
				onSelectionChangeRef.current?.(nextRowSelection);
			}
		});
		return unsubscribe;
	}, [table.atoms.rowSelection]);

	const { rowSelection } = table.state;

	const { columnSizeVars, activeResize, context: resizeContext } = resize.bind(table);

	useTableVisibleWidth(resizeContext.scrollContainerRef);
	useStickyScrollState(resizeContext.scrollContainerRef);

	// `useTable` returns a new wrapper each render; the API only calls methods bound to the instance.
	const [tableApi] = React.useState(() => createTableApi(table));
	useImperativeHandle(ref, () => tableApi, [tableApi]);

	const { rowsById } = table.getRowModel();

	const selectedRows = Object.keys(rowSelection)
		.map((key) => rowsById[key]?.original)
		.filter((v) => !!v);

	const isBulkActionsVisible = selectable && actions.length > 0 && selectedRows.length > 0;

	return (
		<DsTableContextProvider
			tableProps={tableProps}
			derived={{
				grouping: {
					collapsedColumnGroups,
					onToggleColumnGroup: toggleColumnGroup,
				},
				resize: resizeContext,
				columnVisibility: baseColumnVisibility,
				columnOrder,
			}}
		>
			<div
				className={classnames(styles.container, isBulkActionsVisible && styles.bulkActionsVisible, className)}
			>
				{controls && <div className={styles.controls}>{controls}</div>}
				<div
					ref={resizeContext.scrollContainerRef}
					className={classnames(
						!virtualized && styles.dataTableContainer,
						virtualized && styles.virtualizedContainer,
					)}
					// Size containment drops the content width; keep the column track as the
					// intrinsic width so a fit-content parent still sizes to the columns.
					style={{ containIntrinsicInlineSize: table.getTotalSize() }}
				>
					<DragWrapper>
						<Table
							className={classnames(fullWidth && styles.fullWidth, !bordered && styles.tableNoBorder)}
							style={columnSizeVars}
						>
							<DsTableHeader table={table} />
							{virtualized ? (
								<MemoizedDsTableBodyVirtualized
									table={table}
									emptyState={resolvedEmptyState}
									estimateSize={virtualizedOptions?.estimateSize || ROW_SIZE_HEIGHT_MAP[rowSize]}
									overscan={virtualizedOptions?.overscan}
									paddingEnd={isBulkActionsVisible ? BULK_ACTIONS_RESERVED_SPACE : 0}
									onScroll={onScroll}
									rowSelection={rowSelection}
									infiniteScroll={infiniteScroll}
								/>
							) : (
								<MemoizedDsTableRowsBody
									table={table}
									loading={loading}
									rowSelection={rowSelection}
									emptyState={resolvedEmptyState}
									SortableWrapper={SortableWrapper}
								/>
							)}
						</Table>
					</DragWrapper>
					{activeResize ? (
						<DsTableResizeOverlay offset={activeResize.offset} phase={activeResize.phase} />
					) : null}
				</div>
				{selectable && actions.length > 0 && (
					<DsBulkActions
						placement="floating"
						selectedCount={selectedRows.length}
						onClearSelection={() => table.resetRowSelection(true)}
					>
						{actions.map((action, index) => (
							<DsBulkActions.Item
								key={`${action.label}-${String(index)}`}
								icon={action.icon}
								label={action.label}
								onClick={() => action.onClick(selectedRows)}
							/>
						))}
					</DsBulkActions>
				)}
			</div>
		</DsTableContextProvider>
	);
};

interface DsTableRowsBodyProps<TData extends { id: string }> {
	table: DsTableInstance<TData>;
	loading: boolean;
	rowSelection: RowSelectionState;
	emptyState?: React.ReactNode;
	SortableWrapper: React.ComponentType<React.PropsWithChildren>;
}

const DsTableRowsBody = <TData extends { id: string }>({
	table,
	loading,
	rowSelection,
	emptyState,
	SortableWrapper,
}: DsTableRowsBodyProps<TData>) => {
	const { rows } = table.getRowModel();
	const columnCount = table.getVisibleLeafColumns().length;

	return (
		<TableBody aria-busy={loading || undefined}>
			<SortableWrapper>
				{rows.length ? (
					rows.map((row) => <DsTableRow key={row.id} row={row} isSelected={!!rowSelection[row.id]} />)
				) : (
					<TableRow className={styles.emptyStateRow}>
						<TableCell colSpan={columnCount} className={styles.emptyState}>
							{emptyState}
						</TableCell>
					</TableRow>
				)}
			</SortableWrapper>
		</TableBody>
	);
};

const MemoizedDsTableRowsBody = React.memo(DsTableRowsBody, areBodiesFrozen) as typeof DsTableRowsBody;

const MemoizedDsTableBodyVirtualized = React.memo(
	DsTableBodyVirtualized,
	areBodiesFrozen,
) as typeof DsTableBodyVirtualized;

DsTable.displayName = 'DsTable';

export default DsTable;
