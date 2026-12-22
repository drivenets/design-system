import type { RowData } from '@tanstack/react-table';
import type React from 'react';
import { DsCheckbox } from '../../../ds-checkbox';
import stylesShared from '../../styles/shared/ds-table-shared.module.scss';
import styles from './ds-table-header-selectable-cell.module.scss';
import { useDsTableContext } from '../../context/ds-table-context';
import { defaultDsTableLocale } from '../../ds-table.types';
import type { DsTableHeaderSelectableCellProps } from './ds-table-header-selectable-cell.types';

export const DsTableHeaderSelectableCell = <TData extends RowData>({
	table,
}: DsTableHeaderSelectableCellProps<TData>) => {
	const { locale } = useDsTableContext();
	const { selectAllRows } = { ...defaultDsTableLocale, ...locale };
	const checked = table.getIsAllRowsSelected()
		? true
		: table.getIsSomeRowsSelected()
			? 'indeterminate'
			: false;

	return (
		<DsCheckbox
			className={stylesShared.checkboxContainer}
			aria-label={selectAllRows}
			checked={checked}
			onCheckedChange={(nextChecked) => table.toggleAllRowsSelected(!!nextChecked)}
			onClick={(e) => e.stopPropagation()}
			onDoubleClick={(e: React.MouseEvent) => e.stopPropagation()}
		/>
	);
};

export const DsTableSelectHeaderLabel = () => {
	const { locale } = useDsTableContext();

	return <span className={styles.visuallyHidden}>{{ ...defaultDsTableLocale, ...locale }.rowSelection}</span>;
};
