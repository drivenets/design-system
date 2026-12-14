import type { CSSProperties, ReactNode } from 'react';
import type { DsAsChildTriggerProps } from '../../utils/as-child-trigger-props';

export interface DsVerticalTabsRootProps {
	/**
	 * Currently selected tab value
	 */
	value?: string;
	/**
	 * Callback when selected tab changes
	 */
	onValueChange?: (value: string | null) => void;
	/**
	 * Additional CSS class names
	 */
	className?: string;
	/**
	 * Optional inline styles
	 */
	style?: CSSProperties;
	/**
	 * Child components (DsVerticalTabs.List, etc.)
	 */
	children: ReactNode;
}

export interface DsVerticalTabsListProps {
	/**
	 * Additional CSS class names
	 */
	className?: string;
	/**
	 * Tab trigger components
	 */
	children: ReactNode;
}

/**
 * Besides its own props, the tab forwards `ref` and the props a wrapping `DsTooltip` injects
 */
export interface DsVerticalTabsTabProps extends DsAsChildTriggerProps<HTMLButtonElement> {
	/**
	 * Value that identifies this tab
	 */
	value: string;
	/**
	 * Whether the tab is disabled. Wrapped in `DsTooltip`, a disabled tab stays focusable so the
	 * tooltip can explain why, and still cannot be selected.
	 */
	disabled?: boolean;
	/**
	 * Additional CSS class names
	 */
	className?: string;
	/**
	 * Tab content (label, icons, badges, etc.)
	 */
	children: ReactNode;
}

export interface DsVerticalTabsContentProps {
	/**
	 * Value that identifies which tab this content belongs to
	 */
	value: string;
	/**
	 * Additional CSS class names
	 */
	className?: string;
	/**
	 * Content to display when tab is active
	 */
	children: ReactNode;
}
