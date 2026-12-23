import { useContext } from 'react';
import classNames from 'classnames';
import styles from './ds-comment-indicator.module.scss';
import type { DsCommentIndicatorProps } from './ds-comment-indicator.types';
import { DsAvatar } from '../ds-avatar';
import { TooltipTriggerContext } from '../../utils/tooltip-trigger-context';

export const DsCommentIndicator = ({
	type,
	avatarSrc,
	avatarName = '',
	'aria-label': ariaLabel,
	ref,
	className,
	style,
	...rest
}: DsCommentIndicatorProps) => {
	const isInsideTooltip = useContext(TooltipTriggerContext) !== null;
	const isActionRequired = type === 'action-required';
	// Ark's `asChild` triggers inject `type="button"` when `type` is omitted.
	const isPlaceholder = !isActionRequired && type !== 'default';

	return (
		<button
			{...rest}
			aria-label={ariaLabel ?? (isPlaceholder ? 'Add comment' : 'View comment')}
			ref={ref}
			type="button"
			className={classNames(
				styles.indicator,
				{
					[styles.placeholder]: isPlaceholder,
					[styles.actionRequired]: isActionRequired,
				},
				className,
			)}
			style={style}
		>
			{isPlaceholder ? (
				<span className={styles.plusIcon}>+</span>
			) : (
				<DsAvatar
					src={avatarSrc}
					name={avatarName}
					size="sm"
					className={classNames(styles.avatar, { [styles.noAvatarTooltip]: isInsideTooltip })}
				/>
			)}
		</button>
	);
};
DsCommentIndicator.displayName = 'DsCommentIndicator';
