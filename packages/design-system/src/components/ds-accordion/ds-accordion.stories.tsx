import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { DsButtonV3 } from '../ds-button-v3';
import { DsIcon } from '../ds-icon';
import { DsAccordion } from './index';
import styles from './ds-accordion.stories.module.scss';

const meta: Meta<typeof DsAccordion> = {
	title: 'Components/Accordion',
	component: DsAccordion,
	parameters: {
		layout: 'centered',
	},
	decorators: [
		(Story) => (
			<div className={styles.wrapper}>
				<Story />
			</div>
		),
	],
	argTypes: {
		title: {
			control: 'text',
			description: 'Header text, truncated to one line',
		},
		endAdornment: {
			control: false,
			description: 'Status or short meta shown before the chevron',
		},
		children: {
			control: false,
			description: 'Content shown under the header while the accordion is open',
		},
		open: {
			control: 'boolean',
			description: 'Whether the content is shown (controlled)',
		},
		defaultOpen: {
			control: 'boolean',
			description: 'Whether the content is shown on first render (uncontrolled)',
		},
		disabled: {
			control: 'boolean',
			description: 'Keeps the accordion in its current state',
		},
		onOpenChange: {
			description: 'Called when the user opens or closes the accordion',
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
type Story = StoryObj<typeof DsAccordion>;

export const Default: Story = {
	args: {
		title: 'Resource manager',
		children: 'Allocates compute, memory and storage to the services that run on the cluster.',
	},
};

/**
 * Start open when the content is what most users come for and collapsing it is the exception.
 */
export const DefaultOpen: Story = {
	args: {
		title: 'Resource manager',
		defaultOpen: true,
		children: 'Allocates compute, memory and storage to the services that run on the cluster.',
	},
};

/**
 * Show a status icon or a short label, such as a version, before the chevron.
 * The adornment is part of the header button, so keep it free of actions.
 */
export const WithEndAdornment: Story = {
	args: {
		title: 'Resource manager',
		endAdornment: (
			<>
				<DsIcon icon="deployed_code" size="small" />
				1.0.4
			</>
		),
		children: 'Allocates compute, memory and storage to the services that run on the cluster.',
	},
};

/**
 * A long title stays on one line and ends with an ellipsis, so the header keeps its height.
 */
export const LongTitle: Story = {
	args: {
		title: 'Resource manager for the services that run on the primary and the standby cluster',
		endAdornment: '1.0.4',
		children: 'Allocates compute, memory and storage to the services that run on the cluster.',
	},
};

/**
 * Use a disabled accordion for a section that exists but cannot be opened right now.
 */
export const Disabled: Story = {
	args: {
		title: 'Resource manager',
		disabled: true,
		children: 'Allocates compute, memory and storage to the services that run on the cluster.',
	},
};

/**
 * A disabled accordion that is open keeps its content visible and cannot be closed.
 */
export const DisabledOpen: Story = {
	args: {
		title: 'Resource manager',
		disabled: true,
		defaultOpen: true,
		children: 'Allocates compute, memory and storage to the services that run on the cluster.',
	},
};

/**
 * Control the state with `open` and `onOpenChange` when something else on the
 * page needs to know it, or needs to open the accordion.
 */
export const Controlled: Story = {
	parameters: {
		docs: {
			source: { type: 'code' },
		},
	},
	render: function Render() {
		const [open, setOpen] = useState(false);

		return (
			<>
				<DsButtonV3 variant="secondary" size="small" onClick={() => setOpen(true)}>
					Show resource manager
				</DsButtonV3>
				<DsAccordion title="Resource manager" open={open} onOpenChange={setOpen}>
					Allocates compute, memory and storage to the services that run on the cluster.
				</DsAccordion>
			</>
		);
	},
};

/**
 * Stack accordions to build a list of sections. Each one opens and closes on
 * its own, so opening a section does not close the others.
 */
export const Stacked: Story = {
	render: () => (
		<>
			<DsAccordion title="Resource manager" endAdornment="1.0.4" defaultOpen>
				Allocates compute, memory and storage to the services that run on the cluster.
			</DsAccordion>
			<DsAccordion title="Scheduler" endAdornment="2.3.0">
				Decides when and where each job runs.
			</DsAccordion>
			<DsAccordion title="Telemetry collector" endAdornment="0.9.1">
				Gathers metrics and logs from every node.
			</DsAccordion>
		</>
	),
};

/**
 * Place an accordion in the content of another one to show a second level. The
 * nested accordion is indented under its parent.
 */
export const Nested: Story = {
	render: () => (
		<DsAccordion title="Packages" defaultOpen>
			<DsAccordion title="Resource manager" endAdornment="1.0.4" defaultOpen>
				Allocates compute, memory and storage to the services that run on the cluster.
			</DsAccordion>
			<DsAccordion title="Scheduler" endAdornment="2.3.0">
				Decides when and where each job runs.
			</DsAccordion>
		</DsAccordion>
	),
};
