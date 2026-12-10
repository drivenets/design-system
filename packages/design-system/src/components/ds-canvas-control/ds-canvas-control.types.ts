import type { CSSProperties, ReactNode, Ref } from 'react';

export interface DsCanvasControlProps {
	ref?: Ref<HTMLDivElement>;
	className?: string;
	style?: CSSProperties;
	/**
	 * Icon-only `DsButtonV3` actions (`variant="tertiary"`, `size="small"`), stacked
	 * top to bottom. Put a horizontal `DsDivider` between groups of actions.
	 */
	children?: ReactNode;
	/**
	 * Names the toolbar for assistive technology, for example "Canvas controls".
	 */
	'aria-label'?: string;
	'aria-labelledby'?: string;
}
