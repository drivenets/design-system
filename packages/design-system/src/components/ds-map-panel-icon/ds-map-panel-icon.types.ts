import type { CSSProperties, Ref } from 'react';
import type { MapPinColor } from '../ds-map-pin';
import type { TechnologyStage } from '../ds-technology';

export const mapPanelIconVariants = ['site', 'cable', 'stage', 'tech', 'device'] as const;
export type MapPanelIconVariant = (typeof mapPanelIconVariants)[number];

export const mapPanelIconSizes = ['small', 'medium'] as const;
export type MapPanelIconSize = (typeof mapPanelIconSizes)[number];

export interface DsMapPanelIconProps {
	ref?: Ref<HTMLSpanElement>;
	/**
	 * Kind of map object the icon stands for: a `site` pin, a `cable` line, a lifecycle `stage` line,
	 * a `tech` (technology) curve or a `device` square.
	 * @default 'site'
	 */
	variant?: MapPanelIconVariant;
	/**
	 * `small` for tags; `medium` for list rows and legends.
	 * @default 'small'
	 */
	size?: MapPanelIconSize;
	/**
	 * Core color of the `site` pin, for the kind of site. Use the color the site has on the map.
	 * Ignored by the other variants.
	 * @default 'blue'
	 */
	color?: MapPinColor;
	/**
	 * Line pattern of the `stage` variant: `deployed` is solid, `planned` is dotted, `designed` is dashed.
	 * Ignored by the other variants.
	 * @default 'deployed'
	 */
	stage?: TechnologyStage;
	/**
	 * Accessible name. Set it only when no text next to the icon says the same; without it the icon
	 * is hidden from assistive technology.
	 */
	'aria-label'?: string;
	className?: string;
	style?: CSSProperties;
}
