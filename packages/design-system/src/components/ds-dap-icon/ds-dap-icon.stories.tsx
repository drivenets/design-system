import type { Meta, StoryObj } from '@storybook/react-vite';
import classNames from 'classnames';
import { DsDapIcon } from './index';
import { dsDapIconColors, dsDapIconSizes } from './ds-dap-icon.types';
import styles from './ds-dap-icon.stories.module.scss';

const meta: Meta<typeof DsDapIcon> = {
	title: 'Components/DapIcon',
	component: DsDapIcon,
	parameters: { layout: 'centered' },
	argTypes: {
		size: { control: 'radio', options: dsDapIconSizes },
		color: { control: 'radio', options: dsDapIconColors },
		className: { table: { disable: true } },
		style: { table: { disable: true } },
		ref: { table: { disable: true } },
	},
};

export default meta;
type Story = StoryObj<typeof DsDapIcon>;

export const Default: Story = {
	args: {
		size: 'medium',
		color: 'dark-blue',
	},
};

/**
 * The 16 px mark, for favicons and dense UI such as tabs or compact headers.
 */
export const Small: Story = {
	args: {
		size: 'small',
	},
};

/**
 * Use `white` when the mark sits on a dark or colored surface.
 */
export const White: Story = {
	args: {
		color: 'white',
	},
	decorators: [
		(Story) => (
			<div className={styles.darkSurface}>
				<Story />
			</div>
		),
	],
};

/**
 * Pass `aria-label` with the brand name when the mark carries meaning, e.g. as the only content of a home link.
 */
export const Labelled: Story = {
	args: {
		'aria-label': 'DAP',
	},
};

/**
 * Every size and color. Visual catalog only.
 */
export const Showcase: Story = {
	tags: ['!manifest'],
	parameters: {
		docs: { canvas: { sourceState: 'none' } },
	},
	render: () => (
		<div className={styles.showcase}>
			{dsDapIconColors.map((color) => (
				<div
					key={color}
					className={classNames(styles.showcaseCell, { [styles.darkSurface]: color === 'white' })}
				>
					{dsDapIconSizes.map((size) => (
						<DsDapIcon key={size} size={size} color={color} />
					))}
				</div>
			))}
		</div>
	),
};
