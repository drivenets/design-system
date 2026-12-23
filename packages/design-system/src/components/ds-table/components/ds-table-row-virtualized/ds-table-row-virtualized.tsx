import type { RowData } from '@tanstack/react-table';
import classnames from 'classnames';
import styles from './ds-table-row-virtualized.module.scss';
import { useDsTableContext } from '../../context/ds-table-context';
import { isEditingCell } from '../../utils/editing';
import { getBodyCellLayoutProps } from '../../utils/sticky-columns';
import { getGroupBoundaryColumnIds } from '../../grouping';
import { TableCell, TableRow } from '../core-table';
import type { DsTableRowVirtualizedProps } from './ds-table-row-virtualized.types';
import { DsTableCell } from '../ds-table-cell';
import { EXPANDER_COLUMN_ID, ROW_ACTIONS_COLUMN_ID, SELECT_COLUMN_ID } from '../../utils/constants';
import { isRowExpanded } from '../../utils/row-expansion';

export const DsTableRowVirtualized = <TData extends RowData>({
	row,
	isSelected,
	rowsMapRef,
	rowHeightsMapRef,
	rowVirtualizer,
	virtualRow,
	isExpandedRowContent,
	isLoadingRow,
}: DsTableRowVirtualizedProps<TData>) => {
	const {
		bordered,
		rowSize,
		activeRowId,
		renderExpandedRow,
		onRowClick,
		onRowDoubleClick,
		loading,
		resizeSizingReady,
		editing,
	} = useDsTableContext<TData, unknown>();
	const isExpanded = !isLoadingRow && isRowExpanded(row);
	const isInteractive = !isExpandedRowContent && !isLoadingRow;
	const isActive = activeRowId === row.id;
	const visibleCells = row.getVisibleCells();
	const groupBoundaryIds = getGroupBoundaryColumnIds(visibleCells.map((cell) => cell.column));

	return (
		<TableRow
			data-index={virtualRow.index}
			aria-hidden={isLoadingRow || undefined}
			ref={(row) => {
				const key = String(virtualRow.key);

				if (row) {
					rowVirtualizer.measureElement(row); // measure dynamic row height
					rowsMapRef.current.set(key, row); // store ref for virtualizer to apply scrolling transforms

					const height = row.getBoundingClientRect().height;
					rowHeightsMapRef.current.set(key, height); // store height for virtualizer to estimate size
				} else {
					rowsMapRef.current.delete(key);
				}
			}}
			data-state={isActive ? 'active' : isSelected ? 'selected' : undefined}
			className={classnames(
				styles.row,
				{
					[styles.sizeSmall]: rowSize === 'small',
					[styles.sizeMedium]: rowSize === 'medium',
					[styles.sizeLarge]: rowSize === 'large',
					[styles.sizeAuto]: rowSize === 'auto',
				},
				isExpandedRowContent && styles.expandedRowContent,
				onRowClick && !isLoadingRow && styles.clickableRow,
				!bordered && styles.rowNoBorder,
				isExpanded && styles.expanded,
				(loading || isLoadingRow) && styles.loadingRow,
			)}
			onClick={isInteractive ? () => onRowClick?.(row.original) : undefined}
			onDoubleClick={isInteractive ? () => onRowDoubleClick?.(row.original) : undefined}
		>
			{isExpandedRowContent ? (
				<TableCell>
					<div data-expanded-content>{renderExpandedRow?.(row.original)}</div>
				</TableCell>
			) : (
				<>
					{visibleCells.map((cell) => {
						const { style: cellStyle, stickyAttributes } = getBodyCellLayoutProps(cell, !!resizeSizingReady);

						return (
							<TableCell
								key={cell.id}
								style={cellStyle}
								{...stickyAttributes}
								data-editing={isEditingCell(editing, cell) || undefined}
								className={classnames(
									styles.cell,
									cell.column.id === EXPANDER_COLUMN_ID && styles.expandableCell,
									cell.column.id === SELECT_COLUMN_ID && styles.selectableCell,
									cell.column.id === ROW_ACTIONS_COLUMN_ID && styles.rowActionsCell,
									groupBoundaryIds.has(cell.column.id) && styles.groupStart,
									!isLoadingRow &&
										typeof cell.column.columnDef.editCell === 'function' &&
										styles.editableCell,
								)}
							>
								<DsTableCell row={row} cell={cell} isLoadingRow={isLoadingRow} />
							</TableCell>
						);
					})}
				</>
			)}
		</TableRow>
	);
};
