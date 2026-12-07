// url=https://www.figma.com/design/nha3m67y7S57cHCSuQO2gp/DAP-Design-System-1.2?node-id=27983-35123
// source=https://github.com/drivenets/design-system/tree/main/packages/design-system/src/components/ds-dap-icon
// component=DsDapIcon
//
// `DapFavIconV1` also holds `company=att` variants. Only `company=dap` ships in code, so any
// other company falls back to the DAP mark.
import figma from 'figma';

const instance = figma.selectedInstance;

const size = instance.getEnum('size', { small: 'small', medium: 'medium' }) ?? 'medium';

const color = instance.getEnum('color', { 'dark-blue': 'dark-blue', white: 'white' }) ?? 'dark-blue';

const attrs = [size === 'medium' ? '' : `size="${size}"`, color === 'dark-blue' ? '' : `color="${color}"`]
	.filter(Boolean)
	.join(' ');

export default {
	example: figma.code`<DsDapIcon ${attrs} />`,
	imports: ["import { DsDapIcon } from '@drivenets/design-system';"],
	id: 'ds-dap-icon',
	metadata: { nestable: true },
} satisfies figma.Template;
