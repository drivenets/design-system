import type { CSSProperties, Ref } from 'react';

export const dsDapIconSizes = ['small', 'medium'] as const;
export type DsDapIconSize = (typeof dsDapIconSizes)[number];

export const dsDapIconColors = ['dark-blue', 'white'] as const;
export type DsDapIconColor = (typeof dsDapIconColors)[number];

export interface DsDapIconProps {
	/**
	 * `small` is 16 px, `medium` is 32 px. Each size has its own optically tuned glyph.
	 * @default 'medium'
	 */
	size?: DsDapIconSize;

	/**
	 * Use `dark-blue` on light surfaces and `white` on dark or colored ones.
	 * @default 'dark-blue'
	 */
	color?: DsDapIconColor;

	className?: string;

	style?: CSSProperties;

	ref?: Ref<SVGSVGElement>;

	/**
	 * Accessible name, usually the brand name. Without it the mark is decorative and hidden from assistive tech.
	 */
	'aria-label'?: string;
}
