// url=https://www.figma.com/design/nha3m67y7S57cHCSuQO2gp/DAP-Design-System-1.2?node-id=31155-54754
// source=https://github.com/drivenets/design-system/tree/main/packages/design-system/src/components/ds-net-gen-logo
// component=DsNetGenLogo
import figma from 'figma';

const tone = figma.selectedInstance.getEnum('color', {
	color: undefined,
	greyscale: 'greyscale',
});

export default {
	example: figma.code`<DsNetGenLogo${tone ? figma.code` tone="${tone}"` : ''} />`,
	imports: ["import { DsNetGenLogo } from '@drivenets/design-system';"],
	id: 'ds-net-gen-logo',
	metadata: { nestable: true },
} satisfies figma.Template;
