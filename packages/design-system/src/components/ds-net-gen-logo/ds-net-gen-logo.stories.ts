import type { Meta, StoryObj } from '@storybook/react-vite';
import { DsNetGenLogo, netGenLogoTones } from './index';

const meta: Meta<typeof DsNetGenLogo> = {
	title: 'Components/NetGenLogo',
	component: DsNetGenLogo,
	parameters: { layout: 'centered' },
	argTypes: {
		tone: { control: 'select', options: netGenLogoTones },
		size: { control: { type: 'number', min: 16 } },
		className: { table: { disable: true } },
		style: { table: { disable: true } },
		ref: { table: { disable: true } },
	},
};

export default meta;
type Story = StoryObj<typeof DsNetGenLogo>;

export const Default: Story = {
	args: {
		tone: 'color',
	},
};

/**
 * NetGen is unavailable, or the entry point is disabled.
 */
export const Greyscale: Story = {
	args: {
		tone: 'greyscale',
	},
};

/**
 * Pass `aria-label` when the logo is a standalone, icon-only entry point.
 */
export const Labelled: Story = {
	args: {
		'aria-label': 'NetGen',
	},
};

/**
 * The mark stays legible down to 16 px.
 */
export const Small: Story = {
	args: {
		size: 16,
	},
};
