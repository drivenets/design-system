import type { Meta, StoryObj } from '@storybook/react-vite';
import { mapPanelIconSizes, mapPanelIconVariants } from './ds-map-panel-icon.types';
import { DsMapPanelIcon } from './index';
import { mapPinColors } from '../ds-map-pin';
import { DsTag } from '../ds-tag';
import { technologyStages } from '../ds-technology';
import { DsTypography } from '../ds-typography';
import styles from './ds-map-panel-icon.stories.module.scss';

const meta: Meta<typeof DsMapPanelIcon> = {
	title: 'Components/MapPanelIcon',
	component: DsMapPanelIcon,
	parameters: { layout: 'centered' },
	argTypes: {
		variant: { control: 'select', options: mapPanelIconVariants },
		size: { control: 'select', options: mapPanelIconSizes },
		color: { control: 'select', options: mapPinColors },
		stage: { control: 'select', options: technologyStages },
		'aria-label': { control: 'text' },
		className: { table: { disable: true } },
		style: { table: { disable: true } },
		ref: { table: { disable: true } },
	},
};

export default meta;
type Story = StoryObj<typeof DsMapPanelIcon>;

/** A site pin. Use it for values of a sites layer. */
export const Default: Story = {
	args: {
		variant: 'site',
	},
};

/** Give the site pin the color that kind of site has on the map, so the tag and the map pin match. */
export const SiteColor: Story = {
	args: {
		variant: 'site',
		color: 'orange',
	},
};

/** A cable line, for values of a cables layer. */
export const Cable: Story = {
	args: {
		variant: 'cable',
	},
};

/** A line whose pattern is the lifecycle stage: solid for deployed, dotted for planned, dashed for designed. */
export const Stage: Story = {
	args: {
		variant: 'stage',
		stage: 'planned',
	},
};

/** A technology curve, for values of a technology layer. */
export const Technology: Story = {
	args: {
		variant: 'tech',
	},
};

/** A device square, for values of a devices layer. */
export const Device: Story = {
	args: {
		variant: 'device',
	},
};

/** The larger size, for list rows and legends where the icon stands next to larger text. */
export const Medium: Story = {
	args: {
		variant: 'site',
		size: 'medium',
	},
};

/** Without text next to it the icon needs an `aria-label`; it is then exposed as an image. */
export const Labelled: Story = {
	args: {
		variant: 'stage',
		stage: 'designed',
		'aria-label': 'Designed',
	},
};

/** The usual place for the icon: the icon slot of a tag. The tag's label names it, so it stays decorative. */
export const InTag: Story = {
	render: (args) => <DsTag label="Tier-1" slots={{ icon: <DsMapPanelIcon {...args} /> }} />,
	args: {
		variant: 'site',
		color: 'blue',
	},
};

export const AllVariants: Story = {
	tags: ['!manifest'],
	parameters: { docs: { canvas: { sourceState: 'none' } } },
	render: () => (
		<div className={styles.matrix}>
			{mapPanelIconSizes.map((size) => (
				<div key={size} className={styles.matrixRow}>
					<DsTypography variant="body-sm-reg">{size}</DsTypography>
					{mapPinColors.map((color) => (
						<DsMapPanelIcon key={color} variant="site" color={color} size={size} />
					))}
					<DsMapPanelIcon variant="cable" size={size} />
					{technologyStages.map((stage) => (
						<DsMapPanelIcon key={stage} variant="stage" stage={stage} size={size} />
					))}
					<DsMapPanelIcon variant="tech" size={size} />
					<DsMapPanelIcon variant="device" size={size} />
				</div>
			))}
		</div>
	),
};
