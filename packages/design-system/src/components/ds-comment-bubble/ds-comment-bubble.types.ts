import type { CSSProperties, ReactNode, Ref } from 'react';
import type { CommentAction, CommentAuthor, CommentData } from '../ds-comment-card';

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
	 * The user currently viewing the bubble. Used to decide whether thread messages
	 * can be edited or deleted by the viewer.
	 */
	currentUser?: CommentAuthor;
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
	 * An editor whose save is pending or failed stays open until the user saves or cancels.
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
	 * or pressing the close affordance).
	 */
	onClose?: () => void;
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
	 * editor stays open with the edited text and shows an error.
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
