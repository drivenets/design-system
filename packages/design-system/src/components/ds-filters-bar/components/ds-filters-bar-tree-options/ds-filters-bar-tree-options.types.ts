import type { ReactNode } from 'react';
import type { DsFilterOption, DsFilterTreeNode } from '../../ds-filters-bar.types';
import type { OptionLoaderStatus } from '../../use-option-loader';

export interface TreeOptionsLocale {
	loading: string;
	noOptions: string;
	noMatches: string;
	loadError: string;
	retry: string;
}

export interface TreeOptionsProps {
	/**
	 * Accessible name of the tree
	 */
	label: string;
	/**
	 * The whole tree; `search` narrows what is shown
	 */
	nodes: ReadonlyArray<DsFilterTreeNode>;
	/**
	 * Checked node values, normalized on `nodes`
	 */
	value: ReadonlyArray<string>;
	search: string;
	/**
	 * State of the loader behind `nodes`. Omit for static nodes.
	 */
	status?: OptionLoaderStatus;
	locale: TreeOptionsLocale;
	className?: string;
	renderOption?: (option: DsFilterOption) => ReactNode;
	onRetry?: () => void;
	/**
	 * Receives the value normalized on the whole tree, so a parent checked while searching only
	 * checks its shown descendants
	 */
	onValueChange: (value: ReadonlyArray<string>) => void;
}
