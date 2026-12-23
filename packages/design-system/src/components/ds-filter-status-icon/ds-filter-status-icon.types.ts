import type { CSSProperties } from 'react';
import type { IconSize } from '../ds-icon';

export const filterStatuses = ['running', 'warning', 'failed', 'paused', 'success', 'info'] as const;

export type FilterStatus = (typeof filterStatuses)[number];

export const filterStatusIconStates = ['active', 'inactive', 'inverse', 'outline'] as const;

export type FilterStatusIconState = (typeof filterStatusIconStates)[number];

export interface DsFilterStatusIconProps {
	/**
	 * The filter status type
	 */
	status: FilterStatus;
	/**
	 * How the icon is drawn: `active` in the status color, `inactive` muted, `inverse` in white for dark
	 * backgrounds, `outline` as an outlined glyph in the status color.
	 * Takes precedence over `active`.
	 * @default 'active'
	 */
	state?: FilterStatusIconState;
	/**
	 * Whether the status icon is active or non-active
	 * @deprecated Use `state="active"` or `state="inactive"` instead.
	 * @default true
	 */
	active?: boolean;
	/**
	 * Icon size
	 * @default 'small'
	 */
	size?: IconSize;
	/**
	 * Additional CSS class names
	 */
	className?: string;
	/**
	 * Additional styles to apply to the component
	 */
	style?: CSSProperties;
}
