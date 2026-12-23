import type { CSSProperties, ReactNode, Ref } from 'react';
import type { CommentAction, CommentActionsLocale } from '../comment-shared';

export type { CommentAction, CommentActionsLocale } from '../comment-shared';

export const commentCardActionsVisibilities = ['hover', 'always'] as const;
export type CommentCardActionsVisibility = (typeof commentCardActionsVisibilities)[number];

export interface CommentAuthor {
	/**
	 * Stable identifier for the user. Used to compare authors (e.g. to determine
	 * whether the current viewer can edit a message).
	 */
	id: string;
	/**
	 * Display name shown next to the avatar
	 */
	name: string;
	/**
	 * Optional URL to the user's avatar image. When omitted, the avatar falls back
	 * to initials derived from `name`.
	 */
	avatarSrc?: string;
}

export interface CommentMessage {
	/**
	 * Stable identifier for the message. Passed to callbacks to identify which
	 * message was acted on.
	 */
	id: string;
	/**
	 * Author of the message
	 */
	author: CommentAuthor;
	/**
	 * Text content of the message
	 */
	content: string;
	/**
	 * Timestamp when the message was created
	 */
	createdAt: Date;
	/**
	 * Whether this message is the first message in a thread (i.e., the top-level
	 * comment body). Used to render it differently from replies.
	 * @default false
	 */
	isInitialMessage?: boolean;
	/**
	 * Whether this message has been marked resolved
	 * @default false
	 */
	isResolved?: boolean;
}

export interface CommentData {
	/**
	 * Stable identifier for the comment thread. Passed to drawer/bubble callbacks
	 * to identify which comment was acted on.
	 */
	id: string;
	/**
	 * Short, user-facing numeric identifier (e.g., "#42") shown in the card header
	 * for quick reference in conversations.
	 */
	numericId: number;
	/**
	 * Author of the top-level comment
	 */
	author: CommentAuthor;
	/**
	 * Timestamp when the top-level comment was created
	 */
	createdAt: Date;
	/**
	 * Whether the entire comment thread is resolved. When true, the card is rendered
	 * in its resolved (muted) state and its resolve button switches to unresolve.
	 */
	isResolved: boolean;
	/**
	 * Ordered list of messages in the thread, from oldest to newest. The first
	 * message is typically the top-level comment body.
	 */
	messages: CommentMessage[];
	/**
	 * Optional tag labels used for filtering and grouping in the comments drawer.
	 */
	labels?: string[];
	/**
	 * Optional reference chip shown in the card header. A string renders as a tag;
	 * any other `ReactNode` renders verbatim inside the card's `<button>`, so keep it non-interactive.
	 */
	referenceTag?: ReactNode;
	/**
	 * Heading shown on the card, e.g. the name of the commented item. Cut off with an ellipsis after one line.
	 */
	title?: string;
	/**
	 * Secondary line shown under `title`. Cut off with an ellipsis after one line.
	 */
	subtitle?: string;
	/**
	 * Whether the comment is flagged as requiring action. Drives the action-required
	 * highlight.
	 * @default false
	 */
	isActionRequired?: boolean;
}

export interface DsCommentCardLocale extends CommentActionsLocale {
	/**
	 * Accessible name of the resolve button.
	 * @default 'Resolve comment'
	 */
	resolveComment?: string;
	/**
	 * Accessible name of the resolve button once resolved.
	 * @default 'Unresolve comment'
	 */
	unresolveComment?: string;
	/** @default (count) => count === 1 ? '1 reply' : `${count} replies` */
	replyCount?: (count: number) => string;
	/**
	 * Accessible name of the card. Include the state, since screen readers get no other hint of it.
	 * @default (comment) => `Comment #${comment.numericId} by ${comment.author.name}`, then the title and state
	 */
	cardLabel?: (comment: CommentData) => string;
}

/**
 * Also forwards `data-*` attributes to the card root, which has a `data-comment-id`.
 */
export interface DsCommentCardProps {
	/**
	 * Ref forwarded to the button that opens the comment. It fills the card, whose root is a `<div>`.
	 */
	ref?: Ref<HTMLButtonElement>;
	/**
	 * The comment thread rendered by the card
	 */
	comment: CommentData;
	/**
	 * Whether the card is disabled and cannot be clicked
	 * @default false
	 */
	disabled?: boolean;
	/**
	 * Highlights the card as the currently selected comment, e.g. the thread open in a bubble.
	 * @default false
	 */
	selected?: boolean;
	/**
	 * How long message content is rendered:
	 * - `hidden` (default): truncate to a preview with ellipsis
	 * - `displayed`: show the full message content without truncation
	 * @default hidden
	 */
	overflow?: 'hidden' | 'displayed';
	/**
	 * When the card actions are visible. `hover` also shows them on keyboard focus; use `always`
	 * for touch users.
	 * @default 'hover'
	 */
	actionsVisibility?: CommentCardActionsVisibility;
	locale?: DsCommentCardLocale;
	slots?: {
		/**
		 * Extra actions shown before the built-in ones. Clicking them does not call `onClick`.
		 */
		actions?: ReactNode;
	};
	/**
	 * Called when the card body is clicked (typically opens the thread in a bubble/drawer).
	 */
	onClick?: () => void;
	/**
	 * Called when the user resolves the comment with the resolve button. The button
	 * renders only when this (or `onUnresolve` for a resolved comment) is passed.
	 * Return a promise to show the button as pending until it settles.
	 * When the comment is resolved and `onUnresolve` is omitted, the button calls this instead.
	 */
	onResolve?: CommentAction;
	/**
	 * Called when the user unresolves a resolved comment with the resolve button.
	 * Return a promise to show the button as pending until it settles.
	 */
	onUnresolve?: CommentAction;
	/**
	 * Called when the user picks Edit from the overflow menu. The item renders only when passed.
	 */
	onEdit?: () => void;
	/**
	 * Called when the user toggles the comment's action-required flag from the overflow menu.
	 * The item renders only when passed.
	 */
	onToggleActionRequired?: () => void;
	/**
	 * Called when the user forwards the comment from the overflow menu. The item renders only when passed.
	 */
	onForward?: () => void;
	/**
	 * Called when the user marks the comment as unread from the overflow menu.
	 * The item renders only when passed.
	 */
	onMarkUnread?: () => void;
	/**
	 * Called when the user copies a link to the comment from the overflow menu.
	 * The item renders only when passed.
	 */
	onCopyLink?: () => void;
	/**
	 * Called when the user deletes the comment from the overflow menu. The item renders only when passed.
	 * The menu itself is hidden when no menu callback is passed.
	 */
	onDelete?: () => void;
	/**
	 * Formatter for the card's timestamp. Receives the `createdAt` Date and returns
	 * the string to display. Lets consumers localize or swap the relative/absolute format.
	 */
	formatTimestamp?: (date: Date) => string;
	/**
	 * Additional CSS class name applied to the card root
	 */
	className?: string;
	/**
	 * Inline styles applied to the card root
	 */
	style?: CSSProperties;
}
