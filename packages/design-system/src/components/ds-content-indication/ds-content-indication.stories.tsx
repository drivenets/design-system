import type { Meta, StoryObj } from '@storybook/react-vite';
import { DsTypography } from '../ds-typography';
import { contentIndicationStatuses } from './ds-content-indication.types';
import { DsContentIndication } from './index';
import styles from './ds-content-indication.stories.module.scss';

const meta: Meta<typeof DsContentIndication> = {
	title: 'Components/ContentIndication',
	component: DsContentIndication,
	parameters: {
		layout: 'centered',
	},
	argTypes: {
		status: {
			control: 'select',
			options: contentIndicationStatuses,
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
type Story = StoryObj<typeof DsContentIndication>;

/**
 * The neutral dot marks a content area that has no content yet. Showing it is
 * optional: either every sibling item shows a dot from the start, or none does
 * until it has content.
 */
export const Default: Story = {
	args: {
		status: 'empty',
	},
};

/** The content area has content and the content is valid. */
export const Success: Story = {
	args: {
		status: 'success',
	},
};

/** The content area has content that is invalid or incomplete and needs attention. */
export const Error: Story = {
	args: {
		status: 'error',
	},
};

/** The content area is highlighted. */
export const Active: Story = {
	args: {
		status: 'active',
	},
};

/**
 * The dot is hidden from assistive technology, so put the status in text next
 * to it. Here each item has visually hidden text after its label: ", filled",
 * ", error" and ", empty".
 */
export const WithStatusText: Story = {
	tags: ['!manifest'],
	parameters: {
		docs: { canvas: { sourceState: 'none' } },
	},
	render: () => (
		<ul className={styles.list}>
			<li className={styles.item}>
				<DsTypography variant="body-sm-reg">General</DsTypography>
				<DsContentIndication status="success" />
				<span className={styles.statusText}>, filled</span>
			</li>
			<li className={styles.item}>
				<DsTypography variant="body-sm-reg">Details</DsTypography>
				<DsContentIndication status="error" />
				<span className={styles.statusText}>, error</span>
			</li>
			<li className={styles.item}>
				<DsTypography variant="body-sm-reg">Notes</DsTypography>
				<DsContentIndication status="empty" />
				<span className={styles.statusText}>, empty</span>
			</li>
		</ul>
	),
};

/** Every status side by side for comparison. */
export const AllStatuses: Story = {
	tags: ['!manifest'],
	parameters: {
		docs: { canvas: { sourceState: 'none' } },
	},
	render: () => (
		<div className={styles.matrix}>
			{contentIndicationStatuses.map((status) => (
				<div key={status} className={styles.matrixItem}>
					<DsContentIndication status={status} />
					<DsTypography variant="body-sm-reg" color="secondary">
						{status}
					</DsTypography>
				</div>
			))}
		</div>
	),
};
