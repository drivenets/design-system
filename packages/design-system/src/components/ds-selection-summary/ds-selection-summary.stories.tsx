import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { DsSelectionSummary } from './index';
import { DsButtonV3 } from '../ds-button-v3';
import { DsCheckbox } from '../ds-checkbox';
import { DsTag } from '../ds-tag';
import { DsTechnology, type TechnologyType } from '../ds-technology';
import { DsTooltip } from '../ds-tooltip';
import styles from './ds-selection-summary.stories.module.scss';

const meta: Meta<typeof DsSelectionSummary> = {
	title: 'Components/SelectionSummary',
	component: DsSelectionSummary,
	parameters: { layout: 'centered' },
	decorators: [
		(Story, { parameters }) => (
			<div className={parameters.panel ? styles.panel : styles.row}>
				<Story />
			</div>
		),
	],
	argTypes: {
		label: { control: 'text' },
		count: { control: 'number' },
		disabled: { control: 'boolean' },
		children: { control: false },
		locale: { control: false },
		className: { table: { disable: true } },
		style: { table: { disable: true } },
		ref: { table: { disable: true } },
		onOpen: { table: { disable: true } },
	},
};

export default meta;
type Story = StoryObj<typeof DsSelectionSummary>;

/**
 * Keep the selected values in state, render one `DsTag` per value and pass their number as `count`.
 * The header opens the full list of values; a tag with `onDelete` removes its value.
 */
export const Default: Story = {
	parameters: { docs: { source: { type: 'code' } } },
	render: function Render() {
		const [selected, setSelected] = useState(['IOF', 'TIE']);

		return (
			<DsSelectionSummary
				label="Cables"
				count={selected.length}
				onOpen={() => {
					console.log('Open the list of cables');
				}}
			>
				{selected.map((value) => (
					<DsTag
						key={value}
						label={value}
						locale={{ deleteAriaLabel: `Remove ${value}` }}
						onDelete={() => {
							setSelected((current) => current.filter((item) => item !== value));
						}}
					/>
				))}
			</DsSelectionSummary>
		);
	},
};

/** With nothing selected only the header is shown, so a stack of rows stays compact. */
export const Empty: Story = {
	args: {
		label: 'Markets',
		count: 0,
		onOpen: fn(),
	},
};

/** Lead a tag with an icon through its `slots.icon`, e.g. a `DsTechnology` sample that matches how the value is drawn. */
export const WithIcons: Story = {
	parameters: { docs: { source: { type: 'code' } } },
	render: function Render() {
		const [selected, setSelected] = useState<TechnologyType[]>(['och', 'odu', 'oms']);

		return (
			<DsSelectionSummary
				label="Technology"
				count={selected.length}
				onOpen={() => {
					console.log('Open the list of technologies');
				}}
			>
				{selected.map((type) => (
					<DsTag
						key={type}
						label={type.toUpperCase()}
						slots={{ icon: <DsTechnology type={type} className={styles.tagIcon} /> }}
						locale={{ deleteAriaLabel: `Remove ${type.toUpperCase()}` }}
						onDelete={() => {
							setSelected((current) => current.filter((item) => item !== type));
						}}
					/>
				))}
			</DsSelectionSummary>
		);
	},
};

/**
 * Tags wrap onto more lines and the row grows. A tag wider than the row is cut with an ellipsis;
 * wrap it in a `DsTooltip` so the full value can still be read.
 */
export const ManyTags: Story = {
	parameters: { docs: { source: { type: 'code' } } },
	render: function Render() {
		const [selected, setSelected] = useState([
			'OCH',
			'ODU',
			'OMS',
			'OTS',
			'FBB GPON',
			'Carrier Ethernet customer network to network interface',
		]);

		return (
			<DsSelectionSummary
				label="Technology"
				count={selected.length}
				onOpen={() => {
					console.log('Open the list of technologies');
				}}
			>
				{selected.map((value) => (
					<DsTooltip key={value} content={value}>
						<DsTag
							label={value}
							locale={{ deleteAriaLabel: `Remove ${value}` }}
							onDelete={() => {
								setSelected((current) => current.filter((item) => item !== value));
							}}
						/>
					</DsTooltip>
				))}
			</DsSelectionSummary>
		);
	},
};

