import classNames from 'classnames';
import styles from './ds-comment-card.module.scss';
import type { CommentData, DsCommentCardLocale, DsCommentCardProps } from './ds-comment-card.types';
import { DsAvatarGroup } from '../ds-avatar-group';
import { DsButton } from '../ds-button';
import { DsIcon } from '../ds-icon';
import { DsTag } from '../ds-tag';
import { DsDropdownMenu } from '../ds-dropdown-menu';
import { formatRelativeTime } from '../../utils/format-relative-time';
import { CommentResolveButton, defaultCommentActionsLocale } from '../comment-shared';

const getCardLabel = ({ numericId, author, title, isActionRequired, isResolved }: CommentData) =>
	[
		`Comment #${String(numericId)} by ${author.name}`,
		title,
		isActionRequired && 'action required',
		isResolved && 'resolved',
	]
		.filter(Boolean)
		.join(', ');

const defaultLocale: Required<DsCommentCardLocale> = Object.freeze({
	...defaultCommentActionsLocale,
	resolveComment: 'Resolve comment',
	unresolveComment: 'Unresolve comment',
	replyCount: (count: number) => (count === 1 ? '1 reply' : `${String(count)} replies`),
	cardLabel: getCardLabel,
});

export const DsCommentCard = ({
	ref,
	comment,
	disabled = false,
	selected = false,
	overflow = 'hidden',
	actionsVisibility = 'hover',
	locale,
	slots,
	onClick,
	onResolve,
	onUnresolve,
	onEdit,
	onToggleActionRequired,
	onForward,
	onMarkUnread,
	onCopyLink,
	onDelete,
	formatTimestamp = formatRelativeTime,
	className,
	style,
	...rest
}: DsCommentCardProps) => {
	const labels = { ...defaultLocale, ...locale };
	const {
		numericId,
		author,
		createdAt,
		messages,
		referenceTag,
		title,
		subtitle,
		isActionRequired,
		isResolved,
	} = comment;

	const initialMessage = messages.find((m) => m.isInitialMessage) || messages[0];
	const replyCount = messages.length - 1;

	const participants = Array.from(new Map(messages.map((m) => [m.author.id, m.author])).values());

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

	const avatars = participants.map((p) => ({
		name: p.name,
		src: p.avatarSrc,
	}));

	const showMoreMenu =
		onEdit || onToggleActionRequired || onForward || onMarkUnread || onCopyLink || onDelete;

	return (
		<button
			{...rest}
			ref={ref}
			type="button"
			className={classNames(
				styles.card,
				{ [styles.resolved]: isResolved, [styles.selected]: selected },
				className,
			)}
			style={style}
			onClick={onClick}
			disabled={disabled}
			data-disabled={disabled ? '' : undefined}
			data-resolved={isResolved ? '' : undefined}
			data-selected={selected ? '' : undefined}
			aria-current={selected || undefined}
			aria-label={labels.cardLabel(comment)}
			data-comment-id={comment.id}
		>
			<div
				className={classNames(styles.sideColor, {
					[styles.actionRequired]: isActionRequired,
				})}
			/>

			<div className={styles.content}>
				<div className={styles.header}>
					<div className={styles.headerTop}>
						<div className={styles.headerLeft}>
							<DsAvatarGroup avatars={avatars} size="sm" max={4} />

							<div className={styles.commentInfo}>
								<span className={styles.commentId}>#{numericId}</span>
								{renderReferenceTag()}
							</div>

							{(title || subtitle) && (
								<div className={styles.titles}>
									{title && <span className={styles.title}>{title}</span>}
									{subtitle && <span className={styles.subtitle}>{subtitle}</span>}
								</div>
							)}

							<div className={styles.authorInfo}>
								<span className={styles.authorName}>{author.name}</span>
								<span className={styles.timestamp}>{formatTimestamp(createdAt)}</span>
							</div>
						</div>

						<div
							role="presentation"
							className={classNames(styles.actions, {
								[styles.actionsVisible]: actionsVisibility === 'always',
							})}
							onClick={(event) => event.stopPropagation()}
						>
							{slots?.actions}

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
										{onToggleActionRequired && (
											<DsDropdownMenu.Item value="toggle-action" onClick={() => onToggleActionRequired()}>
												{isActionRequired ? labels.removeActionRequirement : labels.requireAction}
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
											<DsDropdownMenu.Item value="delete" onClick={() => onDelete()}>
												{labels.delete}
											</DsDropdownMenu.Item>
										)}
									</DsDropdownMenu.Content>
								</DsDropdownMenu.Root>
							)}

							<CommentResolveButton
								resolved={isResolved}
								onResolve={onResolve}
								onUnresolve={onUnresolve}
								resolveLabel={labels.resolveComment}
								unresolveLabel={labels.unresolveComment}
								resolveTooltip={labels.resolve}
								unresolveTooltip={labels.unresolve}
							/>
						</div>
					</div>
				</div>

				<div className={styles.body}>
					<p
						className={classNames(styles.message, {
							[styles.truncated]: overflow === 'hidden',
						})}
					>
						{initialMessage?.content}
					</p>

					{replyCount > 0 && <span className={styles.replyCount}>{labels.replyCount(replyCount)}</span>}
				</div>
			</div>
		</button>
	);
};
DsCommentCard.displayName = 'DsCommentCard';
