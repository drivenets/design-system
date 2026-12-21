import { Accordion, useAccordionItemContext } from '@ark-ui/react/accordion';
import classNames from 'classnames';
import type { KeyboardEvent } from 'react';

import { DsIcon } from '../ds-icon';
import styles from './ds-accordion.module.scss';
import type {
	DsAccordionContentProps,
	DsAccordionItemProps,
	DsAccordionProps,
	DsAccordionTriggerProps,
} from './ds-accordion.types';

/**
 * @summary A list of header rows that each show or hide the content below them
 *
 * Use it to reveal secondary content on demand, or to group related items
 * under titled rows. Compose it from `DsAccordion.Item`, `DsAccordion.Trigger`
 * and `DsAccordion.Content`. Items open independently unless `multiple` is
 * `false`, and an accordion placed in the content of an item is nested under it.
 */
const DsAccordion = ({
	ref,
	className,
	style,
	children,
	value,
	defaultValue,
	multiple = true,
	disabled = false,
	onValueChange,
	...rest
}: DsAccordionProps) => (
	<Accordion.Root
		{...rest}
		ref={ref}
		className={classNames(styles.root, className)}
		style={style}
		value={value}
		defaultValue={defaultValue}
		multiple={multiple}
		disabled={disabled}
		collapsible
		lazyMount
		unmountOnExit
		onValueChange={(details) => onValueChange?.(details.value)}
	>
		{children}
	</Accordion.Root>
);

// The parts are exported for Storybook's props tables: react-docgen skips components that aren't exported.
/**
 * One section of a `DsAccordion`: a header and the content it shows or hides.
 */
export const DsAccordionItem = ({
	ref,
	className,
	style,
	children,
	value,
	disabled,
	...rest
}: DsAccordionItemProps) => (
	<Accordion.Item
		{...rest}
		ref={ref}
		className={classNames(styles.item, className)}
		style={style}
		value={value}
		disabled={disabled}
	>
		{children}
	</Accordion.Item>
);

const focusTargets: Record<string, (index: number, count: number) => number> = {
	ArrowDown: (index, count) => (index + 1) % count,
	ArrowUp: (index, count) => (index - 1 + count) % count,
	Home: () => 0,
	End: (_index, count) => count - 1,
};

// Zag ignores keys on a disabled header, which stays focusable here, so focus would get stuck on it.
const moveFocusFromDisabledHeader = (event: KeyboardEvent<HTMLButtonElement>) => {
	const target = focusTargets[event.key];
	const header = event.currentTarget;
	const ownerId = header.dataset.ownedby;

	if (!target || !ownerId) {
		return;
	}

	event.preventDefault();

	const headers = Array.from(
		header.ownerDocument.querySelectorAll<HTMLElement>(
			`[data-controls][data-ownedby="${CSS.escape(ownerId)}"]`,
		),
	);

	headers[target(headers.indexOf(header), headers.length)]?.focus();
};

/**
 * Header row of a `DsAccordion.Item`. Opens and closes the item's content.
 */
export const DsAccordionTrigger = ({
	ref,
	className,
	style,
	children,
	endAdornment,
	onKeyDown,
	...rest
}: DsAccordionTriggerProps) => {
	const { disabled } = useAccordionItemContext();

	const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
		onKeyDown?.(event);

		if (disabled && !event.defaultPrevented) {
			moveFocusFromDisabledHeader(event);
		}
	};

	return (
		<Accordion.ItemTrigger
			{...rest}
			ref={ref}
			className={classNames(styles.header, className)}
			style={style}
			// Ark sets native `disabled`, which takes the header out of the tab order.
			disabled={false}
			aria-disabled={disabled || undefined}
			data-disabled={disabled ? '' : undefined}
			onKeyDown={handleKeyDown}
		>
			<span className={styles.title}>{children}</span>
			{endAdornment && <span className={styles.endAdornment}>{endAdornment}</span>}
			<DsIcon className={styles.chevron} icon="keyboard_arrow_right" size="small" aria-hidden="true" />
		</Accordion.ItemTrigger>
	);
};

/**
 * Content of a `DsAccordion.Item`, shown while the item is open.
 */
export const DsAccordionContent = ({ ref, className, style, children, ...rest }: DsAccordionContentProps) => (
	<Accordion.ItemContent {...rest} ref={ref} className={classNames(styles.content, className)} style={style}>
		{children}
	</Accordion.ItemContent>
);

DsAccordion.displayName = 'DsAccordion';
DsAccordionItem.displayName = 'DsAccordion.Item';
DsAccordionTrigger.displayName = 'DsAccordion.Trigger';
DsAccordionContent.displayName = 'DsAccordion.Content';

DsAccordion.Item = DsAccordionItem;
DsAccordion.Trigger = DsAccordionTrigger;
DsAccordion.Content = DsAccordionContent;

export default DsAccordion;
