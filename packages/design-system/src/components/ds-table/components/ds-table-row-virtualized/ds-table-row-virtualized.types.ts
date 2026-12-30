import { type RefCallback } from 'react';
import { type RowData } from '@tanstack/react-table';
import { type VirtualItem } from '@tanstack/react-virtual';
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
	 * Registers the rendered `<tr>` with the virtualizer, which measures and
	 * positions it.
	 */
	rowRef: RefCallback<HTMLTableRowElement>;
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
