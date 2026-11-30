import type { CSSProperties, ReactNode, Ref } from 'react';

export interface DsStackProps {
	/**
	 * Flex direction of the stack (maps to CSS `flex-direction`).
	 * @default row
	 */
	direction?: CSSProperties['flexDirection'];
	/**
	 * Space between children (maps to CSS `gap`). Accepts any valid CSS gap value,
	 * e.g. `8`, `'1rem'`, `'var(--ds-space-2)'`.
	 */
	gap?: CSSProperties['gap'];
	/**
	 * Cross-axis alignment of children (maps to CSS `align-items`).
	 */
	alignItems?: CSSProperties['alignItems'];
	/**
	 * Main-axis alignment of children (maps to CSS `justify-content`).
	 */
	justifyContent?: CSSProperties['justifyContent'];
	/**
	 * Flex shorthand applied to the stack itself (maps to CSS `flex`).
	 */
	flex?: CSSProperties['flex'];
	/**
	 * Whether and how children wrap onto multiple lines (maps to CSS `flex-wrap`).
	 */
	flexWrap?: CSSProperties['flexWrap'];
	/**
	 * Width of the stack container (maps to CSS `width`).
	 */
	width?: CSSProperties['width'];

	children?: ReactNode;
	className?: string;
	style?: CSSProperties;
	ref?: Ref<HTMLDivElement>;
}
