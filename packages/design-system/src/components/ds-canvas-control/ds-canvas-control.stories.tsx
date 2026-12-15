import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { DsButtonV3 } from '../ds-button-v3';
import { DsDivider } from '../ds-divider';
import { DsCanvasControl } from './index';

const meta: Meta<typeof DsCanvasControl> = {
	title: 'Components/CanvasControl',
	component: DsCanvasControl,
	parameters: {
		layout: 'centered',
	},
	argTypes: {
		children: {
			control: false,
			description: 'Icon-only tertiary small `DsButtonV3` actions, with a `DsDivider` between groups',
		},
		'aria-label': {
			control: 'text',
			description: 'Names the toolbar for assistive technology',
		},
		'aria-labelledby': {
			control: false,
		},
		className: {
			table: { disable: true },
			control: false,
		},
		style: {
			table: { disable: true },
			control: false,
		},
		ref: {
			table: { disable: true },
			control: false,
		},
	},
};

export default meta;
type Story = StoryObj<typeof DsCanvasControl>;

export const Default: Story = {
	args: {
		'aria-label': 'Canvas controls',
	},
	render: (args) => (
		<DsCanvasControl {...args}>
			<DsButtonV3 variant="tertiary" size="small" icon="add" aria-label="Zoom in" />
			<DsButtonV3 variant="tertiary" size="small" icon="remove" aria-label="Zoom out" />
		</DsCanvasControl>
	),
};

/**
 * Put a `DsDivider` between groups of related actions, such as zoom and fit.
 * Never start or end the control with a divider.
 */
export const Grouped: Story = {
	args: {
		'aria-label': 'Canvas controls',
	},
	render: (args) => (
		<DsCanvasControl {...args}>
			<DsButtonV3 variant="tertiary" size="small" icon="add" aria-label="Zoom in" />
			<DsButtonV3 variant="tertiary" size="small" icon="remove" aria-label="Zoom out" />
			<DsDivider />
			<DsButtonV3 variant="tertiary" size="small" icon="fit_screen" aria-label="Fit to screen" />
			<DsButtonV3 variant="tertiary" size="small" icon="swap_vert" aria-label="Change direction" />
		</DsCanvasControl>
	),
};

/**
 * For an action that switches a mode on and off, set the button's `selected`
 * prop. It shows the on state and tells screen readers the button is pressed.
 */
export const Toggles: Story = {
	parameters: {
		docs: {
			source: { type: 'code' },
		},
	},
	render: function Render() {
		const [labelsHidden, setLabelsHidden] = useState(false);
		const [collapsed, setCollapsed] = useState(false);

		return (
			<DsCanvasControl aria-label="Canvas controls">
				<DsButtonV3
					variant="tertiary"
					size="small"
					icon={labelsHidden ? 'visibility_off' : 'visibility'}
					aria-label="Hide labels"
					selected={labelsHidden}
					onClick={() => setLabelsHidden(!labelsHidden)}
				/>
				<DsButtonV3
					variant="tertiary"
					size="small"
					icon="collapse_all"
					aria-label="Collapse all"
					selected={collapsed}
					onClick={() => setCollapsed(!collapsed)}
				/>
			</DsCanvasControl>
		);
	},
};

/**
 * Disable an action that cannot run right now, such as zooming out at the
 * lowest zoom level. Arrow keys skip it.
 */
export const DisabledAction: Story = {
	args: {
		'aria-label': 'Canvas controls',
	},
	render: (args) => (
		<DsCanvasControl {...args}>
			<DsButtonV3 variant="tertiary" size="small" icon="add" aria-label="Zoom in" />
			<DsButtonV3 variant="tertiary" size="small" icon="remove" aria-label="Zoom out" disabled />
			<DsButtonV3 variant="tertiary" size="small" icon="fit_screen" aria-label="Fit to screen" />
		</DsCanvasControl>
	),
};
