import type { CSSProperties, MouseEvent, KeyboardEvent, ReactNode, Ref } from 'react';

export interface DsListItemControlProps {
	ref?: Ref<HTMLDivElement>;
	className?: string;
	style?: CSSProperties;
	/**
	 * Identifies the row in the `value` of `DsListItemControlGroup`. Required
	 * inside a group; a row without it cannot be reordered.
	 */
	value?: string;
	/**
	 * Row title, kept on one line and truncated with an ellipsis. Also names the
	 * row in reorder announcements.
	 */
	label: string;
	/**
	 * Supporting text under the label, kept on one line and truncated with an ellipsis.
	 */
	description?: string;
	/**
	 * Content shown before the text, such as a `DsIcon` or a colored tile.
	 */
	icon?: ReactNode;
	/**
	 * Makes the row unavailable: not focusable, not clickable and not draggable.
	 * @default false
	 */
	disabled?: boolean;
	/**
	 * Shows the row as lifted while it is being moved. `DsListItemControlGroup`
	 * handles this itself; set it only when you render your own drag preview.
	 * @default false
	 */
	dragged?: boolean;
	/**
	 * Makes the row a button. Fires on click, Enter and Space.
	 */
	onClick?: (event: MouseEvent<HTMLDivElement> | KeyboardEvent<HTMLDivElement>) => void;
}

export interface DsListItemControlMoveDetails {
	/** `value` of the moved row. */
	value: string;
	fromIndex: number;
	toIndex: number;
}

export interface DsListItemControlGroupLocale {
	/**
	 * Announced to screen readers after a row moves. `position` is 1-based.
	 * @default (label, position, total) => `${label} moved to position ${position} of ${total}`
	 */
	moved?: (label: string, position: number, total: number) => string;
}

export interface DsListItemControlGroupProps {
	ref?: Ref<HTMLDivElement>;
	className?: string;
	style?: CSSProperties;
	/**
	 * `DsListItemControl` rows, rendered in the order of `value`.
	 */
	children?: ReactNode;
	/**
	 * Row values in their current order.
	 */
	value: string[];
	locale?: DsListItemControlGroupLocale;
	'aria-label'?: string;
	'aria-labelledby'?: string;
	/**
	 * Called with the new order after a row is dropped in a new place or moved
	 * with Alt+ArrowUp / Alt+ArrowDown. Pass it back as `value` and render the
	 * rows in that order to apply the move.
	 */
	onValueChange: (value: string[], details: DsListItemControlMoveDetails) => void;
}
