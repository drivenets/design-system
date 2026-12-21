import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { DsButtonV3 } from '../ds-button-v3';
import { DsIcon } from '../ds-icon';
import { DsAccordion } from './index';
import styles from './ds-accordion.stories.module.scss';

const meta: Meta<typeof DsAccordion> = {
	title: 'Components/Accordion',
	component: DsAccordion,
	subcomponents: {
		'DsAccordion.Item': DsAccordion.Item,
		'DsAccordion.Trigger': DsAccordion.Trigger,
		'DsAccordion.Content': DsAccordion.Content,
	},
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
		children: {
			control: false,
			description: '`DsAccordion.Item` elements',
		},
		value: {
			control: 'object',
			description: 'Values of the open items (controlled)',
		},
		defaultValue: {
			control: 'object',
			description: 'Values of the items that are open on first render (uncontrolled)',
		},
		multiple: {
			control: 'boolean',
			description: 'Lets several items be open at once',
		},
		disabled: {
			control: 'boolean',
			description: 'Keeps every item in its current state',
		},
		onValueChange: {
			description: 'Called with the values of the open items when the user opens or closes an item',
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
	render: (args) => (
		<DsAccordion {...args}>
			<DsAccordion.Item value="resource-manager">
				<DsAccordion.Trigger>Resource manager</DsAccordion.Trigger>
				<DsAccordion.Content>
					Allocates compute, memory and storage to the services that run on the cluster.
				</DsAccordion.Content>
			</DsAccordion.Item>
		</DsAccordion>
	),
};

/**
 * List an item in `defaultValue` to start it open, when its content is what
 * most users come for and collapsing it is the exception.
 */
export const DefaultOpen: Story = {
	args: {
		defaultValue: ['resource-manager'],
	},
	render: (args) => (
		<DsAccordion {...args}>
			<DsAccordion.Item value="resource-manager">
				<DsAccordion.Trigger>Resource manager</DsAccordion.Trigger>
				<DsAccordion.Content>
					Allocates compute, memory and storage to the services that run on the cluster.
				</DsAccordion.Content>
			</DsAccordion.Item>
		</DsAccordion>
	),
};

/**
 * Show a status icon or a short label, such as a version, before the chevron.
 * The adornment is part of the header button, so keep it free of actions.
 */
export const WithEndAdornment: Story = {
	render: (args) => (
		<DsAccordion {...args}>
			<DsAccordion.Item value="resource-manager">
				<DsAccordion.Trigger
					endAdornment={
						<>
							<DsIcon icon="deployed_code" size="small" aria-hidden="true" />
							1.0.4
						</>
					}
				>
					Resource manager
				</DsAccordion.Trigger>
				<DsAccordion.Content>
					Allocates compute, memory and storage to the services that run on the cluster.
				</DsAccordion.Content>
			</DsAccordion.Item>
		</DsAccordion>
	),
};

/**
 * A long title stays on one line and ends with an ellipsis, so the header keeps its height.
 */
export const LongTitle: Story = {
	render: (args) => (
		<DsAccordion {...args}>
			<DsAccordion.Item value="resource-manager">
				<DsAccordion.Trigger endAdornment="1.0.4">
					Resource manager for the services that run on the primary and the standby cluster
				</DsAccordion.Trigger>
				<DsAccordion.Content>
					Allocates compute, memory and storage to the services that run on the cluster.
				</DsAccordion.Content>
			</DsAccordion.Item>
		</DsAccordion>
	),
};

/**
 * Disable an item for a section that exists but cannot be opened right now.
 * Its header stays focusable, so keyboard and screen reader users can still find it.
 * Set `disabled` on `DsAccordion` to disable every item.
 */
export const Disabled: Story = {
	render: (args) => (
		<DsAccordion {...args}>
			<DsAccordion.Item value="resource-manager" disabled>
				<DsAccordion.Trigger>Resource manager</DsAccordion.Trigger>
				<DsAccordion.Content>
					Allocates compute, memory and storage to the services that run on the cluster.
				</DsAccordion.Content>
			</DsAccordion.Item>
		</DsAccordion>
	),
};

/**
 * A disabled item that is open keeps its content visible and cannot be closed.
 */
export const DisabledOpen: Story = {
	args: {
		defaultValue: ['resource-manager'],
	},
	render: (args) => (
		<DsAccordion {...args}>
			<DsAccordion.Item value="resource-manager" disabled>
				<DsAccordion.Trigger>Resource manager</DsAccordion.Trigger>
				<DsAccordion.Content>
					Allocates compute, memory and storage to the services that run on the cluster.
				</DsAccordion.Content>
			</DsAccordion.Item>
		</DsAccordion>
	),
};

/**
 * Control the open items with `value` and `onValueChange` when something else
 * on the page needs to know them, or needs to open an item.
 */
export const Controlled: Story = {
	parameters: {
		docs: {
			source: { type: 'code' },
		},
	},
	render: function Render() {
		const [value, setValue] = useState<string[]>([]);

		return (
			<>
				<DsButtonV3 variant="secondary" size="small" onClick={() => setValue(['resource-manager'])}>
					Show resource manager
				</DsButtonV3>
				<DsAccordion value={value} onValueChange={setValue}>
					<DsAccordion.Item value="resource-manager">
						<DsAccordion.Trigger>Resource manager</DsAccordion.Trigger>
						<DsAccordion.Content>
							Allocates compute, memory and storage to the services that run on the cluster.
						</DsAccordion.Content>
					</DsAccordion.Item>
				</DsAccordion>
			</>
		);
	},
};

/**
 * Add several items to build a list of sections. Each one opens and closes on
 * its own, so opening a section does not close the others. Arrow Up, Arrow
 * Down, Home and End move focus between the headers.
 */
export const Stacked: Story = {
	args: {
		defaultValue: ['resource-manager'],
	},
	render: (args) => (
		<DsAccordion {...args}>
			<DsAccordion.Item value="resource-manager">
				<DsAccordion.Trigger endAdornment="1.0.4">Resource manager</DsAccordion.Trigger>
				<DsAccordion.Content>
					Allocates compute, memory and storage to the services that run on the cluster.
				</DsAccordion.Content>
			</DsAccordion.Item>
			<DsAccordion.Item value="scheduler">
				<DsAccordion.Trigger endAdornment="2.3.0">Scheduler</DsAccordion.Trigger>
				<DsAccordion.Content>Decides when and where each job runs.</DsAccordion.Content>
			</DsAccordion.Item>
			<DsAccordion.Item value="telemetry-collector">
				<DsAccordion.Trigger endAdornment="0.9.1">Telemetry collector</DsAccordion.Trigger>
				<DsAccordion.Content>Gathers metrics and logs from every node.</DsAccordion.Content>
			</DsAccordion.Item>
		</DsAccordion>
	),
};

/**
 * Set `multiple` to `false` when the sections compete for the same space, so
 * that opening one closes the one that was open.
 */
export const SingleOpen: Story = {
	args: {
		multiple: false,
		defaultValue: ['resource-manager'],
	},
	render: (args) => (
		<DsAccordion {...args}>
			<DsAccordion.Item value="resource-manager">
				<DsAccordion.Trigger endAdornment="1.0.4">Resource manager</DsAccordion.Trigger>
				<DsAccordion.Content>
					Allocates compute, memory and storage to the services that run on the cluster.
				</DsAccordion.Content>
			</DsAccordion.Item>
			<DsAccordion.Item value="scheduler">
				<DsAccordion.Trigger endAdornment="2.3.0">Scheduler</DsAccordion.Trigger>
				<DsAccordion.Content>Decides when and where each job runs.</DsAccordion.Content>
			</DsAccordion.Item>
			<DsAccordion.Item value="telemetry-collector">
				<DsAccordion.Trigger endAdornment="0.9.1">Telemetry collector</DsAccordion.Trigger>
				<DsAccordion.Content>Gathers metrics and logs from every node.</DsAccordion.Content>
			</DsAccordion.Item>
		</DsAccordion>
	),
};

/**
 * Place an accordion in the content of an item to show a second level. The
 * nested accordion is indented under its parent.
 */
export const Nested: Story = {
	args: {
		defaultValue: ['packages'],
	},
	render: (args) => (
		<DsAccordion {...args}>
			<DsAccordion.Item value="packages">
				<DsAccordion.Trigger>Packages</DsAccordion.Trigger>
				<DsAccordion.Content>
					<DsAccordion defaultValue={['resource-manager']}>
						<DsAccordion.Item value="resource-manager">
							<DsAccordion.Trigger endAdornment="1.0.4">Resource manager</DsAccordion.Trigger>
							<DsAccordion.Content>
								Allocates compute, memory and storage to the services that run on the cluster.
							</DsAccordion.Content>
						</DsAccordion.Item>
						<DsAccordion.Item value="scheduler">
							<DsAccordion.Trigger endAdornment="2.3.0">Scheduler</DsAccordion.Trigger>
							<DsAccordion.Content>Decides when and where each job runs.</DsAccordion.Content>
						</DsAccordion.Item>
					</DsAccordion>
				</DsAccordion.Content>
			</DsAccordion.Item>
		</DsAccordion>
	),
};
