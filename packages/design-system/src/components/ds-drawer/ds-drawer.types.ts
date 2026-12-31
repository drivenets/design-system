import type { CSSProperties, ReactNode, Ref } from 'react';
import type { UseDialogProps as DialogProps } from '@ark-ui/react/dialog';
import type { ResponsiveValue } from '../../utils/responsive';

/**
 * Available positions for the drawer
 */
export type DsDrawerPosition = 'start' | 'end';
/**
 * Available column sizes for drawer width
 */
export type DsDrawerColumns = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

/**
 * Also forwards `data-*` attributes to the dialog.
 */
export interface DsDrawerProps extends Pick<DialogProps, 'closeOnEscape' | 'closeOnInteractOutside'> {
	/**
	 * Whether the drawer is open
	 */
	open: boolean;
	/**
	 * Callback when the drawer open state changes
	 */
	onOpenChange: (open: boolean) => void;
	/**
	 * Called when focus is about to move into the drawer as it opens.
	 * Call `event.preventDefault()` to stop the drawer from stealing focus,
	 * keeping the caret where it was (e.g. in a text input that triggered the
	 * drawer). Useful for type-ahead / popover patterns.
	 */
	onOpenAutoFocus?: (event: Event) => void;
	/**
	 * Number of grid columns the drawer should span (1-12).
	 * Accepts a responsive value, e.g. `{ lg: 4, md: 6 }`.
	 * @default 4
	 */
	columns?: ResponsiveValue<DsDrawerColumns>;
	/**
	 * Position of the drawer
	 * @default 'end'
	 */
	position?: DsDrawerPosition;
	/**
	 * Whether to show backdrop overlay
	 * @default false
	 */
	backdrop?: boolean;
	/**
	 * Whether to append the drawer to the body instead of rendering in place
	 * @default false
	 */
	portal?: boolean;
	/**
	 * Ref to the dialog element
	 */
	ref?: Ref<HTMLDivElement>;
	/**
	 * Additional CSS styles
	 */
	style?: CSSProperties;
	/**
	 * Additional CSS class names
	 */
	className?: string;
	/**
	 * Children components
	 */
	children: ReactNode;
}

export interface DsDrawerCloseTriggerProps {
	style?: CSSProperties;
	className?: string;
	locale?: {
		/**
		 * Accessible name of the icon-only close button.
		 * @default 'Close'
		 */
		close?: string;
	};
}
