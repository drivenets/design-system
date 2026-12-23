import { useRef, useCallback } from 'react';
import classNames from 'classnames';
import styles from './ds-comment-bubble.module.scss';
import type { DsCommentBubbleProps } from './ds-comment-bubble.types';
import { DsCommentThread } from './components/ds-comment-thread';
import { DsButton } from '../ds-button';
import { DsCheckbox } from '../ds-checkbox';
import { DsIcon } from '../ds-icon';
import { DsTag } from '../ds-tag';
import { DsDropdownMenu } from '../ds-dropdown-menu';
import { useClickOutside, useAutoResize } from './hooks';
import { mergeRefs } from '../../utils/merge-refs';
import { CommentResolveButton } from '../comment-shared';

export const DsCommentBubble = ({
	ref,
	comment,
	currentUser,
	hideActionRequired = false,
	actionRequired = false,
	onActionRequiredChange,
	editingMessageId,
	value = '',
	onValueChange,
	onSend,
	onClose,
	onResolve,
	onUnresolve,
	onEdit,
	onToggleActionRequired,
	onForward,
	onMarkUnread,
	onCopyLink,
	onDelete,
	onEditingMessageIdChange,
	onEditMessage,
	onDeleteMessage,
	onMessageMarkUnread,
	onMessageResolved,
	onMessageUnresolved,
	referenceTag,
	className,
	style,
}: DsCommentBubbleProps) => {
	const hasThread = Boolean(comment?.messages.length);
	const hasContent = value.trim().length > 0;
	const isTypingMode = !hasThread && hasContent;
	const isInitialMode = !hasThread && !hasContent;
	const placeholder = hasThread ? 'Reply' : 'Add a comment';
	const showFooter = isTypingMode;
	const showHeader = hasThread && Boolean(comment);
	const maxTextareaHeight = 480;
	const toggleActionRequired = hideActionRequired ? undefined : onToggleActionRequired;
	const showMoreMenu = onEdit || toggleActionRequired || onForward || onMarkUnread || onCopyLink || onDelete;

	const bubbleRef = useRef<HTMLDivElement>(null);
	const mergedRef = mergeRefs(ref, bubbleRef);
	const textareaRef = useRef<HTMLTextAreaElement>(null);

	const handleClickOutside = useCallback(() => {
		if (isInitialMode) {
			onClose?.();
		}
	}, [isInitialMode, onClose]);

	useClickOutside(bubbleRef, handleClickOutside, isInitialMode);
	useAutoResize(textareaRef, value, maxTextareaHeight);

	const handleSend = () => {
		if (hasContent && onSend) {
			onSend(value, actionRequired);
		}
	};

	const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
		if (e.key === 'Enter' && !e.shiftKey) {
			e.preventDefault();
			handleSend();
		}
	};

	const renderReferenceTag = () => {
		if (!referenceTag) {
			return null;
		}

		if (typeof referenceTag === 'string') {
			return (
				<DsTag
					size="small"
					label={referenceTag}
					slots={{
						icon: <DsIcon icon="sell" size="tiny" />,
					}}
				/>
			);
		}

		return referenceTag;
	};

	return (
		<div
			ref={mergedRef}
			className={classNames(
				styles.bubble,
				{
					[styles.actionRequired]: !hideActionRequired && actionRequired,
					[styles.initial]: isInitialMode,
					[styles.typing]: isTypingMode,
					[styles.thread]: hasThread,
				},
				className,
			)}
			style={style}
			role="dialog"
			aria-label={
				isInitialMode
					? 'Add new comment'
					: `Comment thread${comment?.numericId ? ` #${String(comment.numericId)}` : ''}`
			}
		>
			{showHeader && comment && (
				<div className={styles.header}>
					<div className={styles.headerLeft}>
						<div className={styles.headerInfo}>
							<span className={styles.commentId}>#{comment.numericId}</span>
							{renderReferenceTag()}
							{!hideActionRequired && actionRequired && (
								<span className={styles.actionRequiredBadge}>Action required</span>
							)}
						</div>
					</div>

					<div className={styles.headerRight}>
						<div className={styles.headerActions}>
							{showMoreMenu && (
								<DsDropdownMenu.Root>
									<DsDropdownMenu.Trigger asChild>
										<DsButton design="v1.2" buttonType="tertiary" size="tiny" aria-label="More actions">
											<DsIcon icon="more_vert" size="tiny" />
										</DsButton>
									</DsDropdownMenu.Trigger>
									<DsDropdownMenu.Content className={styles.dropdownContent}>
										{onEdit && (
											<DsDropdownMenu.Item value="edit" onClick={() => onEdit()}>
												Edit
											</DsDropdownMenu.Item>
										)}
										{toggleActionRequired && (
											<DsDropdownMenu.Item value="toggle-action" onClick={() => toggleActionRequired()}>
												{actionRequired ? 'Remove action requirement' : 'Require action'}
											</DsDropdownMenu.Item>
										)}
										{onForward && (
											<DsDropdownMenu.Item value="forward" onClick={() => onForward()}>
												Forward
											</DsDropdownMenu.Item>
										)}
										{onMarkUnread && (
											<DsDropdownMenu.Item value="mark-unread" onClick={() => onMarkUnread()}>
												Mark as &apos;Unread&apos;
											</DsDropdownMenu.Item>
										)}
										{onCopyLink && (
											<DsDropdownMenu.Item value="copy-link" onClick={() => onCopyLink()}>
												Copy link
											</DsDropdownMenu.Item>
										)}
										{onDelete && (
											<DsDropdownMenu.Item
												value="delete"
												onClick={() => onDelete()}
												className={styles.danger}
											>
												Delete
											</DsDropdownMenu.Item>
										)}
									</DsDropdownMenu.Content>
								</DsDropdownMenu.Root>
							)}

							<CommentResolveButton
								resolved={comment.isResolved}
								onResolve={onResolve}
								onUnresolve={onUnresolve}
								resolveLabel="Resolve"
								unresolveLabel="Unresolve"
								resolveTooltip="Resolve"
								unresolveTooltip="Unresolve"
							/>
						</div>

						{onClose && (
							<DsButton
								design="v1.2"
								buttonType="tertiary"
								size="tiny"
								onClick={() => onClose()}
								aria-label="Close"
							>
								<DsIcon icon="close" size="tiny" />
							</DsButton>
						)}
					</div>
				</div>
			)}

			{hasThread && comment && (
				<DsCommentThread
					messages={comment.messages}
					commentAuthor={comment.author}
					currentUser={currentUser}
					editingMessageId={editingMessageId}
					onEditingMessageIdChange={onEditingMessageIdChange}
					onEditMessage={onEditMessage}
					onDeleteMessage={onDeleteMessage}
					onMarkUnread={onMessageMarkUnread}
					onResolved={onMessageResolved}
					onUnresolved={onMessageUnresolved}
				/>
			)}

			<div className={styles.inputArea}>
				<div className={styles.inputWrapper}>
					<textarea
						ref={textareaRef}
						className={styles.textarea}
						placeholder={placeholder}
						value={value}
						onChange={(e) => onValueChange?.(e.target.value)}
						onKeyDown={handleKeyDown}
						rows={1}
						aria-label={placeholder}
					/>
				</div>

				{(isInitialMode || hasThread) && (
					<DsButton
						design="v1.2"
						buttonType="primary"
						size="small"
						disabled={!hasContent}
						onClick={handleSend}
						aria-label="Send"
					>
						<DsIcon icon="send" size="tiny" />
					</DsButton>
				)}
			</div>

			{showFooter && (
				<div className={styles.footer}>
					{!hideActionRequired && (
						<DsCheckbox
							variant="warning"
							label="Action required"
							checked={actionRequired}
							onCheckedChange={(checked) => onActionRequiredChange?.(checked === true)}
						/>
					)}

					<DsButton
						design="v1.2"
						buttonType="primary"
						size="small"
						disabled={!hasContent}
						onClick={handleSend}
						aria-label="Send"
					>
						<DsIcon icon="send" size="tiny" />
					</DsButton>
				</div>
			)}
		</div>
	);
};
DsCommentBubble.displayName = 'DsCommentBubble';
