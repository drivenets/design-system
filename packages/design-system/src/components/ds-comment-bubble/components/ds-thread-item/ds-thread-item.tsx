import { useState, useEffect, useRef } from 'react';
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
import { CommentResolveButton, usePendingAction } from '../../../comment-shared';
import type { DsThreadItemProps } from './ds-thread-item.types';

export const DsThreadItem = ({
	id,
	author,
	content,
	createdAt,
	isCommentAuthorMessage = false,
	isResolved = false,
	canModify = false,
	editing: editingProp,
	onEditingChange,
	onEdit,
	onDelete,
	onMarkUnread,
	onResolved,
	onUnresolved,
	className,
}: DsThreadItemProps) => {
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
	const textareaRef = useRef<HTMLTextAreaElement>(null);

	const [previousEditing, setPreviousEditing] = useState(editing);

	if (editing !== previousEditing) {
		setPreviousEditing(editing);

		if (!saving) {
			setKeepEditorOpen(false);
		}
	}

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
			className={classNames(
				styles.threadItem,
				{
					[styles.alignRight]: !isCommentAuthorMessage,
				},
				className,
			)}
		>
			<div className={styles.avatarWrapper}>
				<DsAvatar name={author.name} src={author.avatarSrc} size="sm" />
			</div>

			<div className={styles.content}>
				<div className={styles.header}>
					<span className={styles.authorName}>{author.name}</span>
					<span className={styles.timestamp}>{formatRelativeTime(createdAt)}</span>
				</div>

				{isEditing ? (
					<div className={styles.editContainer} aria-busy={saving || undefined}>
						<DsTextarea
							ref={textareaRef}
							className={classNames(styles.editTextarea, { [styles.editTextareaError]: saveFailed })}
							value={editContent}
							onValueChange={setEditContent}
							disabled={saving}
							rows={3}
						/>
						{saveFailed && (
							<p role="alert" className={styles.editError}>
								Could not save your changes. Try again.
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
								Cancel
							</DsButton>
							<DsButton
								design="v1.2"
								size="small"
								onClick={() => void handleSaveEdit()}
								disabled={isSaveDisabled}
							>
								{saving && <DsSpinner size="small" />}
								Save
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
								<DsButton design="v1.2" buttonType="tertiary" size="tiny" aria-label="More actions">
									<DsIcon icon="more_vert" size="tiny" />
								</DsButton>
							</DsDropdownMenu.Trigger>
							<DsDropdownMenu.Content className={styles.dropdownContent}>
								{canModify && onEdit && (
									<DsDropdownMenu.Item value="edit" onClick={() => setEditing(true)}>
										Edit
									</DsDropdownMenu.Item>
								)}
								{onMarkUnread && (
									<DsDropdownMenu.Item value="mark-unread" onClick={() => onMarkUnread(id)}>
										Mark as &apos;Unread&apos;
									</DsDropdownMenu.Item>
								)}
								{canModify && onDelete && (
									<DsDropdownMenu.Item value="delete" onClick={() => onDelete(id)}>
										Delete
									</DsDropdownMenu.Item>
								)}
							</DsDropdownMenu.Content>
						</DsDropdownMenu.Root>
					)}
					<CommentResolveButton
						resolved={isResolved}
						onResolve={onResolved && (() => onResolved(id))}
						onUnresolve={onUnresolved && (() => onUnresolved(id))}
						resolveLabel="Mark message as resolved"
						unresolveLabel="Mark message as unresolved"
					/>
				</div>
			)}
		</div>
	);
};
DsThreadItem.displayName = 'DsThreadItem';
