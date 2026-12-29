import { type RefObject } from 'react';
import { type RowData } from '@tanstack/react-table';
import { type VirtualItem, type Virtualizer } from '@tanstack/react-virtual';
import type { DsRow } from '../../ds-table-features';

export interface DsTableRowVirtualizedProps<TData extends RowData> {
	/**
	 * TanStack Table row model for this visual row.
	 */
	row: DsRow<TData>;
	/**
	 * Whether this row is currently part of the selection.
	 */
	isSelected: boolean;
	/**
	 * Shared ref that maps row ids to their rendered `<tr>` elements. The row
	 * registers itself here on mount so the virtualizer can measure heights and
	 * reference rows by id.
	 */
	rowsMapRef: RefObject<Map<string, HTMLTableRowElement>>;
	/**
	 * Shared ref that caches the measured height of each row by id, so the
	 * virtualizer can preserve layout across remounts.
	 */
	rowHeightsMapRef: RefObject<Map<string, number>>;
	/**
	 * TanStack virtualizer driving the scroll window for the table body.
	 */
	rowVirtualizer: Virtualizer<HTMLElement, HTMLTableRowElement>;
	/**
	 * Virtual item descriptor for this row (index, start, size) from the virtualizer.
	 */
	virtualRow: VirtualItem;
	/**
	 * Whether this row renders expanded-row content (e.g., detail panel under the
	 * parent row) rather than a regular data row. Click handlers stop propagation
	 * when true to avoid triggering the parent's `onRowClick`.
	 * @default false
	 */
	isExpandedRowContent?: boolean;
	/**
	 * Whether this row is the placeholder shown while infinite scroll loads more
	 * rows. It renders skeleton cells, is hidden from assistive technology, and
	 * never runs consumer row callbacks.
	 * @default false
	 */
	isLoadingRow?: boolean;
}
