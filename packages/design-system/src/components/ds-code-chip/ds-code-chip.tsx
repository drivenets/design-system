import { useId, useRef, useState, type MouseEvent } from 'react';
import classNames from 'classnames';

import { DsButtonV3 } from '../ds-button-v3';
import { mergeRefs } from '../../utils/merge-refs';
import { DsDropdownMenu, type DsDropdownMenuPositioning } from '../ds-dropdown-menu';
import { DsIcon } from '../ds-icon';
import { DsTooltip } from '../ds-tooltip';
import { DsTypography } from '../ds-typography';
import styles from './ds-code-chip.module.scss';
import {
	codeChipTypes,
	type CodeChipType,
	type DsCodeChipLocale,
	type DsCodeChipProps,
} from './ds-code-chip.types';

interface TypeStrings {
	label: string;
	tooltip: string;
	option: string;
	optionDescription: string;
}

const getStrings = (locale: DsCodeChipLocale): Record<CodeChipType, TypeStrings> => ({
	variable: {
		label: locale.variableLabel ?? 'variable',
		tooltip: locale.variableTooltip ?? 'Resolved at runtime',
		option: locale.variableOption ?? 'Resolve as variable',
		optionDescription: locale.variableOptionDescription ?? 'Replaced with the value at runtime',
	},
	literal: {
		label: locale.literalLabel ?? 'literal',
		tooltip: locale.literalTooltip ?? 'Passed unchanged',
		option: locale.literalOption ?? 'Pass as-is',
		optionDescription: locale.literalOptionDescription ?? 'Passed unchanged',
	},
});

const stopPropagation = (event: MouseEvent) => event.stopPropagation();

/**
 * @summary Inline chip for one stored expression, marked as a variable or a literal
 *
 * Use it inside a line of text or a field, once per expression such as `{{order.id}}`.
 * A `variable` is resolved at runtime and a `literal` is passed on unchanged; the
 * background color, the tooltip and the accessible name tell them apart. With
 * `onTypeChange` a button shows on hover and keyboard focus and opens a menu for
 * switching the type. Clicks on the chip text are left to the parent.
 */
const DsCodeChip = ({
	ref,
	className,
	style,
	value,
	type = 'variable',
	locale = {},
	onTypeChange,
}: DsCodeChipProps) => {
	const [menuOpen, setMenuOpen] = useState(false);
	const chipRef = useRef<HTMLSpanElement>(null);
	const hintId = useId();
	const strings = getStrings(locale);
	const { label, tooltip } = strings[type];

	if (!onTypeChange) {
		return (
			<DsTooltip content={tooltip} placement="bottom">
				<span ref={ref} className={classNames(styles.root, className)} style={style} data-type={type}>
					<span className={styles.value}>{value}</span>
					<span className={styles.visuallyHidden}>, {label}</span>
				</span>
			</DsTooltip>
		);
	}

	const handleSelect = (selected: string) => {
		const nextType = codeChipTypes.find((option) => option === selected);

		if (nextType && nextType !== type) {
			onTypeChange(nextType);
		}
	};

	// The button sticks out above the chip; anchored to it alone, the menu would cover the value.
	const getMenuAnchorRect: DsDropdownMenuPositioning['getAnchorRect'] = (trigger) => {
		const chip = chipRef.current;

		if (!chip || !(trigger instanceof HTMLElement)) {
			return null;
		}

		const chipRect = chip.getBoundingClientRect();
		const triggerRect = trigger.getBoundingClientRect();
		const top = Math.min(chipRect.top, triggerRect.top);

		return { x: triggerRect.left, y: top, width: triggerRect.width, height: chipRect.bottom - top };
	};

	return (
		<DsDropdownMenu.Root
			open={menuOpen}
			positioning={{ getAnchorRect: getMenuAnchorRect }}
			onOpenChange={setMenuOpen}
			onSelect={handleSelect}
		>
			<DsTooltip content={tooltip} placement="bottom" disabled={menuOpen}>
				<span
					ref={mergeRefs(ref, chipRef)}
					className={classNames(styles.root, className)}
					style={style}
					data-type={type}
					data-menu-open={menuOpen || undefined}
				>
					<span className={styles.value} aria-hidden="true">
						{value}
					</span>
					<span className={styles.toggle}>
						<DsDropdownMenu.Trigger asChild>
							<DsButtonV3
								variant="tertiary"
								size="tiny"
								icon="data_object"
								aria-label={`${value}, ${label}`}
								aria-describedby={hintId}
								onClick={stopPropagation}
							/>
						</DsDropdownMenu.Trigger>
					</span>
					{/* The tooltip describes the chip only while open; the focused button needs the hint itself. */}
					<span id={hintId} hidden>
						{tooltip}
					</span>
				</span>
			</DsTooltip>
			<DsDropdownMenu.Content>
				{codeChipTypes.map((option) => (
					<DsDropdownMenu.Item
						key={option}
						value={option}
						selected={option === type}
						onClick={stopPropagation}
					>
						<span className={styles.option}>
							<DsTypography variant="body-sm-reg">{strings[option].option}</DsTypography>
							<DsTypography variant="body-xs-reg" color="secondary">
								{strings[option].optionDescription}
							</DsTypography>
						</span>
						{option === type && (
							<DsDropdownMenu.ItemIndicator>
								<DsIcon icon="check" aria-hidden />
							</DsDropdownMenu.ItemIndicator>
						)}
					</DsDropdownMenu.Item>
				))}
			</DsDropdownMenu.Content>
		</DsDropdownMenu.Root>
	);
};

DsCodeChip.displayName = 'DsCodeChip';

export default DsCodeChip;
