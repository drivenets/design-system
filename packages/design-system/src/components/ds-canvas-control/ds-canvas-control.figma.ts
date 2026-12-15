// url=https://www.figma.com/design/nha3m67y7S57cHCSuQO2gp/DAP-Design-System-1.2?node-id=48386-8105
// source=https://github.com/drivenets/design-system/tree/main/packages/design-system/src/components/ds-canvas-control
// component=DsCanvasControl
import figma from 'figma';

const instance = figma.selectedInstance;

const actions = instance.getSlot('Slot');

export default {
	example: figma.code`<DsCanvasControl aria-label="Canvas controls">${actions}</DsCanvasControl>`,
	imports: ["import { DsCanvasControl } from '@drivenets/design-system';"],
	id: 'ds-canvas-control',
	metadata: { nestable: true },
} satisfies figma.Template;
