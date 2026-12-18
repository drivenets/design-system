// url=https://www.figma.com/design/nha3m67y7S57cHCSuQO2gp/DAP-Design-System-1.2?node-id=48373-380
// source=https://github.com/drivenets/design-system/tree/main/packages/design-system/src/components/ds-code-chip
// component=DsCodeChip
import figma from 'figma';

const instance = figma.selectedInstance;

const type = instance.getEnum('type', {
	'workflow-level': 'variable',
	task: 'literal',
});

const valueLayerName = type === 'literal' ? '\\{{x}}' : 'Tag-name';
const valueNode = instance.findText(valueLayerName);
const fallbackValue = type === 'literal' ? '\\{{x}}' : '{{x}}';
const value = valueNode.type === 'TEXT' ? valueNode.textContent : fallbackValue;

const attrs = [`value="${value}"`, type === 'literal' ? 'type="literal"' : ''].filter(Boolean).join(' ');

export default {
	example: figma.code`<DsCodeChip ${attrs} />`,
	imports: ["import { DsCodeChip } from '@drivenets/design-system';"],
	id: 'ds-code-chip',
	metadata: { nestable: true },
} satisfies figma.Template;
