import type { ReactNode, Ref } from 'react';

export interface DsTableBottomRowProps {
	ref?: Ref<HTMLTableRowElement>;
	/**
	 * Index of the row in the virtualizer, which reads it to measure the row.
	 */
	index: number;
	/**
	 * Number of visible columns the content spans.
	 */
	columnCount: number;
	children: ReactNode;
}
