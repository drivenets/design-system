import type { CSSProperties, MouseEvent, ReactNode, Ref } from 'react';

export interface SelectionSummaryLocale {
	/**
	 * Accessible name of the header button.
	 * @default (label) => `Open ${label}`
	 */
	openLabel?: (label: string) => string;
	/**
	 * How the count is announced after the name of the header button.
	 * @default (count) => `${count} selected`
	 */
	selectedCount?: (count: number) => string;
}

export interface DsSelectionSummaryProps {
	ref?: Ref<HTMLDivElement>;
	/**
	 * Name of what is being selected, on one line. A longer name is cut with an ellipsis.
	 */
	label: string;
	/**
	 * Number of selected values, shown next to the label. Without it no count is shown.
	 */
	count?: number;
	/**
	 * Greys out the header, hides the count and blocks opening. The header stays focusable, so screen
	 * reader users still reach it. It does not reach the tags: pass `disabled` to each of them too.
	 * @default false
	 */
	disabled?: boolean;
	locale?: SelectionSummaryLocale;
	className?: string;
	style?: CSSProperties;
	/**
	 * Selected values, one `DsTag` each, shown in a box under the header. Every direct child becomes
	 * one list item; with no children only the header is shown. Give a tag `onDelete` to let the user
	 * remove its value.
	 */
	children?: ReactNode;
	/**
	 * Called when the header is activated. Show the full list of values in response;
	 * the component does not navigate on its own.
	 */
	onOpen?: (event: MouseEvent<HTMLButtonElement>) => void;
}
