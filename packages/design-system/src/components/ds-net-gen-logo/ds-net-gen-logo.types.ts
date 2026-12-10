import type { CSSProperties, Ref } from 'react';

export const netGenLogoTones = ['color', 'greyscale'] as const;
export type DsNetGenLogoTone = (typeof netGenLogoTones)[number];

export interface DsNetGenLogoProps {
	/**
	 * `greyscale` signals that NetGen is unavailable or the entry point is disabled.
	 * @default 'color'
	 */
	tone?: DsNetGenLogoTone;

	/**
	 * Width and height in px. Figma's reference size is 48; keep it at 16 or more.
	 * @default 48
	 */
	size?: number;

	className?: string;

	style?: CSSProperties;

	ref?: Ref<SVGSVGElement>;

	/**
	 * Accessible name, e.g. "NetGen". Leave it out when a visible "NetGen" label sits next to the logo.
	 */
	'aria-label'?: string;
}