/** Leave `count` out when the number adds nothing, e.g. when one value at most can be selected. */
export const WithoutCount: Story = {
	args: {
		label: 'Planning status',
		children: <DsTag label="Planned" />,
		onOpen: fn(),
	},
};

/** Tags without `onDelete` are read-only; the selection then changes only in the full list of values. */
export const ReadOnlyTags: Story = {
	args: {
		label: 'Markets',
		count: 1,
		children: <DsTag label="Kansas" />,
		onOpen: fn(),
	},
};

/** A selection that cannot be changed right now: the header cannot be activated and the count is hidden. */
export const Disabled: Story = {
	args: {
		label: 'Sites',
		count: 0,
		disabled: true,
		onOpen: fn(),
	},
};

/** A disabled row keeps showing what is selected. Disable the tags as well. */
export const DisabledWithTags: Story = {
	args: {
		label: 'Sites',
		count: 1,
		disabled: true,
		children: <DsTag label="Tier-1" disabled />,
		onOpen: fn(),
	},
};

/** Pass `locale` functions to translate or reword what assistive technology announces for the header. */
export const Localized: Story = {
	args: {
		label: 'Sites',
		count: 1,
		children: <DsTag label="Tier-1" />,
		locale: {
			openLabel: (label) => `Show ${label} values`,
			selectedCount: (count) => `${String(count)} chosen`,
		},
		onOpen: fn(),
	},
};

/**
 * A map layers panel with the list of values behind each row. The header opens the layer's values,
 * where the selection is made; the row then shows what is selected. Render one row per group from
 * a config and keep the selection of all groups in one state.
 */
export const LayersPanel: Story = {
	parameters: { panel: true, docs: { source: { type: 'code' } } },
	render: function Render() {
		const layers = [
			{ id: 'planning-status', label: 'Planning status', values: ['Planned', 'Deployed'] },
			{ id: 'markets', label: 'Markets', values: ['Kansas', 'Texas', 'Ohio'] },
			{ id: 'sites', label: 'Sites', values: ['Tier-1', 'Tier-2', 'FST', 'SFU'] },
			{ id: 'cables', label: 'Cables', values: ['IOF', 'TIE', 'Drop'] },
			{ id: 'technology', label: 'Technology', values: ['OCH', 'ODU'] },
		];

		const [selected, setSelected] = useState<Record<string, string[]>>({
			'planning-status': ['Planned'],
			markets: ['Kansas'],
			sites: ['Tier-1', 'Tier-2', 'FST', 'SFU'],
			cables: ['IOF', 'TIE'],
		});
		const [openLayerId, setOpenLayerId] = useState<string>();

		const selectedValues = (layerId: string) => selected[layerId] ?? [];

		const toggle = (layerId: string, value: string, checked: boolean) => {
			setSelected((current) => {
				const others = (current[layerId] ?? []).filter((item) => item !== value);

				return { ...current, [layerId]: checked ? [...others, value] : others };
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
							key={value}
							label={value}
							checked={selectedValues(openLayer.id).includes(value)}
							onCheckedChange={(checked) => {
								toggle(openLayer.id, value, checked === true);
							}}
						/>
					))}
				</>
			);
		}

		return (
			<>
				{layers.map((layer) => (
					<DsSelectionSummary
						key={layer.id}
						label={layer.label}
						count={selectedValues(layer.id).length}
						onOpen={() => {
							setOpenLayerId(layer.id);
						}}
					>
						{layer.values
							.filter((value) => selectedValues(layer.id).includes(value))
							.map((value) => (
								<DsTag
									key={value}
									label={value}
									locale={{ deleteAriaLabel: `Remove ${value}` }}
									onDelete={() => {
										toggle(layer.id, value, false);
									}}
								/>
							))}
					</DsSelectionSummary>
				))}
			</>
		);
	},
};
