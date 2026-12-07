// url=https://www.figma.com/design/nha3m67y7S57cHCSuQO2gp/DAP-Design-System-1.2?node-id=44938-120667
// source=https://github.com/drivenets/design-system/tree/main/packages/design-system/src/components/ds-layer-control
// component=DsLayerControl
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

const items = empty
	? '[]'
	: `[{ id: 'site-name', label: 'site-name', icon: <DsMapPanelIcon variant="site" /> }]`;

const componentImport = empty ? 'DsLayerControl' : 'DsLayerControl, DsMapPanelIcon';

export default {
	example: figma.code`<DsLayerControl
	label="${label}"
	items={${items}}${disabled ? '\n\tdisabled' : ''}
	onOpen={() => {}}
	onItemRemove={(item) => {}}
/>`,
	imports: [`import { ${componentImport} } from '@drivenets/design-system';`],
	id: 'ds-layer-control',
	metadata: { nestable: true },
} satisfies figma.Template;
