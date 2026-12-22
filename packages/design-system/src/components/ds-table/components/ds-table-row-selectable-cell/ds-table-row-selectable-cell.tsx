import type { RowData } from '@tanstack/react-table';
import type React from 'react';
import { DsCheckbox } from '../../../ds-checkbox';
import stylesShared from '../../styles/shared/ds-table-shared.module.scss';
import { useDsTableContext } from '../../context/ds-table-context';
import { defaultDsTableLocale } from '../../ds-table.types';
import type { DsTableRowSelectableCellProps } from './ds-table-row-selectable-cell.types';

export const DsTableRowSelectableCell = <TData extends RowData>({
	row,
}: DsTableRowSelectableCellProps<TData>) => {
	const { locale } = useDsTableContext();
	const { selectRow } = { ...defaultDsTableLocale, ...locale };

	return (
		<DsCheckbox
			className={stylesShared.checkboxContainer}
			aria-label={selectRow}
			checked={row.getIsSelected()}
			disabled={!row.getCanSelect()}
			onCheckedChange={(checked) => row.toggleSelected(!!checked)}
			onClick={(e) => e.stopPropagation()}
			onDoubleClick={(e: React.MouseEvent) => e.stopPropagation()}
		/>
	);
};
