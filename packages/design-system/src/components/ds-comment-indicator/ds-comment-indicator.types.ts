import type { ButtonHTMLAttributes, CSSProperties, MouseEvent, Ref } from 'react';
import type { DsAsChildTriggerProps } from '../../utils/as-child-trigger-props';

export type CommentIndicatorType = 'placeholder' | 'default' | 'action-required';

// A method signature, like React's own handlers, so callers may omit the event and handlers may require it.
type OptionalEventClickHandler = { handle(event?: MouseEvent): void }['handle'];

/**
 * Also forwards button attributes and the props of a wrapping trigger, e.g. `DsTooltip`.
 */
export interface DsCommentIndicatorProps
	extends
		DsAsChildTriggerProps<HTMLButtonElement>,
		Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'dir' | 'type'> {
	/**
	 * Visual state of the indicator:
	 * - `placeholder`: dashed outline for "click here to add a comment" affordances
	 * - `default`: filled pin showing an existing comment
	 * - `action-required`: emphasized pin for comments flagged as requiring action
	 * @default placeholder
	 */
	type?: CommentIndicatorType;
	/**
	 * Optional URL to the author's avatar image shown inside the pin
	 */
	avatarSrc?: string;
	/**
	 * Author display name used to derive fallback avatar initials when `avatarSrc`
	 * is not provided
	 */
	avatarName?: string;
	/**
	 * Accessible name.
	 * @default 'Add comment' for `placeholder`, otherwise 'View comment'
	 */
	'aria-label'?: string;
	/**
	 * Called when the indicator is clicked (e.g., to open the comment bubble)
	 */
	onClick?: OptionalEventClickHandler;
	/**
	 * Ref forwarded to the indicator root button element
	 */
	ref?: Ref<HTMLButtonElement>;
	/**
	 * Additional CSS class name applied to the indicator root
	 */
	className?: string;
	/**
	 * Inline styles applied to the indicator root
	 */
	style?: CSSProperties;
}
