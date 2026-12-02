// url=https://www.figma.com/design/nha3m67y7S57cHCSuQO2gp/DAP-Design-System-1.2?node-id=15324-20694
// source=https://github.com/drivenets/design-system/tree/main/packages/design-system/src/components/ds-dap-header-logo
// component=DsDapHeaderLogo
//
// The Figma symbol also holds the apps button; in code that is a separate `DsButtonV3` the top bar places next to the logo.
import figma from 'figma';

export default {
	example: figma.code`<a href="/" aria-label="DAP home">
	<DsDapHeaderLogo />
</a>`,
	imports: ["import { DsDapHeaderLogo } from '@drivenets/design-system';"],
	id: 'ds-dap-header-logo',
	metadata: { nestable: true },
} satisfies figma.Template;
