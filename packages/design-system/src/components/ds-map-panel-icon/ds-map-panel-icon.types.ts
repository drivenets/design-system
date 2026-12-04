import type { CSSProperties, Ref } from 'react';

export const mapPanelIconVariants = ['site', 'cable', 'stage', 'tech', 'device'] as const;
export type MapPanelIconVariant = (typeof mapPanelIconVariants)[number];

export const mapPanelIconSizes = ['small', 'medium'] as const;
export type MapPanelIconSize = (typeof mapPanelIconSizes)[number];

export const mapPanelIconColors = ['blue', 'orange', 'teal', 'pink'] as const;
export type MapPanelIconColor = (typeof mapPanelIconColors)[number];

export const mapPanelIconStages = ['deployed', 'planned', 'designed'] as const;
export type MapPanelIconStage = (typeof mapPanelIconStages)[number];

export interface DsMapPanelIconProps {
	ref?: Ref<HTMLSpanElement>;
	/**
	 * Kind of map object the icon stands for: a `site` pin, a `cable` line, a lifecycle `stage` line,
	 * a `tech` (technology) curve or a `device` square.
	 * @default 'site'
	 */
	variant?: MapPanelIconVariant;
	/**
	 * `small` is 16px, for tags; `medium` is 20px, for list rows and legends.
	 * @default 'small'
	 */
	size?: MapPanelIconSize;
	/**
	 * Core color of the `site` pin, for the kind of site. Use the color the site has on the map.
	 * Ignored by the other variants.
	 * @default 'blue'
	 */
	color?: MapPanelIconColor;
	/**
	 * Line pattern of the `stage` variant: `deployed` is solid, `planned` is dotted, `designed` is dashed.
	 * Ignored by the other variants.
	 * @default 'deployed'
	 */
	stage?: MapPanelIconStage;
	/**
	 * Accessible name. Set it only when no text next to the icon says the same; without it the icon
	 * is hidden from assistive technology.
	 */
	'aria-label'?: string;
	className?: string;
	style?: CSSProperties;
}
