import { type MouseEvent, useId } from 'react';
import classNames from 'classnames';
import { DsIcon } from '../ds-icon';
import { DsTag } from '../ds-tag';
import type { DsLayerControlProps, LayerControlLocale } from './ds-layer-control.types';
import styles from './ds-layer-control.module.scss';

const defaultLocale: Required<LayerControlLocale> = Object.freeze({
	openLabel: (label: string) => `Open ${label}`,
	selectedCount: (count: number) => `${String(count)} selected`,
	removeItemLabel: (itemLabel: string) => `Remove ${itemLabel}`,
});

/**
 * @summary Row for one map layer in a map panel: the layer name, how many values are selected, a way to open the layer's values, and the selected values as removable tags.
 *
 * Stack one per layer and render them from your layers config. The row fills the width of its container
 * and grows when the tags wrap. It holds no state: opening the list of values and changing the selection
 * are up to the consumer. To pick the values themselves use a checkbox list, and for a single choice use `DsSelect`.
 */
const DsLayerControl = ({
	ref,
	label,
	items = [],
	showCount = true,
	disabled = false,
	locale,
	className,
	style,
	onOpen,
	onItemRemove,
}: DsLayerControlProps) => {
	const countId = useId();
	const { openLabel, selectedCount, removeItemLabel } = { ...defaultLocale, ...locale };
	const countVisible = showCount && !disabled;

	const handleOpen = (event: MouseEvent<HTMLButtonElement>) => {
		if (disabled) {
			return;
		}

		onOpen?.(event);
	};

	return (
		<div
			ref={ref}
			className={classNames(styles.layerControl, className)}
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
						<span aria-hidden="true">{items.length}</span>
						<span id={countId} className={styles.visuallyHidden}>
							{selectedCount(items.length)}
						</span>
					</span>
				)}
				<DsIcon icon="chevron_right" size="tiny" className={styles.chevron} aria-hidden="true" />
			</button>

			{items.length > 0 && (
				<ul className={styles.items}>
					{items.map((item) => (
						<li key={item.id} className={styles.item}>
							<DsTag
								className={styles.tag}
								label={item.label}
								slots={item.icon ? { icon: item.icon } : undefined}
								disabled={disabled}
								locale={{ deleteAriaLabel: removeItemLabel(item.label) }}
								onDelete={
									onItemRemove
										? () => {
												onItemRemove(item);
											}
										: undefined
								}
							/>
						</li>
					))}
				</ul>
			)}
		</div>
	);
};

DsLayerControl.displayName = 'DsLayerControl';

export default DsLayerControl;
