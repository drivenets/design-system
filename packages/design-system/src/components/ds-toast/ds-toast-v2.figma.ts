// url=https://www.figma.com/design/nha3m67y7S57cHCSuQO2gp/DAP-Design-System-1.2?node-id=50191-70653
// source=https://github.com/drivenets/design-system/tree/main/packages/design-system/src/components/ds-toast
// component=DsToast
import figma from 'figma';

// The `DsToastV2` component set maps onto the same code component as the older set (see ds-toast.figma.ts).
const instance = figma.selectedInstance;

const variant = instance.getEnum('type', {
	info: 'info',
	success: 'success',
	warning: 'warning',
	error: 'error',
});

const structure = instance.findInstance('Structure_ToastV2', { traverseInstances: true });

const extended =
	structure.type === 'INSTANCE' ? structure.getEnum('type', { extended: true, minimal: false }) : true;
const withButtons = structure.type === 'INSTANCE' ? structure.getBoolean('with-btn') : false;

const titleLine = extended ? `\n\ttitle: 'Title',` : '';
const secondaryAction = '<DsButtonV3 variant="secondary" color="light" size="small">Action</DsButtonV3>';
const actions = extended
	? `(\n\t\t<>\n\t\t\t<DsButtonV3 variant="tertiary" color="light" size="small">Action</DsButtonV3>\n\t\t\t${secondaryAction}\n\t\t</>\n\t)`
	: secondaryAction;
const actionsLine = withButtons ? `\n\tactions: ${actions},` : '';

export default {
	example: figma.code`const { createToast } = useToaster();

createToast({
	variant: '${variant}',${titleLine}
	description: 'Description',${actionsLine}
});`,
	imports: [
		"import { useToaster } from '@drivenets/design-system';",
		"import { DsButtonV3 } from '@drivenets/design-system';",
	],
	id: 'ds-toast-v2',
	metadata: { nestable: false },
} satisfies figma.Template;
