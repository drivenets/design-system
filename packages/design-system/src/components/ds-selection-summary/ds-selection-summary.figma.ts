// url=https://www.figma.com/design/nha3m67y7S57cHCSuQO2gp/DAP-Design-System-1.2?node-id=44938-120667
// source=https://github.com/drivenets/design-system/tree/main/packages/design-system/src/components/ds-selection-summary
// component=DsSelectionSummary
import figma from 'figma';

const instance = figma.selectedInstance;

const empty = instance.getEnum('IsEmpty', {
	true: true,
	false: false,
});

const labelNode = instance.findText('Layer name', { traverseInstances: true });
const label = labelNode.type === 'TEXT' ? labelNode.textContent : 'Layer name';

const header = instance.findInstance('Part_LayersHeader', { traverseInstances: true });
const disabled =
	header.type === 'INSTANCE'
		? header.getEnum('disabled', {
				true: true,
				false: false,
			})
		: false;

const disabledAttr = disabled ? ' disabled' : '';

const emptyExample = figma.code`<DsSelectionSummary label="${label}" count={0}${disabledAttr} onOpen={() => {}} />`;

const filledExample = figma.code`<DsSelectionSummary label="${label}" count={1}${disabledAttr} onOpen={() => {}}>
	<DsTag label="site-name"${disabledAttr} onDelete={() => {}} />
</DsSelectionSummary>`;

export default {
	example: empty ? emptyExample : filledExample,
	imports: [
		empty
			? "import { DsSelectionSummary } from '@drivenets/design-system';"
			: "import { DsSelectionSummary, DsTag } from '@drivenets/design-system';",
	],
	id: 'ds-selection-summary',
	metadata: { nestable: true },
} satisfies figma.Template;
