import { useRef, useCallback, type CSSProperties } from 'react';
import classNames from 'classnames';
import styles from './ds-comment-bubble.module.scss';
import type { DsCommentBubbleLocale, DsCommentBubbleProps } from './ds-comment-bubble.types';
import { DsCommentThread } from './components/ds-comment-thread';
import { DsButton } from '../ds-button';
import { DsCheckbox } from '../ds-checkbox';
import { DsIcon } from '../ds-icon';
import { DsTag } from '../ds-tag';
import { DsDropdownMenu } from '../ds-dropdown-menu';
import { useClickOutside, useAutoResize, useCloseEditorOnThreadSwitch } from './hooks';
import { mergeRefs } from '../../utils/merge-refs';
import { CommentResolveButton, CommentSpinner, defaultCommentActionsLocale } from '../comment-shared';

const defaultLocale: Required<Omit<DsCommentBubbleLocale, 'message'>> = Object.freeze({
	...defaultCommentActionsLocale,
	addComment: 'Add a comment',
	reply: 'Reply',
	send: 'Send',
	close: 'Close',
	actionRequired: 'Action required',
	newCommentLabel: 'Add new comment',
	threadLabel: (numericId: number | undefined) =>
		numericId ? `Comment thread #${String(numericId)}` : 'Comment thread',
});

const toCssLength = (value: number | string) => (typeof value === 'number' ? `${String(value)}px` : value);

