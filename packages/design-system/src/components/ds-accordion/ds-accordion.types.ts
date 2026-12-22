import type { HTMLAttributes, ReactNode, Ref } from 'react';

export interface DsAccordionProps extends Omit<HTMLAttributes<HTMLDivElement>, 'defaultValue' | 'id'> {
	ref?: Ref<HTMLDivElement>;
	/**
	 * `DsAccordion.Item` elements.
	 */
	children?: ReactNode;
	/**
	 * Values of the open items (controlled). Pair with `onValueChange`.
	 */
	value?: string[];
	/**
	 * Values of the items that are open on first render (uncontrolled).
	 */
	defaultValue?: string[];
	/**
	 * Lets several items be open at once. Set to `false` so that opening an item closes the one that was open.
	 * @default true
	 */
	multiple?: boolean;
	/**
	 * Keeps every item in its current state: the headers cannot be toggled.
	 * @default false
	 */
	disabled?: boolean;
	/**
	 * Called with the values of the open items when the user opens or closes an item.
	 */
	onValueChange?: (value: string[]) => void;
}

export interface DsAccordionItemProps extends HTMLAttributes<HTMLDivElement> {
	ref?: Ref<HTMLDivElement>;
	/**
	 * A `DsAccordion.Trigger` followed by a `DsAccordion.Content`.
	 */
	children?: ReactNode;
	/**
	 * Identifies the item in `value` and `defaultValue` of `DsAccordion`. Must be unique within the accordion.
	 */
	value: string;
	/**
	 * Keeps the item in its current state: the header stays focusable but cannot be toggled.
	 * When not set, the item follows `disabled` of `DsAccordion`.
	 */
	disabled?: boolean;
}

export interface DsAccordionTriggerProps extends Omit<
	HTMLAttributes<HTMLButtonElement>,
	'id' | 'aria-controls' | 'aria-expanded'
> {
	ref?: Ref<HTMLButtonElement>;
	/**
	 * Header content. Kept on one line and truncated with an ellipsis. Must not contain interactive elements.
	 */
	children?: ReactNode;
	/**
	 * Status or short meta shown before the chevron, such as an icon or a version label. Must not contain interactive elements.
	 */
	endAdornment?: ReactNode;
}

export interface DsAccordionContentProps extends Omit<
	HTMLAttributes<HTMLDivElement>,
	'id' | 'role' | 'aria-labelledby'
> {
	ref?: Ref<HTMLDivElement>;
	/**
	 * Content shown under the header while the item is open. It is not rendered while the item is closed.
	 */
	children?: ReactNode;
}
