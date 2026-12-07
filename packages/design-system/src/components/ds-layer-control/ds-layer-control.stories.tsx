import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { DsLayerControl, type LayerControlItem } from './index';
import { DsMapPanelIcon } from '../ds-map-panel-icon';
import styles from './ds-layer-control.stories.module.scss';

const meta: Meta<typeof DsLayerControl> = {
	title: 'Components/LayerControl',
	component: DsLayerControl,
	parameters: { layout: 'centered' },
	decorators: [
		(Story, { args }) => {
			const { items: initialItems, onItemRemove } = args;
			const initialIds = initialItems?.map((item) => item.id).join() ?? '';
			const [removal, setRemoval] = useState({ from: initialIds, ids: [] as string[] });
			const removedIds = removal.from === initialIds ? removal.ids : [];
			const items = initialItems?.filter((item) => !removedIds.includes(item.id));

			const removeItem = (removed: LayerControlItem) => {
				onItemRemove?.(removed);
				setRemoval({ from: initialIds, ids: [...removedIds, removed.id] });
			};

			return (
				<div className={styles.row}>
					{Story({ args: { ...args, items, onItemRemove: onItemRemove && removeItem } })}
				</div>
			);
		},
	],
	argTypes: {
		label: { control: 'text' },
		showCount: { control: 'boolean' },
		disabled: { control: 'boolean' },
		items: { control: 'object' },
		locale: { control: false },
		className: { table: { disable: true } },
		style: { table: { disable: true } },
		ref: { table: { disable: true } },
		onOpen: { table: { disable: true } },
		onItemRemove: { table: { disable: true } },
	},
};

export default meta;
type Story = StoryObj<typeof DsLayerControl>;

/** A layer with selected values. The header opens the layer's list of values; each tag removes one value. */
export const Default: Story = {
	args: {
		label: 'Cables',
		items: [
			{ id: 'iof', label: 'IOF' },
			{ id: 'tie', label: 'TIE' },
		],
		onOpen: fn(),
		onItemRemove: fn(),
	},
};

/** A layer with nothing selected shows only the header, so a stack of layers stays compact. */
export const Empty: Story = {
	args: {
		label: 'Markets',
		items: [],
		onOpen: fn(),
	},
};

/** Lead each tag with a `DsMapPanelIcon` that shows how the value is drawn on the map. */
export const WithIcons: Story = {
	args: {
		label: 'Sites',
		items: [
			{ id: 'tier-1', label: 'Tier-1', icon: <DsMapPanelIcon variant="site" color="blue" /> },
			{ id: 'tier-2', label: 'Tier-2', icon: <DsMapPanelIcon variant="site" color="orange" /> },
			{ id: 'fst', label: 'FST', icon: <DsMapPanelIcon variant="site" color="teal" /> },
		],
		onOpen: fn(),
		onItemRemove: fn(),
	},
};

/** Tags wrap onto more lines and the row grows; a tag wider than the row is cut with an ellipsis. */
export const ManyItems: Story = {
	args: {
		label: 'Technology',
		items: [
			{ id: 'och', label: 'OCH' },
			{ id: 'odu', label: 'ODU' },
			{ id: 'oms', label: 'OMS' },
			{ id: 'ots', label: 'OTS' },
			{ id: 'fbb-gpon', label: 'FBB GPON' },
			{ id: 'carrier-ethernet-customer', label: 'Carrier Ethernet customer network to network interface' },
		],
		onOpen: fn(),
		onItemRemove: fn(),
	},
};

/** Hide the count when the number of selected values adds nothing, e.g. for a layer with one value at most. */
export const WithoutCount: Story = {
	args: {
		label: 'Planning status',
		showCount: false,
		items: [{ id: 'planned', label: 'Planned', icon: <DsMapPanelIcon variant="stage" stage="planned" /> }],
		onOpen: fn(),
		onItemRemove: fn(),
	},
};

/** Without `onItemRemove` the tags are read-only; the selection changes only in the layer's list of values. */
export const ReadOnlyItems: Story = {
	args: {
		label: 'Markets',
		items: [{ id: 'kansas', label: 'Kansas' }],
		onOpen: fn(),
	},
};

