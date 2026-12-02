import type { Meta, StoryObj } from '@storybook/react-vite';
import { DsButtonV3 } from '../ds-button-v3';
import { DsDapHeaderLogo } from './index';
import styles from './ds-dap-header-logo.stories.module.scss';

const meta: Meta<typeof DsDapHeaderLogo> = {
	title: 'Components/DapHeaderLogo',
	component: DsDapHeaderLogo,
	parameters: { layout: 'centered' },
	argTypes: {
		className: { table: { disable: true } },
		style: { table: { disable: true } },
		ref: { table: { disable: true } },
	},
};

export default meta;
type Story = StoryObj<typeof DsDapHeaderLogo>;

export const Default: Story = {
	render: (args) => <DsDapHeaderLogo {...args} />,
	decorators: [
		(Story) => (
			<div className={styles.surface}>
				<Story />
			</div>
		),
	],
};

/**
 * Pass `aria-label` when the logo stands alone and carries meaning.
 */
export const Labelled: Story = {
	args: {
		'aria-label': 'DAP',
	},
	decorators: [
		(Story) => (
			<div className={styles.surface}>
				<Story />
			</div>
		),
	],
};

/**
 * The top bar's leftmost slot: the logo links home, and the apps button opens the app switcher.
 */
export const InTopBar: Story = {
	render: () => (
		<div className={styles.topBarLogo}>
			<a href="/" aria-label="DAP home" className={styles.homeLink}>
				<DsDapHeaderLogo />
			</a>
			<DsButtonV3 variant="tertiary" color="light" size="large" icon="apps" aria-label="Apps" />
		</div>
	),
};
