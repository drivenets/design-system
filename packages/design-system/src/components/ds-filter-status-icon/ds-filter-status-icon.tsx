import classNames from 'classnames';
import styles from './ds-filter-status-icon.module.scss';
import type { DsFilterStatusIconProps, FilterStatus } from './ds-filter-status-icon.types';
import { DsIcon } from '../ds-icon';

const iconMap = {
	running: 'special-running',
	warning: 'special-warning',
	failed: 'special-failed',
	paused: 'special-paused',
	success: 'special-success',
	info: 'special-info',
} as const satisfies Record<FilterStatus, string>;

const outlineIconMap = {
	running: 'special-running-outline',
	warning: 'special-warning-outline',
	failed: 'special-failed-outline',
	paused: 'special-paused-outline',
	success: 'special-success-outline',
	info: 'special-info-outline',
} as const satisfies Record<FilterStatus, string>;

/**
 * Design system Filter Status Icon component
 * Status icons for toggle filter buttons to help users quickly distinguish states
 */
export const DsFilterStatusIcon = ({
	status,
	active = true,
	state: stateProp,
	size = 'small',
	className,
	style,
}: DsFilterStatusIconProps) => {
	const state = stateProp ?? (active ? 'active' : 'inactive');
	const statusLabel = state === 'inactive' ? `${status} status (inactive)` : `${status} status`;

	return (
		<DsIcon
			className={classNames(
				{
					[styles[status]]: state === 'active' || state === 'outline',
					[styles.inactive]: state === 'inactive',
					[styles.inverse]: state === 'inverse',
				},
				className,
			)}
			style={style}
			icon={state === 'outline' ? outlineIconMap[status] : iconMap[status]}
			size={size}
			aria-label={statusLabel}
		/>
	);
};
DsFilterStatusIcon.displayName = 'DsFilterStatusIcon';
