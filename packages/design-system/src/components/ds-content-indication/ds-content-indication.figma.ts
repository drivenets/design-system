// url=https://www.figma.com/design/nha3m67y7S57cHCSuQO2gp/DAP-Design-System-1.2?node-id=48395-71052
// source=https://github.com/drivenets/design-system/tree/main/packages/design-system/src/components/ds-content-indication
// component=DsContentIndication
import figma from 'figma';

const instance = figma.selectedInstance;

const status =
	instance.getEnum('content-status', {
		empty: 'empty',
		success: 'success',
		error: 'error',
		active: 'active',
	}) ?? 'empty';

export default {
	example: figma.code`<DsContentIndication status="${status}" />`,
	imports: ["import { DsContentIndication } from '@drivenets/design-system';"],
	id: 'ds-content-indication',
	metadata: { nestable: true },
} satisfies figma.Template;
