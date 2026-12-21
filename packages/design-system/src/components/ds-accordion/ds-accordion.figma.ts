// url=https://www.figma.com/design/nha3m67y7S57cHCSuQO2gp/DAP-Design-System-1.2?node-id=48966-3512
// source=https://github.com/drivenets/design-system/tree/main/packages/design-system/src/components/ds-accordion
// component=DsAccordion
import figma from 'figma';

const instance = figma.selectedInstance;

const open = instance.getEnum('type', { close: false, open: true });

const header = instance.findInstance('Structure_AccordionHeader', { traverseInstances: true });
const hasIcon = header.type === 'INSTANCE' ? header.getBoolean('icon') : false;
const hasMeta = header.type === 'INSTANCE' ? header.getBoolean('right-side-slot') : false;
const meta = header.type === 'INSTANCE' && hasMeta ? header.getSlot('right side slot') : undefined;

const titleText = instance.findText('Title', { traverseInstances: true });
const title = titleText.type === 'TEXT' ? titleText.textContent : 'Title';

const body = instance.findInstance('Part_AccordionContent');
const content = body.type === 'INSTANCE' ? body.getSlot('content slot') : undefined;

const icon = hasIcon
	? figma.code`<DsIcon icon="deployed_code" size="small" aria-hidden="true" />`
	: undefined;
const endAdornment = icon || meta ? figma.code` endAdornment={<>${icon}${meta}</>}` : undefined;
const defaultValue = open ? " defaultValue={['item']}" : '';

export default {
	example: figma.code`<DsAccordion${defaultValue}>
	<DsAccordion.Item value="item">
		<DsAccordion.Trigger${endAdornment}>${title}</DsAccordion.Trigger>
		<DsAccordion.Content>${content}</DsAccordion.Content>
	</DsAccordion.Item>
</DsAccordion>`,
	imports: ["import { DsAccordion, DsIcon } from '@drivenets/design-system';"],
	id: 'ds-accordion',
	metadata: { nestable: true },
} satisfies figma.Template;
