export interface CommentActionsLocale {
	/** @default 'More actions' */
	moreActions?: string;
	/** @default 'Edit' */
	edit?: string;
	/** @default 'Require action' */
	requireAction?: string;
	/** @default 'Remove action requirement' */
	removeActionRequirement?: string;
	/** @default 'Forward' */
	forward?: string;
	/** @default "Mark as 'Unread'" */
	markUnread?: string;
	/** @default 'Copy link' */
	copyLink?: string;
	/** @default 'Delete' */
	delete?: string;
	/**
	 * Tooltip of the resolve button.
	 * @default 'Resolve'
	 */
	resolve?: string;
	/**
	 * Tooltip of the resolve button once resolved.
	 * @default 'Unresolve'
	 */
	unresolve?: string;
}

export const defaultCommentActionsLocale: Required<CommentActionsLocale> = Object.freeze({
	moreActions: 'More actions',
	edit: 'Edit',
	requireAction: 'Require action',
	removeActionRequirement: 'Remove action requirement',
	forward: 'Forward',
	markUnread: "Mark as 'Unread'",
	copyLink: 'Copy link',
	delete: 'Delete',
	resolve: 'Resolve',
	unresolve: 'Unresolve',
});
