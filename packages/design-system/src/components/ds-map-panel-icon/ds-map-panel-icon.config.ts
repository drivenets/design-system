import type { TechnologyStage } from '../ds-technology';
import type { MapPanelIconSize } from './ds-map-panel-icon.types';

export const LINE_THICKNESS = 2;

const CAP_RADIUS = LINE_THICKNESS / 2;
const DASH_GAP = 4;

export const lineWidths: Record<'cable' | 'stage', Record<MapPanelIconSize, number>> = Object.freeze({
	cable: { small: 10, medium: 12 },
	stage: { small: 12, medium: 12 },
});

const segment = (from: number, length: number) => `M${String(from)} ${String(CAP_RADIUS)}h${String(length)}`;

export const getLinePath = (stage: TechnologyStage, width: number): string => {
	const start = CAP_RADIUS;
	const length = width - LINE_THICKNESS;

	if (stage === 'planned') {
		return [start, start + length / 2, start + length].map((dot) => segment(dot, 0)).join('');
	}

	if (stage === 'designed') {
		const dash = (length - DASH_GAP) / 2;

		return segment(start, dash) + segment(start + dash + DASH_GAP, dash);
	}

	return segment(start, length);
};
