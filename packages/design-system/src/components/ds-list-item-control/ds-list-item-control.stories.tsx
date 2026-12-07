import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { DsIcon } from '../ds-icon';
import { DsListItemControl, DsListItemControlGroup } from './index';
import styles from './ds-list-item-control.stories.module.scss';

const meta: Meta<typeof DsListItemControl> = {
	title: 'Components/ListItemControl',
	component: DsListItemControl,
	subcomponents: { DsListItemControlGroup },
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
		value: {
			control: 'text',
			description: 'Identifies the row in the `value` of `DsListItemControlGroup`',
		},
		label: {
			control: 'text',
			description: 'Row title, truncated to one line',
		},
		description: {
			control: 'text',
			description: 'Supporting text under the label, truncated to one line',
		},
		icon: {
			control: false,
			description: 'Content shown before the text, such as a `DsIcon`',
		},
		disabled: {
			control: 'boolean',
			description: 'Makes the row unavailable: not focusable, not clickable and not draggable',
		},
		dragged: {
			control: 'boolean',
			description: 'Shows the row as lifted while it is being moved',
		},
		onClick: {
			description: 'Makes the row a button. Fires on click, Enter and Space',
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
type Story = StoryObj<typeof DsListItemControl>;

export const Default: Story = {
	args: {
		label: 'Section name',
		description: 'A short line about this section',
		icon: <DsIcon icon="check_circle" size="small" />,
	},
};

/**
 * Pass `onClick` when choosing the row does something, such as opening its
 * details. The row becomes a button and reacts to hover, focus and press.
 */
export const Clickable: Story = {
	args: {
		label: 'Trigger',
		description: 'Starts on an incoming HTTP request',
		icon: <DsIcon icon="bolt" size="small" />,
		onClick: () => undefined,
	},
};

/**
 * Long text stays on one line and ends with an ellipsis, so every row keeps the same height.
 */
export const LongText: Story = {
	args: {
		label: 'A section name that is too long to fit on one line',
		description: 'Supporting text that is also too long to fit in the width of the row',
		icon: <DsIcon icon="check_circle" size="small" />,
	},
};

/**
 * Use a disabled row for an item that exists but is not available right now.
 */
export const Disabled: Story = {
	args: {
		label: 'Section name',
		description: 'A short line about this section',
		icon: <DsIcon icon="check_circle" size="small" />,
		disabled: true,
	},
};

/**
 * The look of a row while it is being moved. `DsListItemControlGroup` applies
 * it to its own drag preview; set `dragged` only when you build the preview yourself.
 */
export const Dragged: Story = {
	args: {
		label: 'Section name',
		description: 'A short line about this section',
		icon: <DsIcon icon="check_circle" size="small" />,
		dragged: true,
	},
};

/**
 * Wrap the rows in `DsListItemControlGroup` to let users reorder them. Drag a
 * row by the handle that shows on hover, or focus it and press Alt+ArrowUp or
 * Alt+ArrowDown. A disabled row stays in place but other rows can move around it.
 */
export const Reorderable: Story = {
	parameters: {
		docs: {
			source: { type: 'code' },
		},
	},
	render: function Render() {
		const [items, setItems] = useState([
			{
				id: 'trigger',
				label: 'Trigger',
				description: 'Starts on an incoming HTTP request',
				icon: 'bolt' as const,
			},
			{
				id: 'branch',
				label: 'Branch',
				description: 'Starts multiple branches that run concurrently',
				icon: 'call_split' as const,
			},
			{
				id: 'wait',
				label: 'Wait & listen',
				description: 'Pauses until a request arrives',
				icon: 'schedule' as const,
			},
			{
				id: 'combine',
				label: 'Combine',
				description: 'Waits for all branches to finish',
				icon: 'merge' as const,
			},
			{ id: 'finish', label: 'Finish', description: 'Ends the workflow', icon: 'flag' as const },
		]);

		return (
			<DsListItemControlGroup
				aria-label="Building blocks"
				value={items.map((item) => item.id)}
				onValueChange={(order) =>
					setItems((current) => order.flatMap((id) => current.find((item) => item.id === id) ?? []))
				}
			>
				{items.map((item) => (
					<DsListItemControl
						key={item.id}
						value={item.id}
						label={item.label}
						description={item.description}
						icon={<DsIcon icon={item.icon} size="small" />}
						disabled={item.id === 'finish'}
					/>
				))}
			</DsListItemControlGroup>
		);
	},
};

/**
 * Reword the message a screen reader hears after a row moves with `locale.moved`.
 */
export const Localized: Story = {
	parameters: {
		docs: {
			source: { type: 'code' },
		},
	},
	render: function Render() {
		const [items, setItems] = useState([
			{ id: 'trigger', label: 'Trigger', description: 'Starts on an incoming HTTP request' },
			{ id: 'wait', label: 'Wait & listen', description: 'Pauses until a request arrives' },
			{ id: 'finish', label: 'Finish', description: 'Ends the workflow' },
		]);

		return (
			<DsListItemControlGroup
				aria-label="Building blocks"
				value={items.map((item) => item.id)}
				locale={{
					moved: (label, position, total) => `${label} is now step ${String(position)} of ${String(total)}`,
				}}
				onValueChange={(order) =>
					setItems((current) => order.flatMap((id) => current.find((item) => item.id === id) ?? []))
				}
			>
				{items.map((item) => (
					<DsListItemControl
						key={item.id}
						value={item.id}
						label={item.label}
						description={item.description}
						icon={<DsIcon icon="check_circle" size="small" />}
					/>
				))}
			</DsListItemControlGroup>
		);
	},
};
