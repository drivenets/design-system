import { useEffect, useRef } from 'react';
import type { CommentData } from '../../ds-comment-card';

type EditingMessageIdChangeHandler = (messageId: string | null) => void;

/**
 * Reports `null` when another thread replaces the one whose message editor is open. An id that the
 * consumer sets for the new thread is kept.
 */
export const useCloseEditorOnThreadSwitch = (
	comment: CommentData | undefined,
	editingMessageId: string | null | undefined,
	onEditingMessageIdChange: EditingMessageIdChangeHandler | undefined,
): EditingMessageIdChangeHandler | undefined => {
	const previousCommentRef = useRef(comment);
	const openIdRef = useRef(editingMessageId ?? null);

	useEffect(() => {
		const previousComment = previousCommentRef.current;
		const openId = openIdRef.current;
		const currentId = editingMessageId === undefined ? openId : editingMessageId;
		const wasOpenInPreviousThread =
			currentId === openId && previousComment?.messages.some((message) => message.id === openId);

		previousCommentRef.current = comment;
		openIdRef.current = currentId;

		if (previousComment?.id !== comment?.id && wasOpenInPreviousThread) {
			openIdRef.current = null;
			onEditingMessageIdChange?.(null);
		}
	}, [comment, editingMessageId, onEditingMessageIdChange]);

	return (
		onEditingMessageIdChange &&
		((messageId) => {
			openIdRef.current = messageId;
			onEditingMessageIdChange(messageId);
		})
	);
};
