import type React from 'react';
import { type CreateToasterReturn, Toast, Toaster } from '@ark-ui/react';
import styles from './ds-toast.module.scss';
import type { DsToastProps, ToastVariant } from './ds-toast.types';
import { DsButtonV3 } from '../ds-button-v3';
import { type IconType, DsIcon } from '../ds-icon';
import { DsTypography } from '../ds-typography';

const variantIcons = {
	success: 'check_circle',
	info: 'info',
	warning: 'warning',
	error: 'do_not_disturb_on',
} satisfies Record<ToastVariant, IconType>;

/**
 * Design system Toast component
 * This component is used within the Toaster render function
 */
const DsToast = ({
	style,
	className,
	variant = 'info',
	title,
	description,
	onDismiss,
	actions,
}: DsToastProps) => {
	// Tab order follows the reading order: the minimal layout draws actions before the close button.
	const actionsSlot = actions && <div className={styles.actions}>{actions}</div>;

	return (
		<Toast.Root style={style} className={className}>
			<DsIcon icon={variantIcons[variant]} size="tiny" filled className={styles.icon} />
			{title && (
				<DsTypography variant="heading4" asChild>
					<Toast.Title>{title}</Toast.Title>
				</DsTypography>
			)}
			{description && (
				<DsTypography variant="body-sm-reg" asChild>
					<Toast.Description>{description}</Toast.Description>
				</DsTypography>
			)}
			{!title && actionsSlot}
			<Toast.CloseTrigger onClick={onDismiss} asChild>
				<DsButtonV3 variant="tertiary" color="light" size="small" icon="close" />
			</Toast.CloseTrigger>
			{title && actionsSlot}
		</Toast.Root>
	);
};

/**
 * Design system Toast Group component that wraps the Toaster
 */
const DsToastGroup: React.FC<{ toaster: CreateToasterReturn }> = ({ toaster }) => {
	return <Toaster toaster={toaster}>{(toast: DsToastProps) => <DsToast {...toast} />}</Toaster>;
};

DsToast.displayName = 'DsToast';
DsToastGroup.displayName = 'DsToastGroup';

export { DsToast, DsToastGroup };
