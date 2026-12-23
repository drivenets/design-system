import type { CommentAction, CommentActionsLocale, CommentAuthor } from '../../../ds-comment-card';

export interface DsThreadItemLocale extends Pick<
	CommentActionsLocale,
	'moreActions' | 'edit' | 'markUnread' | 'delete' | 'resolve' | 'unresolve'
> {
	/**
	 * Accessible name of the resolve button.
	 * @default 'Mark message as resolved'
	 */
	resolveMessage?: string;
	/**
	 * Accessible name of the resolve button once resolved.
	 * @default 'Mark message as unresolved'
	 */
	unresolveMessage?: string;
	/**
	 * Accessible name of the message editor.
	 * @default 'Edit message'
	 */
	editMessage?: string;
	/** @default 'Save' */
	save?: string;
	/** @default 'Cancel' */
	cancel?: string;
	/**
	 * Shown when `onEdit` rejects.
	 * @default 'Could not save your changes. Try again.'
	 */
	saveError?: string;
}

/**
 * Also forwards `data-*` attributes to the message, which has a `data-message-id`.
 */
export interface DsThreadItemProps {
	/**
	 * Stable identifier for the message. Passed to callbacks to identify which
	 * message the user acted on.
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
	 * Whether this message was posted by the author of the top-level comment.
	 * Styled slightly differently from replies by other participants.
	 * @default false
	 */
	isCommentAuthorMessage?: boolean;
	/**
	 * Whether the current viewer can edit or delete this message. Typically true
	 * only when the viewer is the message's author.
	 * @default false
	 */
	canModify?: boolean;
	/**
	 * Whether the message is resolved. Switches the resolve button to unresolve.
	 * @default false
	 */
	isResolved?: boolean;
	/**
	 * Whether the inline editor is open. Pass with `onEditingChange` to open or close it
	 * programmatically. The editor opens only when `canModify` is true and `onEdit` is passed.
	 * An editor whose save is pending or failed stays open until the user saves or cancels.
	 */
	editing?: boolean;
	/**
	 * Formats the message time. Defaults to English relative time, e.g. "2h ago".
	 */
	formatTimestamp?: (date: Date) => string;
	locale?: DsThreadItemLocale;
	/**
	 * Called when the inline editor opens or closes. Receives the new state.
	 */
	onEditingChange?: (editing: boolean) => void;
	/**
	 * Called when the viewer saves an edit. Receives the message id and the new content.
	 * Return a promise to keep the editor open and locked until it settles; on rejection the
	 * editor stays open with the edited text and shows an error.
	 */
	onEdit?: CommentAction<[messageId: string, newContent: string]>;
	/**
	 * Called when the viewer deletes the message. Receives the message id.
	 */
	onDelete?: (messageId: string) => void;
	/**
	 * Called when the viewer marks the message as unread. Receives the message id.
	 */
	onMarkUnread?: (messageId: string) => void;
	/**
	 * Called when the viewer resolves the message. Receives the message id.
	 * Return a promise to show the button as pending until it settles.
	 * When the message is resolved and `onUnresolved` is omitted, the button calls this instead.
	 */
	onResolved?: CommentAction<[messageId: string]>;
	/**
	 * Called when the viewer unresolves a resolved message. Receives the message id.
	 * Return a promise to show the button as pending until it settles.
	 */
	onUnresolved?: CommentAction<[messageId: string]>;
	/**
	 * Additional CSS class name applied to the item root
	 */
	className?: string;
}
