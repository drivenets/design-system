// url=https://www.figma.com/design/nha3m67y7S57cHCSuQO2gp/DAP-Design-System-1.2?node-id=44912-1797
// source=https://github.com/drivenets/design-system/tree/main/packages/design-system/src/components/ds-map-panel-icon
// component=DsMapPanelIcon
import figma from 'figma';

const instance = figma.selectedInstance;

const variant = instance.getEnum('variant', {
	site: 'site',
	cable: 'cable',
	stage: 'stage',
	tech: 'tech',
	device: 'device',
});

const size = instance.getEnum('size', {
	small: 'small',
	medium: 'medium',
});

const pin = instance.findInstance('Part_iconPin', { traverseInstances: true });
const color =
	variant === 'site' && pin.type === 'INSTANCE'
		? pin.getEnum('color', {
				blue: 'blue',
				orange: 'orange',
				teal: 'teal',
				pink: 'pink',
			})
		: undefined;

const attrs = [
	variant ? `variant="${variant}"` : '',
	size && size !== 'small' ? `size="${size}"` : '',
	color && color !== 'blue' ? `color="${color}"` : '',
]
	.filter(Boolean)
	.join(' ');

export default {
	example: figma.code`<DsMapPanelIcon ${attrs} />`,
	imports: ["import { DsMapPanelIcon } from '@drivenets/design-system';"],
	id: 'ds-map-panel-icon',
	metadata: { nestable: true },
} satisfies figma.Template;
