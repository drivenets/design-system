import type { CommentAction, CommentMessage, CommentAuthor } from '../../../ds-comment-card';
import type { DsThreadItemProps } from '../ds-thread-item';

/**
 * Also forwards `data-*` attributes to the thread. Each message has a `data-message-id`.
 */
export interface DsCommentThreadProps {
	/**
	 * Ordered list of messages in the thread, from oldest to newest.
	 */
	messages: CommentMessage[];
	/**
	 * Author of the top-level comment. Used to visually distinguish their messages
	 * from replies by other participants.
	 */
	commentAuthor: CommentAuthor;
	/**
	 * The user currently viewing the thread. Used to decide which messages the viewer
	 * can edit or delete.
	 */
	currentUser?: CommentAuthor;
	/**
	 * Decides whether the viewer can edit and delete a message, replacing the check against `currentUser`.
	 */
	canModifyMessage?: (message: CommentMessage) => boolean;
	/**
	 * Keeps the first message in view while replies scroll. When `false`, the whole thread scrolls.
	 * @default true
	 */
	pinInitialMessage?: boolean;
	/**
	 * Formats message times. Defaults to English relative time, e.g. "2h ago".
	 */
	formatTimestamp?: DsThreadItemProps['formatTimestamp'];
	locale?: DsThreadItemProps['locale'];
	/**
	 * Id of the message whose inline editor is open; `null` closes it.
	 * An editor whose save is pending or failed stays open until the user saves or cancels.
	 */
	editingMessageId?: string | null;
	/**
	 * Called when a message's inline editor opens or closes. Receives the message id, or `null`.
	 */
	onEditingMessageIdChange?: (messageId: string | null) => void;
	/**
	 * Called when a message is edited. Receives the message id and the new content.
	 * Return a promise to keep the editor open and locked until it settles.
	 */
	onEditMessage?: CommentAction<[messageId: string, newContent: string]>;
	/**
	 * Called when a message is deleted. Receives the message id.
	 */
	onDeleteMessage?: (messageId: string) => void;
	/**
	 * Called when a message is marked as unread. Receives the message id.
	 */
	onMarkUnread?: (messageId: string) => void;
	/**
	 * Called when a message is resolved. Receives the message id.
	 */
	onResolved?: CommentAction<[messageId: string]>;
	/**
	 * Called when a resolved message is unresolved. Receives the message id.
	 */
	onUnresolved?: CommentAction<[messageId: string]>;
	/**
	 * Additional CSS class name applied to the thread root
	 */
	className?: string;
}
