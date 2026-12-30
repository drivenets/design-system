import styles from './ds-table-bottom-row.module.scss';
import { TableCell, TableRow } from '../core-table';
import type { DsTableBottomRowProps } from './ds-table-bottom-row.types';

export const DsTableBottomRow = ({ ref, index, columnCount, children }: DsTableBottomRowProps) => (
	<TableRow ref={ref} data-index={index} className={styles.row}>
		<TableCell colSpan={columnCount} className={styles.cell}>
			<div className={styles.content}>{children}</div>
		</TableCell>
	</TableRow>
);
