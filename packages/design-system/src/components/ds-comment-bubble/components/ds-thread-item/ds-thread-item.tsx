import { useState, useEffect, useId, useRef } from 'react';
import classNames from 'classnames';
import styles from './ds-thread-item.module.scss';
import { DsAvatar } from '../../../ds-avatar';
import { DsButton } from '../../../ds-button';
import { DsIcon } from '../../../ds-icon';
import { DsDropdownMenu } from '../../../ds-dropdown-menu';
import { DsSpinner } from '../../../ds-spinner';
import { DsTextarea } from '../../../ds-textarea';
import { formatRelativeTime } from '../../../../utils/format-relative-time';
import { useControlled } from '../../../../utils/use-controlled';
import { CommentResolveButton, defaultCommentActionsLocale, usePendingAction } from '../../../comment-shared';
import type { DsThreadItemLocale, DsThreadItemProps } from './ds-thread-item.types';

const defaultLocale: Required<DsThreadItemLocale> = Object.freeze({
	...defaultCommentActionsLocale,
	resolveMessage: 'Mark message as resolved',
	unresolveMessage: 'Mark message as unresolved',
	editMessage: 'Edit message',
	save: 'Save',
	cancel: 'Cancel',
	saveError: 'Could not save your changes. Try again.',
});

export const DsThreadItem = ({
	id,
	author,
	content,
	createdAt,
	isCommentAuthorMessage = false,
	isResolved = false,
	canModify = false,
	editing: editingProp,
	formatTimestamp = formatRelativeTime,
	locale,
	onEditingChange,
	onEdit,
	onDelete,
	onMarkUnread,
	onResolved,
	onUnresolved,
	className,
	...rest
}: DsThreadItemProps) => {
	const labels = { ...defaultLocale, ...locale };
	const [editing, setEditingState] = useControlled(editingProp, onEditingChange, false);
	const isEditingControlled = editingProp !== undefined && onEditingChange !== undefined;

	const setEditing = (next: boolean) => {
		setEditingState(next);

		if (!isEditingControlled) {
			onEditingChange?.(next);
		}
	};
	const [editContent, setEditContent] = useState(content);
	const [saveFailed, setSaveFailed] = useState(false);
	const [keepEditorOpen, setKeepEditorOpen] = useState(false);
	const { pending: saving, run: runEdit } = usePendingAction(onEdit);
	const editorId = useId();
	const textareaRef = useRef<HTMLTextAreaElement>(null);

	const isEditing = (editing || keepEditorOpen) && canModify && Boolean(onEdit);

	useEffect(() => {
		if (!isEditing) {
			setEditContent(content);
		}
	}, [content, isEditing]);

	useEffect(() => {
		setSaveFailed(false);
	}, [isEditing]);

	useEffect(() => {
		if (saveFailed) {
			textareaRef.current?.focus();
		}
	}, [saveFailed]);

	const isSaveDisabled = saving || !editContent.trim() || editContent === content;

	const handleSaveEdit = async () => {
		if (isSaveDisabled) {
			return;
		}

		setSaveFailed(false);
		// Another message's editor may open mid-save; keep this one so a failed save doesn't lose the edit.
		setKeepEditorOpen(true);

		if (await runEdit(id, editContent)) {
			setKeepEditorOpen(false);
			setEditing(false);
		} else {
			setSaveFailed(true);
		}
	};

	const handleCancelEdit = () => {
		setEditContent(content);
		setKeepEditorOpen(false);
		setEditing(false);
	};

	const hasEditActions = canModify && (onEdit || onDelete);
	const hasResolveAction = isResolved ? onUnresolved || onResolved : onResolved;
	const showMenu = hasEditActions || onMarkUnread;
	const showActions = !isEditing && (showMenu || hasResolveAction);

	return (
		<div
			{...rest}
			data-message-id={id}
			className={classNames(
				styles.threadItem,
				{
					[styles.alignRight]: !isCommentAuthorMessage,
				},
				className,
			)}
		>
			<div className={styles.content}>
				<div className={styles.header}>
					<DsAvatar className={styles.avatar} name={author.name} src={author.avatarSrc} size="sm" />
					<span className={styles.authorName}>{author.name}</span>
					<span className={styles.timestamp}>{formatTimestamp(createdAt)}</span>
				</div>

				{isEditing ? (
					<div className={styles.editContainer} aria-busy={saving || undefined}>
						<label htmlFor={editorId} className={styles.visuallyHidden}>
							{labels.editMessage}
						</label>
						<DsTextarea
							id={editorId}
							ref={textareaRef}
							className={classNames(styles.editTextarea, { [styles.editTextareaError]: saveFailed })}
							value={editContent}
							onValueChange={setEditContent}
							disabled={saving}
							rows={3}
						/>
						{saveFailed && (
							<p role="alert" className={styles.editError}>
								{labels.saveError}
							</p>
						)}
						<div className={styles.editActions}>
							<DsButton
								design="v1.2"
								buttonType="tertiary"
								size="small"
								onClick={handleCancelEdit}
								disabled={saving}
							>
								{labels.cancel}
							</DsButton>
							<DsButton
								design="v1.2"
								size="small"
								onClick={() => void handleSaveEdit()}
								disabled={isSaveDisabled}
							>
								{saving && <DsSpinner size="small" />}
								{labels.save}
							</DsButton>
						</div>
					</div>
				) : (
					<p className={styles.message}>{content}</p>
				)}
			</div>

			{showActions && (
				<div className={styles.actions}>
					{showMenu && (
						<DsDropdownMenu.Root>
							<DsDropdownMenu.Trigger asChild>
								<DsButton design="v1.2" buttonType="tertiary" size="tiny" aria-label={labels.moreActions}>
									<DsIcon icon="more_vert" size="tiny" />
								</DsButton>
							</DsDropdownMenu.Trigger>
							<DsDropdownMenu.Content className={styles.dropdownContent}>
								{canModify && onEdit && (
									<DsDropdownMenu.Item value="edit" onClick={() => setEditing(true)}>
										{labels.edit}
									</DsDropdownMenu.Item>
								)}
								{onMarkUnread && (
									<DsDropdownMenu.Item value="mark-unread" onClick={() => onMarkUnread(id)}>
										{labels.markUnread}
									</DsDropdownMenu.Item>
								)}
								{canModify && onDelete && (
									<DsDropdownMenu.Item value="delete" onClick={() => onDelete(id)}>
										{labels.delete}
									</DsDropdownMenu.Item>
								)}
							</DsDropdownMenu.Content>
						</DsDropdownMenu.Root>
					)}
					<CommentResolveButton
						resolved={isResolved}
						onResolve={onResolved && (() => onResolved(id))}
						onUnresolve={onUnresolved && (() => onUnresolved(id))}
						resolveLabel={labels.resolveMessage}
						unresolveLabel={labels.unresolveMessage}
						resolveTooltip={labels.resolve}
						unresolveTooltip={labels.unresolve}
					/>
				</div>
			)}
		</div>
	);
};
DsThreadItem.displayName = 'DsThreadItem';
