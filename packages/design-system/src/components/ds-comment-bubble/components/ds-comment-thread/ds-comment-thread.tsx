import { useRef, useEffect } from 'react';
import classNames from 'classnames';
import styles from './ds-comment-thread.module.scss';
import { DsThreadItem } from '../ds-thread-item';
import { useScrollOverflow } from '../../hooks';
import type { DsCommentThreadProps } from './ds-comment-thread.types';
import type { CommentAuthor, CommentMessage } from '../../../ds-comment-card';
import { useControlled } from '../../../../utils/use-controlled';

export const DsCommentThread = ({
	messages,
	commentAuthor,
	currentUser,
	canModifyMessage,
	pinInitialMessage = true,
	formatTimestamp,
	locale,
	editingMessageId: editingMessageIdProp,
	onEditingMessageIdChange,
	onEditMessage,
	onDeleteMessage,
	onMarkUnread,
	onResolved,
	onUnresolved,
	className,
	...rest
}: DsCommentThreadProps) => {
	const scrollContainerRef = useRef<HTMLDivElement>(null);
	const bottomRef = useRef<HTMLDivElement>(null);

	const initialMessage = messages.find((m) => m.isInitialMessage) || messages[0];
	const followingMessages = messages.filter((m) => m.id !== initialMessage?.id);

	const [editingMessageId, setEditingMessageIdState] = useControlled<string | null>(
		editingMessageIdProp,
		onEditingMessageIdChange,
		null,
	);
	const isEditingControlled = editingMessageIdProp !== undefined && onEditingMessageIdChange !== undefined;
	const latestEditingIdRef = useRef(editingMessageId);

	useEffect(() => {
		latestEditingIdRef.current = editingMessageId;

		// A save that settles after unmount must not close an editor in the next thread.
		return () => {
			latestEditingIdRef.current = null;
		};
	}, [editingMessageId]);

	const setEditingMessageId = (next: string | null) => {
		latestEditingIdRef.current = next;
		setEditingMessageIdState(next);

		if (!isEditingControlled) {
			onEditingMessageIdChange?.(next);
		}
	};

	const handleEditingChange = (messageId: string, editing: boolean) => {
		if (editing) {
			setEditingMessageId(messageId);
		} else if (latestEditingIdRef.current === messageId) {
			setEditingMessageId(null);
		}
	};

	const hasOverflow = useScrollOverflow(scrollContainerRef, messages.length);

	useEffect(() => {
		bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
	}, [messages.length]);

	const isCurrentUserMessage = (author: CommentAuthor): boolean => currentUser?.id === author.id;
	const isCommentAuthorMessage = (author: CommentAuthor): boolean => commentAuthor.id === author.id;
	const canModify = (message: CommentMessage): boolean =>
		canModifyMessage ? canModifyMessage(message) : isCurrentUserMessage(message.author);

	if (!initialMessage) {
		return null;
	}

	const renderItem = (message: CommentMessage) => {
		const modifiable = canModify(message);

		return (
			<DsThreadItem
				key={message.id}
				id={message.id}
				author={message.author}
				content={message.content}
				createdAt={message.createdAt}
				formatTimestamp={formatTimestamp}
				locale={locale}
				isCommentAuthorMessage={isCommentAuthorMessage(message.author)}
				isResolved={message.isResolved}
				canModify={modifiable}
				editing={editingMessageId === message.id}
				onEditingChange={(editing) => handleEditingChange(message.id, editing)}
				onEdit={modifiable ? onEditMessage : undefined}
				onDelete={modifiable ? onDeleteMessage : undefined}
				onMarkUnread={onMarkUnread}
				onResolved={onResolved}
				onUnresolved={onUnresolved}
			/>
		);
	};

	return (
		<div
			{...rest}
			className={classNames(styles.thread, { [styles.scrollAll]: !pinInitialMessage }, className)}
		>
			<div className={styles.initialComment}>
				{renderItem(initialMessage)}
				{pinInitialMessage && (
					<div
						className={classNames(styles.overflowShadow, {
							[styles.visible]: hasOverflow,
						})}
					/>
				)}
			</div>

			{followingMessages.length > 0 && (
				<div ref={scrollContainerRef} className={styles.followingComments}>
					{followingMessages.map(renderItem)}
					<div ref={bottomRef} />
				</div>
			)}
		</div>
	);
};
DsCommentThread.displayName = 'DsCommentThread';
