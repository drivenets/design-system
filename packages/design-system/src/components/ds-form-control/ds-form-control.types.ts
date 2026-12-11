import type React from 'react';
import type { IconType } from '../ds-icon';

export const controlStatuses = ['info', 'success', 'error', 'warning'] as const;
export type ControlStatus = (typeof controlStatuses)[number];

export interface DsFormControlProps extends React.PropsWithChildren {
	/**
	 * Unique identifier for the control
	 */
	id?: string;
	/**
	 * Visual status
	 */
	status?: ControlStatus;
	/**
	 * Label text
	 */
	label: string;
	/**
	 * Hides the label row (e.g. inline table cell editors). The label stays as the control's
	 * accessible name.
	 */
	hideLabel?: boolean;
	/**
	 * Marks the field as required
	 */
	required?: boolean;

	/**
	 * Optional render slots for customizing parts of the control.
	 */
	slots?: {
		/**
		 * Adornment to display at the end of the label
		 */
		endAdornment?: React.ReactNode;
	};
	/**
	 * Message under the control
	 */
	message?: string;
	/**
	 * Icon shown next to message
	 */
	messageIcon?: IconType;
	/**
	 * Keeps room for one line of message under the control, so showing or clearing it doesn't move the layout
	 * @default false
	 */
	reserveMessageSpace?: boolean;
	/**
	 * Additional CSS class names
	 */
	className?: string;
	/**
	 * Additional styles to apply to the component
	 */
	style?: React.CSSProperties;
}

export interface DsFormControlDescriptionProps {
	/**
	 * The description content
	 */
	children: React.ReactNode;
	/**
	 * Additional CSS class names
	 */
	className?: string;
}