export const DsCommentBubble = ({
	ref,
	comment,
	currentUser,
	canModifyMessage,
	maxHeight,
	sending = false,
	readOnly = false,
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
	formatTimestamp,
	locale,
	referenceTag,
	className,
	style,
	...rest
}: DsCommentBubbleProps) => {
	const labels = { ...defaultLocale, ...locale };
	const hasThread = Boolean(comment?.messages.length);
	const hasContent = value.trim().length > 0;
	const isTypingMode = !hasThread && hasContent;
	const isInitialMode = !hasThread && !hasContent;
	const placeholder = hasThread ? labels.reply : labels.addComment;
	const hasMaxHeight = maxHeight !== undefined;
	const showComposer = !(hasThread && readOnly);
	const showFooter = isTypingMode;
	const showHeader = hasThread && Boolean(comment);
	const maxTextareaHeight = 480;
	const toggleActionRequired = hideActionRequired ? undefined : onToggleActionRequired;
	const showMoreMenu = onEdit || toggleActionRequired || onForward || onMarkUnread || onCopyLink || onDelete;

	const bubbleRef = useRef<HTMLDivElement>(null);
	const mergedRef = mergeRefs(ref, bubbleRef);
	const textareaRef = useRef<HTMLTextAreaElement>(null);

	const handleClickOutside = useCallback(
		(event: MouseEvent) => {
			if (isInitialMode) {
				onClose?.(event);
			}
		},
		[isInitialMode, onClose],
	);

	useClickOutside(bubbleRef, handleClickOutside, isInitialMode);
	useAutoResize(textareaRef, value, maxTextareaHeight, showComposer);

	const handleEditingMessageIdChange = useCloseEditorOnThreadSwitch(
		comment,
		editingMessageId,
		onEditingMessageIdChange,
	);

	const handleSend = () => {
		if (hasContent && !sending && onSend) {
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

	const sendButton = (
		<DsButton
			design="v1.2"
			buttonType="primary"
			size="small"
			disabled={!hasContent || sending}
			onClick={handleSend}
			aria-label={labels.send}
			aria-busy={sending || undefined}
		>
			<DsIcon icon={sending ? CommentSpinner : 'send'} size="tiny" color={sending ? 'main' : undefined} />
		</DsButton>
	);

	const maxHeightStyle = hasMaxHeight
		? ({ '--comment-bubble-max-height': toCssLength(maxHeight) } as CSSProperties)
		: undefined;

	return (
		<div
			{...rest}
			ref={mergedRef}
			data-comment-id={comment?.id}
			className={classNames(
				styles.bubble,
				{
					[styles.actionRequired]: !hideActionRequired && actionRequired,
					[styles.initial]: isInitialMode,
					[styles.typing]: isTypingMode,
					[styles.thread]: hasThread,
					[styles.limitedHeight]: hasMaxHeight,
				},
				className,
			)}
			style={{ ...maxHeightStyle, ...style }}
			role="dialog"
			aria-label={isInitialMode ? labels.newCommentLabel : labels.threadLabel(comment?.numericId)}
		>
			{showHeader && comment && (
				<div className={styles.header}>
					<div className={styles.headerLeft}>
						<div className={styles.headerInfo}>
							<span className={styles.commentId}>#{comment.numericId}</span>
							{renderReferenceTag()}
							{!hideActionRequired && actionRequired && (
								<span className={styles.actionRequiredBadge}>{labels.actionRequired}</span>
							)}
						</div>
					</div>

					<div className={styles.headerRight}>
						<div className={styles.headerActions}>
							{showMoreMenu && (
								<DsDropdownMenu.Root>
									<DsDropdownMenu.Trigger asChild>
										<DsButton design="v1.2" buttonType="tertiary" size="tiny" aria-label={labels.moreActions}>
											<DsIcon icon="more_vert" size="tiny" />
										</DsButton>
									</DsDropdownMenu.Trigger>
									<DsDropdownMenu.Content className={styles.dropdownContent}>
										{onEdit && (
											<DsDropdownMenu.Item value="edit" onClick={() => onEdit()}>
												{labels.edit}
											</DsDropdownMenu.Item>
										)}
										{toggleActionRequired && (
											<DsDropdownMenu.Item value="toggle-action" onClick={() => toggleActionRequired()}>
												{actionRequired ? labels.removeActionRequirement : labels.requireAction}
											</DsDropdownMenu.Item>
										)}
										{onForward && (
											<DsDropdownMenu.Item value="forward" onClick={() => onForward()}>
												{labels.forward}
											</DsDropdownMenu.Item>
										)}
										{onMarkUnread && (
											<DsDropdownMenu.Item value="mark-unread" onClick={() => onMarkUnread()}>
												{labels.markUnread}
											</DsDropdownMenu.Item>
										)}
										{onCopyLink && (
											<DsDropdownMenu.Item value="copy-link" onClick={() => onCopyLink()}>
												{labels.copyLink}
											</DsDropdownMenu.Item>
										)}
										{onDelete && (
											<DsDropdownMenu.Item
												value="delete"
												onClick={() => onDelete()}
												className={styles.danger}
											>
												{labels.delete}
											</DsDropdownMenu.Item>
										)}
									</DsDropdownMenu.Content>
								</DsDropdownMenu.Root>
							)}

							<CommentResolveButton
								key={comment.id}
								resolved={comment.isResolved}
								onResolve={onResolve}
								onUnresolve={onUnresolve}
								resolveLabel={labels.resolve}
								unresolveLabel={labels.unresolve}
								resolveTooltip={labels.resolve}
								unresolveTooltip={labels.unresolve}
							/>
						</div>

						{onClose && (
							<DsButton
								design="v1.2"
								buttonType="tertiary"
								size="tiny"
								onClick={(event) => onClose(event.nativeEvent)}
								aria-label={labels.close}
							>
								<DsIcon icon="close" size="tiny" />
							</DsButton>
						)}
					</div>
				</div>
			)}

			{hasThread && comment && (
				<DsCommentThread
					key={comment.id}
					messages={comment.messages}
					commentAuthor={comment.author}
					currentUser={currentUser}
					canModifyMessage={canModifyMessage}
					pinInitialMessage={!hasMaxHeight}
					formatTimestamp={formatTimestamp}
					locale={labels.message}
					editingMessageId={editingMessageId}
					onEditingMessageIdChange={handleEditingMessageIdChange}
					onEditMessage={onEditMessage}
					onDeleteMessage={onDeleteMessage}
					onMarkUnread={onMessageMarkUnread}
					onResolved={onMessageResolved}
					onUnresolved={onMessageUnresolved}
				/>
			)}

			{showComposer && (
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
							readOnly={sending}
							aria-label={placeholder}
						/>
					</div>

					{(isInitialMode || hasThread) && sendButton}
				</div>
			)}

			{showFooter && (
				<div className={styles.footer}>
					{!hideActionRequired && (
						<DsCheckbox
							variant="warning"
							label={labels.actionRequired}
							checked={actionRequired}
							onCheckedChange={(checked) => onActionRequiredChange?.(checked === true)}
						/>
					)}

					{sendButton}
				</div>
			)}
		</div>
	);
};
DsCommentBubble.displayName = 'DsCommentBubble';
