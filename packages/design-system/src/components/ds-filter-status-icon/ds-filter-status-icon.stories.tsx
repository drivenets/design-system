import type { Meta, StoryObj } from '@storybook/react-vite';
import classNames from 'classnames';
import { DsFilterStatusIcon } from './ds-filter-status-icon';
import { filterStatuses, filterStatusIconStates } from './ds-filter-status-icon.types';
import styles from './ds-filter-status-icon.stories.module.scss';
import { DsTypography } from '../ds-typography';

const meta: Meta<typeof DsFilterStatusIcon> = {
	title: 'Components/FilterStatusIcon',
	component: DsFilterStatusIcon,
	tags: ['visual'],
	parameters: {
		layout: 'centered',
		a11y: { test: 'error' },
	},
	argTypes: {
		status: {
			control: 'select',
			options: filterStatuses,
			description: 'The filter status type',
		},
		state: {
			control: 'select',
			options: filterStatusIconStates,
		},
		active: { table: { disable: true } },
		className: { table: { disable: true } },
		style: { table: { disable: true } },
	},
};

export default meta;
type Story = StoryObj<typeof DsFilterStatusIcon>;

/** Active running status icon — the default state for a toggled-on filter button. */
export const Default: Story = {
	parameters: { chromatic: { disableSnapshot: true } },
	args: {
		status: 'running',
		state: 'active',
	},
};

/** Muted icon for a status that belongs to a filter that is not applied right now. */
export const Inactive: Story = {
	parameters: { chromatic: { disableSnapshot: true } },
	args: {
		status: 'success',
		state: 'inactive',
	},
};

/** Outlined glyph in the status color, for places where a solid icon is too heavy. */
export const Outline: Story = {
	parameters: { chromatic: { disableSnapshot: true } },
	args: {
		status: 'paused',
		state: 'outline',
	},
};

/** White icon for dark surfaces, such as a selected or highlighted row. */
export const Inverse: Story = {
	parameters: { chromatic: { disableSnapshot: true } },
	args: {
		status: 'info',
		state: 'inverse',
	},
	decorators: [
		(Story) => (
			<div className={styles.darkSurface}>
				<Story />
			</div>
		),
	],
};

/** Every status in every state, side by side for comparison. */
export const All: Story = {
	tags: ['!manifest'],
	parameters: {
		docs: { canvas: { sourceState: 'none' } },
	},
	render: () => (
		<div className={styles.matrix}>
			<div className={styles.row}>
				<span />
				{filterStatuses.map((status) => (
					<DsTypography key={status} variant="body-sm-reg" color="secondary">
						{status}
					</DsTypography>
				))}
			</div>
			{filterStatusIconStates.map((state) => (
				<div key={state} className={classNames(styles.row, { [styles.inverseRow]: state === 'inverse' })}>
					<DsTypography variant="body-sm-md" color={state === 'inverse' ? 'on-action' : 'secondary'}>
						{state}
					</DsTypography>
					{filterStatuses.map((status) => (
						<DsFilterStatusIcon
							key={status}
							className={styles.matrixIcon}
							status={status}
							state={state}
							size="extra-large"
						/>
					))}
				</div>
			))}
		</div>
	),
};
