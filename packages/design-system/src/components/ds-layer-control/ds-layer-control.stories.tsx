import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { DsLayerControl, type LayerControlItem } from './index';
import { DsButtonV3 } from '../ds-button-v3';
import { DsCheckbox } from '../ds-checkbox';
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

/**
 * A layers panel with the list of values behind each row. The header opens the layer's values, where the
 * selection is made; the row then shows what is selected. Render one row per layer from a layers config
 * and keep the selection of all layers in one state.
 */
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
		const layers: { id: string; label: string; values: LayerControlItem[] }[] = [
			{
				id: 'planning-status',
				label: 'Planning status',
				values: [
					{ id: 'planned', label: 'Planned', icon: <DsMapPanelIcon variant="stage" stage="planned" /> },
					{ id: 'deployed', label: 'Deployed', icon: <DsMapPanelIcon variant="stage" stage="deployed" /> },
				],
			},
			{
				id: 'markets',
				label: 'Markets',
				values: [
					{ id: 'kansas', label: 'Kansas' },
					{ id: 'texas', label: 'Texas' },
					{ id: 'ohio', label: 'Ohio' },
				],
			},
			{
				id: 'sites',
				label: 'Sites',
				values: [
					{ id: 'tier-1', label: 'Tier-1', icon: <DsMapPanelIcon variant="site" color="blue" /> },
					{ id: 'tier-2', label: 'Tier-2', icon: <DsMapPanelIcon variant="site" color="orange" /> },
					{ id: 'fst', label: 'FST', icon: <DsMapPanelIcon variant="site" color="teal" /> },
					{ id: 'sfu', label: 'SFU', icon: <DsMapPanelIcon variant="site" color="pink" /> },
				],
			},
			{
				id: 'cables',
				label: 'Cables',
				values: [
					{ id: 'iof', label: 'IOF' },
					{ id: 'tie', label: 'TIE' },
					{ id: 'drop', label: 'Drop' },
				],
			},
			{
				id: 'technology',
				label: 'Technology',
				values: [
					{ id: 'och', label: 'OCH' },
					{ id: 'odu', label: 'ODU' },
				],
			},
		];

		const [selected, setSelected] = useState<Record<string, string[]>>({
			'planning-status': ['planned'],
			markets: ['kansas'],
			sites: ['tier-1', 'tier-2', 'fst', 'sfu'],
			cables: ['iof', 'tie'],
		});
		const [openLayerId, setOpenLayerId] = useState<string>();

		const selectedIds = (layerId: string) => selected[layerId] ?? [];

		const toggle = (layerId: string, valueId: string, checked: boolean) => {
			setSelected((current) => {
				const others = (current[layerId] ?? []).filter((id) => id !== valueId);

				return { ...current, [layerId]: checked ? [...others, valueId] : others };
			});
		};

		const openLayer = layers.find((layer) => layer.id === openLayerId);

		if (openLayer) {
			return (
				<>
					<DsButtonV3
						className={styles.back}
						variant="tertiary"
						size="small"
						onClick={() => {
							setOpenLayerId(undefined);
						}}
					>
						Back to layers
					</DsButtonV3>
					{openLayer.values.map((value) => (
						<DsCheckbox
							key={value.id}
							label={value.label}
							checked={selectedIds(openLayer.id).includes(value.id)}
							onCheckedChange={(checked) => {
								toggle(openLayer.id, value.id, checked === true);
							}}
						/>
					))}
				</>
			);
		}

		return (
			<>
				{layers.map((layer) => (
					<DsLayerControl
						key={layer.id}
						label={layer.label}
						items={layer.values.filter((value) => selectedIds(layer.id).includes(value.id))}
						onOpen={() => {
							setOpenLayerId(layer.id);
						}}
						onItemRemove={(removed) => {
							toggle(layer.id, removed.id, false);
						}}
					/>
				))}
			</>
		);
	},
};
