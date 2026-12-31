import type { CSSProperties, ReactNode, Ref } from 'react';
import type {
	CommentAction,
	CommentActionsLocale,
	CommentAuthor,
	CommentData,
	CommentMessage,
} from '../ds-comment-card';
import type { DsThreadItemProps } from './components/ds-thread-item';

export interface DsCommentBubbleLocale extends CommentActionsLocale {
	/**
	 * Placeholder and accessible name of the field for a new comment.
	 * @default 'Add a comment'
	 */
	addComment?: string;
	/**
	 * Placeholder and accessible name of the reply field.
	 * @default 'Reply'
	 */
	reply?: string;
	/** @default 'Send' */
	send?: string;
	/** @default 'Close' */
	close?: string;
	/** @default 'Action required' */
	actionRequired?: string;
	/**
	 * Accessible name of an empty bubble.
	 * @default 'Add new comment'
	 */
	newCommentLabel?: string;
	/**
	 * Accessible name of the bubble; `numericId` is missing until the comment is created.
	 * @default (numericId) => `Comment thread #${numericId}`
	 */
	threadLabel?: (numericId: number | undefined) => string;
	/** Texts of the thread messages. */
	message?: DsThreadItemProps['locale'];
}

/**
 * Also forwards `data-*` attributes to the bubble. A thread has a `data-comment-id`, each message a `data-message-id`.
 */
export interface DsCommentBubbleProps {
	/**
	 * Ref forwarded to the bubble root element
	 */
	ref?: Ref<HTMLDivElement>;
	/**
	 * Existing comment thread rendered inside the bubble. Omit to render an empty
	 * bubble for composing a new comment.
	 */
	comment?: CommentData;
	/**
	 * The user currently viewing the bubble. By default they can edit and delete only
	 * their own messages.
	 */
	currentUser?: CommentAuthor;
	/**
	 * Decides whether the viewer can edit and delete a message, replacing the check against `currentUser`.
	 */
	canModifyMessage?: (message: CommentMessage) => boolean;
	/**
	 * Largest height of the bubble, in pixels or a CSS length such as `60vh` (not a percentage).
	 * The bubble then fits its content and scrolls the whole thread. When omitted, a thread has a
	 * fixed height and its first message stays in view.
	 */
	maxHeight?: number | string;
	/**
	 * Whether a message is being sent. Send shows a spinner, and the field cannot be edited or sent again.
	 * @default false
	 */
	sending?: boolean;
	/**
	 * Hides the reply field of a thread, e.g. when it is resolved or the viewer cannot reply.
	 * @default false
	 */
	readOnly?: boolean;
	/**
	 * Hide the "action required" checkbox and the associated visual highlight.
	 * @default false
	 */
	hideActionRequired?: boolean;
	/**
	 * Whether the comment is flagged as requiring action. Drives the action-required
	 * highlight and the checkbox state.
	 * @default false
	 */
	actionRequired?: boolean;
	/**
	 * Called when the "action required" checkbox is toggled. Receives the new checked state.
	 */
	onActionRequiredChange?: (checked: boolean) => void;
	/**
	 * Id of the thread message whose inline editor is open. Pass with
	 * `onEditingMessageIdChange` to open or close the editor programmatically; `null` closes it.
	 * The editor opens only for messages the current user can modify when `onEditMessage` is passed.
	 * An editor whose save is pending or failed stays open until the user saves, cancels, or
	 * another thread is shown.
	 */
	editingMessageId?: string | null;
	/**
	 * Current value of the reply / new-comment textarea (controlled)
	 */
	value?: string;
	/**
	 * Called whenever the textarea value changes. Receives the new string value.
	 */
	onValueChange?: (value: string) => void;
	/**
	 * Called when the user submits the textarea content (clicks send or presses Enter).
	 * Receives the message content and the current action-required flag.
	 */
	onSend?: (content: string, actionRequired: boolean) => void;
	/**
	 * Called when the bubble should be dismissed (e.g., clicking outside an empty bubble
	 * or pressing the close affordance). Receives the click, so `event.target` is what was clicked.
	 */
	onClose?: (event: MouseEvent) => void;
	/**
	 * Called when the user resolves the top-level comment with the header resolve button.
	 * The button renders only when this (or `onUnresolve` for a resolved comment) is passed.
	 * Return a promise to show the button as pending until it settles.
	 * When the comment is resolved and `onUnresolve` is omitted, the button calls this instead.
	 */
	onResolve?: CommentAction;
	/**
	 * Called when the user unresolves a resolved top-level comment with the header resolve button.
	 * Return a promise to show the button as pending until it settles.
	 */
	onUnresolve?: CommentAction;
	/**
	 * Called when the user picks Edit from the bubble header menu. The item renders only when passed.
	 */
	onEdit?: () => void;
	/**
	 * Called when the user toggles the top-level comment's action-required flag from
	 * the bubble header menu. The item renders only when passed.
	 */
	onToggleActionRequired?: () => void;
	/**
	 * Called when the user forwards the top-level comment from the bubble header menu.
	 * The item renders only when passed.
	 */
	onForward?: () => void;
	/**
	 * Called when the user marks the top-level comment as unread from the bubble header menu.
	 * The item renders only when passed.
	 */
	onMarkUnread?: () => void;
	/**
	 * Called when the user copies a link to the top-level comment. The item renders only when passed.
	 */
	onCopyLink?: () => void;
	/**
	 * Called when the user deletes the top-level comment. The item renders only when passed.
	 * The header menu itself is hidden when no menu callback is passed.
	 */
	onDelete?: () => void;
	/**
	 * Called when the inline message editor opens or closes. Receives the message id, or `null`.
	 */
	onEditingMessageIdChange?: (messageId: string | null) => void;
	/**
	 * Called when a thread message is edited. Receives the message id and the new content.
	 * Return a promise to keep the editor open and locked until it settles; on rejection the
	 * editor stays open with the edited text and shows an error. Showing another thread also
	 * closes the editor.
	 */
	onEditMessage?: CommentAction<[messageId: string, newContent: string]>;
	/**
	 * Called when a thread message is deleted. Receives the message id.
	 */
	onDeleteMessage?: (messageId: string) => void;
	/**
	 * Called when a thread message is marked as unread. Receives the message id.
	 */
	onMessageMarkUnread?: (messageId: string) => void;
	/**
	 * Called when a thread message is resolved. Receives the message id.
	 * Return a promise to show the button as pending until it settles.
	 */
	onMessageResolved?: CommentAction<[messageId: string]>;
	/**
	 * Called when a resolved thread message is unresolved. Receives the message id.
	 * Return a promise to show the button as pending until it settles.
	 */
	onMessageUnresolved?: CommentAction<[messageId: string]>;
	/**
	 * Formats message times. Defaults to English relative time, e.g. "2h ago".
	 */
	formatTimestamp?: DsThreadItemProps['formatTimestamp'];
	locale?: DsCommentBubbleLocale;
	/**
	 * Optional reference chip shown in the bubble header. A string is rendered as a
	 * `DsTag` with a sell icon; any other `ReactNode` is rendered verbatim.
	 */
	referenceTag?: ReactNode;
	/**
	 * Additional CSS class name applied to the bubble root
	 */
	className?: string;
	/**
	 * Inline styles applied to the bubble root
	 */
	style?: CSSProperties;
}