/** A layer that cannot be changed right now: it cannot be opened and its values cannot be removed. */
export const Disabled: Story = {
	args: {
		label: 'Sites',
		disabled: true,
		items: [],
		onOpen: fn(),
	},
};

/** A disabled layer keeps showing what is selected. */
export const DisabledWithItems: Story = {
	args: {
		label: 'Sites',
		disabled: true,
		items: [{ id: 'tier-1', label: 'Tier-1', icon: <DsMapPanelIcon variant="site" color="blue" /> }],
		onOpen: fn(),
		onItemRemove: fn(),
	},
};

/** Pass `locale` functions to translate or reword what assistive technology announces. */
export const Localized: Story = {
	args: {
		label: 'Sites',
		items: [{ id: 'tier-1', label: 'Tier-1' }],
		locale: {
			openLabel: (label) => `Show ${label} values`,
			selectedCount: (count) => `${String(count)} chosen`,
			removeItemLabel: (itemLabel) => `Clear ${itemLabel}`,
		},
		onOpen: fn(),
		onItemRemove: fn(),
	},
};

/** Keep `items` in state and drop the removed item in `onItemRemove`. Removing the last one leaves only the header. */
export const Controlled: Story = {
	parameters: { docs: { source: { type: 'code' } } },
	render: function Render() {
		const [items, setItems] = useState<LayerControlItem[]>([
			{ id: 'tier-1', label: 'Tier-1', icon: <DsMapPanelIcon variant="site" color="blue" /> },
			{ id: 'tier-2', label: 'Tier-2', icon: <DsMapPanelIcon variant="site" color="orange" /> },
			{ id: 'fst', label: 'FST', icon: <DsMapPanelIcon variant="site" color="teal" /> },
		]);

		return (
			<DsLayerControl
				label="Sites"
				items={items}
				onOpen={() => {
					console.log('Open the list of sites');
				}}
				onItemRemove={(removed) => {
					setItems((current) => current.filter((item) => item.id !== removed.id));
				}}
			/>
		);
	},
};

/** Render one row per layer from a layers config and keep the selection of all layers in one state. */
export const LayersPanel: Story = {
	parameters: { docs: { source: { type: 'code' } } },
	decorators: [
		(Story) => (
			<div className={styles.panel}>
				<Story />
			</div>
		),
	],
	render: function Render() {
		const [layers, setLayers] = useState<{ id: string; label: string; items: LayerControlItem[] }[]>([
			{
				id: 'planning-status',
				label: 'Planning status',
				items: [
					{ id: 'planned', label: 'Planned', icon: <DsMapPanelIcon variant="stage" stage="planned" /> },
				],
			},
			{ id: 'markets', label: 'Markets', items: [{ id: 'kansas', label: 'Kansas' }] },
			{
				id: 'sites',
				label: 'Sites',
				items: [
					{ id: 'tier-1', label: 'Tier-1', icon: <DsMapPanelIcon variant="site" color="blue" /> },
					{ id: 'tier-2', label: 'Tier-2', icon: <DsMapPanelIcon variant="site" color="orange" /> },
					{ id: 'fst', label: 'FST', icon: <DsMapPanelIcon variant="site" color="teal" /> },
					{ id: 'sfu', label: 'SFU', icon: <DsMapPanelIcon variant="site" color="pink" /> },
				],
			},
			{
				id: 'cables',
				label: 'Cables',
				items: [
					{ id: 'iof', label: 'IOF' },
					{ id: 'tie', label: 'TIE' },
				],
			},
			{ id: 'technology', label: 'Technology', items: [] },
		]);

		return (
			<>
				{layers.map((layer) => (
					<DsLayerControl
						key={layer.id}
						label={layer.label}
						items={layer.items}
						onOpen={() => {
							console.log(`Open the list of ${layer.label}`);
						}}
						onItemRemove={(removed) => {
							setLayers((current) =>
								current.map((candidate) =>
									candidate.id === layer.id
										? { ...candidate, items: candidate.items.filter((item) => item.id !== removed.id) }
										: candidate,
								),
							);
						}}
					/>
				))}
			</>
		);
	},
};
