import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import MockDate from 'mockdate';
import DsDateInput from './ds-date-input';
import type { DsDateInputProps } from './ds-date-input.types';
import styles from './ds-date-input.stories.module.scss';

// Mock system time to January 15, 2026 for consistent test dates
const MOCK_DATE = new Date('2026-01-15T12:00:00');

/**
 * @deprecated This component is deprecated. Use `DsDatePicker` or `DsDateRangePicker` instead.
 * @see {@link ../ds-date-picker/ds-date-picker.stories} for single date selection examples.
 * @see {@link ../ds-date-range-picker/ds-date-range-picker.stories} for date range selection examples.
 */
const meta: Meta<typeof DsDateInput> = {
	title: 'Components/DateInput (Deprecated)',
	component: DsDateInput,
	parameters: {
		layout: 'centered',
		docs: {
			description: {
				component:
					'**Deprecated**: This component is deprecated. Please use `DsDatePicker` for single date selection or `DsDateRangePicker` for date range selection instead.',
			},
		},
	},
	tags: ['deprecated'],
	beforeEach: () => {
		// We use mockdate here and not vi.useFakeTimers() because the latter is not compatible with Storybook.
		// See https://github.com/storybookjs/storybook/issues/31400#issuecomment-2943382690 for more details.
		MockDate.set(MOCK_DATE);

		return () => {
			MockDate.reset();
		};
	},
};

export default meta;

type Story = StoryObj<DsDateInputProps>;

/**
 * Basic single date input with default configuration
 */
export const Default: Story = {
	render: function Render() {
		const [value, setValue] = useState<string>();

		return <DsDateInput className={styles.containerSingle} value={value} onValueChange={setValue} />;
	},
};

/**
 * Date range input - unified input field for start and end dates
 */
export const RangeMode: Story = {
	render: function Render() {
		const [value, setValue] = useState<[string, string]>();

		return <DsDateInput className={styles.containerRange} value={value} onValueChange={setValue} range />;
	},
};

/**
 * Single date input with pre-filled value
 */
export const WithDefaultValue: Story = {
	args: {
		className: styles.containerSingle,
		defaultValue: '2024-12-25',
	},
};

/**
 * Range input with pre-filled values
 */
export const RangeWithDefaultValue: Story = {
	args: {
		className: styles.containerRange,
		defaultValue: ['2024-12-01', '2024-12-31'],
		range: true,
	},
};

/**
 * Date input with min and max constraints
 */
export const WithMinMax: Story = {
	render: function Render() {
		const [value, setValue] = useState<string>();
		const today = new Date();
		const minDate = new Date(today.getFullYear(), today.getMonth(), 1).toISOString().split('T')[0];
		const maxDate = new Date(today.getFullYear(), today.getMonth() + 3, 0).toISOString().split('T')[0];

		return (
			<div className={styles.containerSingle}>
				<DsDateInput
					value={value}
					onValueChange={setValue}
					placeholder="MM/DD/YYYY"
					min={minDate}
					max={maxDate}
				/>
				<p className={styles.helperText}>Allowed: Current month to next 3 months only</p>
			</div>
		);
	},
};

/**
 * Disabled date input
 */
export const Disabled: Story = {
	args: {
		className: styles.containerSingle,
		value: '2024-12-25',
		disabled: true,
	},
};

/**
 * Read-only date input
 */
export const ReadOnly: Story = {
	args: {
		className: styles.containerSingle,
		value: '2024-12-25',
		readOnly: true,
	},
};

/**
 * Date input with hidden clear button
 */
export const HideClearButton: Story = {
	render: function Render() {
		const [value, setValue] = useState<string>();

		return (
			<DsDateInput
				className={styles.containerSingle}
				value={value}
				onValueChange={setValue}
				hideClearButton
			/>
		);
	},
};

/**
 * Controlled open state
 */
export const ControlledOpen: Story = {
	render: function Render() {
		const [value, setValue] = useState<string>();
		const [open, setOpen] = useState(false);

		return (
			<div className={styles.containerSingle}>
				<div className={styles.buttonContainer}>
					<button onClick={() => setOpen(!open)}>{open ? 'Close' : 'Open'} Calendar</button>
				</div>
				<DsDateInput value={value} onValueChange={setValue} open={open} onOpenChange={setOpen} />
			</div>
		);
	},
};

/**
 * Uncontrolled with defaultValue
 */
export const Uncontrolled: Story = {
	render: function Render() {
		return (
			<div className={styles.containerSingle}>
				<DsDateInput defaultValue="2024-12-25" />
			</div>
		);
	},
};

/**
 * Manual typing demonstration
 */
export const ManualTyping: Story = {
	render: function Render() {
		const [value, setValue] = useState<[string, string]>();

		return (
			<div className={styles.containerRange}>
				<DsDateInput value={value} onValueChange={setValue} range />
				<div className={styles.infoContainer}>
					<p>Try typing: &#34;12/01/2024 - 12/31/2024&#34;</p>
					<p>Validation happens on blur</p>
					<p>Invalid format resets to empty</p>
					<p>Current value: {JSON.stringify(value)}</p>
				</div>
			</div>
		);
	},
};
