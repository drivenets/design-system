// url=https://www.figma.com/design/nha3m67y7S57cHCSuQO2gp/DAP-Design-System-1.2?node-id=27983-34074
// source=https://github.com/drivenets/design-system/tree/main/packages/design-system/src/components/ds-filter-status-icon
// component=DsFilterStatusIcon
import figma from 'figma';

const instance = figma.selectedInstance;

const status = instance.getEnum('type', {
	running: 'running',
	warning: 'warning',
	failure: 'failed',
	pause: 'paused',
	success: 'success',
	info: 'info',
});
const state = instance.getEnum('state', {
	active: '',
	'non-active': ' state="inactive"',
	inverse: ' state="inverse"',
	outline: ' state="outline"',
});

export default {
	example: figma.code`<DsFilterStatusIcon status="${status}"${state} />`,
	imports: ["import { DsFilterStatusIcon } from '@drivenets/design-system';"],
	id: 'ds-filter-status-icon',
	metadata: { nestable: true },
} satisfies figma.Template;
