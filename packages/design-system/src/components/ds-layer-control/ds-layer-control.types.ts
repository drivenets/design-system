import type { CSSProperties, MouseEvent, ReactNode, Ref } from 'react';

export interface LayerControlItem {
	/**
	 * Unique within `items`.
	 */
	id: string;
	label: string;
	/**
	 * Shown before the label, e.g. a `DsMapPanelIcon` that matches how the value is drawn on the map.
	 */
	icon?: ReactNode;
}

export interface LayerControlLocale {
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
	/**
	 * Accessible name of the remove button of one item.
	 * @default (itemLabel) => `Remove ${itemLabel}`
	 */
	removeItemLabel?: (itemLabel: string) => string;
}

export interface DsLayerControlProps {
	ref?: Ref<HTMLDivElement>;
	/**
	 * Name of the layer, on one line. A longer name is cut with an ellipsis.
	 */
	label: string;
	/**
	 * Selected values of the layer, shown as tags under the header. The count is the length of this list.
	 * The component keeps no selection of its own: pass the new list after a change.
	 * @default []
	 */
	items?: LayerControlItem[];
	/**
	 * Shows the number of selected values next to the label.
	 * @default true
	 */
	showCount?: boolean;
	/**
	 * Greys out the row and blocks opening the layer and removing values. The header stays focusable,
	 * so screen reader users still reach it.
	 * @default false
	 */
	disabled?: boolean;
	locale?: LayerControlLocale;
	className?: string;
	style?: CSSProperties;
	/**
	 * Called when the header is activated. Show the list of the layer's values in response;
	 * the component does not navigate on its own.
	 */
	onOpen?: (event: MouseEvent<HTMLButtonElement>) => void;
	/**
	 * Called with the item whose remove button was activated. Remove it from `items` in response.
	 * Without it the tags have no remove button.
	 */
	onItemRemove?: (item: LayerControlItem) => void;
}
