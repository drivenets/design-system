import type { MouseEvent } from 'react';
import { DsButton } from '../ds-button';
import { DsIcon } from '../ds-icon';
import { DsTooltip } from '../ds-tooltip';
import { CommentSpinner } from './comment-spinner';
import { usePendingAction, type CommentAction } from './use-pending-action';

export interface CommentResolveButtonProps {
	resolved: boolean;
	onResolve?: CommentAction;
	onUnresolve?: CommentAction;
	resolveLabel: string;
	unresolveLabel: string;
	resolveTooltip: string;
	unresolveTooltip: string;
	className?: string;
}

export const CommentResolveButton = ({
	resolved,
	onResolve,
	onUnresolve,
	resolveLabel,
	unresolveLabel,
	resolveTooltip,
	unresolveTooltip,
	className,
}: CommentResolveButtonProps) => {
	const action = resolved ? (onUnresolve ?? onResolve) : onResolve;
	const { pending, run } = usePendingAction(action);

	if (!action) {
		return null;
	}

	const label = resolved ? unresolveLabel : resolveLabel;

	const handleClick = (e: MouseEvent) => {
		e.stopPropagation();
		void run();
	};

	return (
		<DsTooltip content={resolved ? unresolveTooltip : resolveTooltip}>
			<DsButton
				design="v1.2"
				buttonType="tertiary"
				size="tiny"
				className={className}
				onClick={handleClick}
				disabled={pending}
				aria-busy={pending || undefined}
				aria-label={label}
			>
				{pending ? (
					<DsIcon icon={CommentSpinner} size="tiny" color="main" />
				) : (
					<DsIcon
						icon="check_circle"
						size="tiny"
						filled={resolved}
						color={resolved ? 'success' : undefined}
					/>
				)}
			</DsButton>
		</DsTooltip>
	);
};
