import { Children, type MouseEvent, useId } from 'react';
import classNames from 'classnames';
import { DsIcon } from '../ds-icon';
import type { DsSelectionSummaryProps, SelectionSummaryLocale } from './ds-selection-summary.types';
import styles from './ds-selection-summary.module.scss';

const defaultLocale: Required<SelectionSummaryLocale> = Object.freeze({
	openLabel: (label: string) => `Open ${label}`,
	selectedCount: (count: number) => `${String(count)} selected`,
});

/**
 * @summary Row that sums up one selection: a label, how many values are selected, a button that opens the full list of values, and the selected values as tags.
 *
 * Stack one per group of values, e.g. one per filter or per layer of a map. The row fills the width of
 * its container and grows when the tags wrap. It holds no state: opening the list of values and changing
 * the selection are up to the consumer. To pick the values themselves use a checkbox list, and for a
 * single choice use `DsSelect`.
 */
const DsSelectionSummary = ({
	ref,
	label,
	count,
	disabled = false,
	locale,
	className,
	style,
	children,
	onOpen,
}: DsSelectionSummaryProps) => {
	const countId = useId();
	const { openLabel, selectedCount } = { ...defaultLocale, ...locale };
	const countVisible = count !== undefined && !disabled;
	const tags = Children.toArray(children);

	const handleOpen = (event: MouseEvent<HTMLButtonElement>) => {
		if (disabled) {
			return;
		}

		onOpen?.(event);
	};

	return (
		<div
			ref={ref}
			className={classNames(styles.selectionSummary, className)}
			style={style}
			data-disabled={disabled || undefined}
		>
			<button
				type="button"
				className={styles.header}
				aria-label={openLabel(label)}
				aria-describedby={countVisible ? countId : undefined}
				aria-disabled={disabled || undefined}
				onClick={handleOpen}
			>
				<span className={styles.label}>{label}</span>
				{countVisible && (
					<span className={styles.count}>
						<span aria-hidden="true">{count}</span>
						<span id={countId} className={styles.visuallyHidden}>
							{selectedCount(count)}
						</span>
					</span>
				)}
				<DsIcon icon="chevron_right" size="tiny" className={styles.chevron} aria-hidden="true" />
			</button>

			{tags.length > 0 && (
				<ul className={styles.items}>
					{Children.map(tags, (tag) => (
						<li className={styles.item}>{tag}</li>
					))}
				</ul>
			)}
		</div>
	);
};

DsSelectionSummary.displayName = 'DsSelectionSummary';

export default DsSelectionSummary;
