import type { RowData } from '@tanstack/react-table';
import type React from 'react';
import classnames from 'classnames';
import { DsButton } from '../../../ds-button';
import { DsIcon } from '../../../ds-icon';
import stylesShared from '../../styles/shared/ds-table-shared.module.scss';
import { useDsTableContext } from '../../context/ds-table-context';
import { defaultDsTableLocale } from '../../ds-table.types';
import type { DsTableRowExpandableCellProps } from './ds-table-row-expandable-cell.types';
import styles from './ds-table-row-expandable-cell.module.scss';

export const DsTableRowExpandableCell = <TData extends RowData>({
	row,
	buttonClassName,
}: DsTableRowExpandableCellProps<TData>) => {
	const { locale } = useDsTableContext<TData, unknown>();
	const { expandRow, collapseRow } = { ...defaultDsTableLocale, ...locale };

	const isExpanded = row.getIsExpanded();
	const label = isExpanded ? collapseRow : expandRow;

	return (
		<DsButton
			design="v1.2"
			buttonType="tertiary"
			size="small"
			className={classnames(styles.button, buttonClassName)}
			aria-label={typeof label === 'function' ? label(row.original) : label}
			aria-expanded={isExpanded}
			onClick={(e: React.MouseEvent) => {
				e.stopPropagation();
				row.toggleExpanded();
			}}
			onDoubleClick={(e: React.MouseEvent) => {
				e.stopPropagation();
			}}
		>
			<DsIcon
				icon="chevron_right"
				size="small"
				className={classnames(stylesShared.pageButtonIcon, isExpanded && 'rotate-90')}
			/>
		</DsButton>
	);
};
