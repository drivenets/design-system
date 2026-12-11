import type { Meta, StoryObj } from '@storybook/react-vite';
import { useId, useState } from 'react';
import classNames from 'classnames';
import styles from './ds-code-chip.stories.module.scss';
import { DsButtonV3 } from '../ds-button-v3';
import { DsFormControl } from '../ds-form-control';
import { codeChipTypes } from './ds-code-chip.types';
import { DsCodeChip } from './index';

const meta: Meta<typeof DsCodeChip> = {
	title: 'Components/CodeChip',
	component: DsCodeChip,
	parameters: {
		layout: 'centered',
	},
	argTypes: {
		type: {
			control: 'inline-radio',
			options: codeChipTypes,
		},
		locale: {
			control: 'object',
		},
		onTypeChange: {
			control: false,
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
type Story = StoryObj<typeof DsCodeChip>;

/**
 * A variable is replaced with its value at runtime. Hover the chip to read that in the tooltip.
 */
export const Default: Story = {
	args: {
		value: '{{order.id}}',
		type: 'variable',
	},
};

/**
 * A literal is passed on exactly as written, so it gets its own color and tooltip.
 * The leading backslash is part of the stored value and is shown as is.
 */
export const Literal: Story = {
	args: {
		type: 'literal',
	},
	argTypes: {
		value: { control: false },
	},
	render: (args) => <DsCodeChip {...args} value="\{{vendor}}" />,
};

/**
 * With `onTypeChange` the chip shows a button on hover and keyboard focus that opens a
 * menu for switching the type. The chip changes nothing itself: here the handler adds or
 * removes the leading backslash of the stored value, and `type` follows from it.
 */
export const TypeToggle: Story = {
	parameters: {
		docs: {
			source: { type: 'code' },
		},
	},
	render: function Render() {
		const [value, setValue] = useState('{{order.id}}');
		const type = value.startsWith('\\') ? 'literal' : 'variable';

		return (
			<DsCodeChip
				value={value}
				type={type}
				onTypeChange={(nextType) => setValue(nextType === 'literal' ? `\\${value}` : value.slice(1))}
			/>
		);
	},
};

/**
 * Chips sit on the text baseline, so they can be mixed with plain text in one line.
 */
export const InText: Story = {
	args: {
		value: '{{order.id}}',
	},
	render: (args) => (
		<>
			<DsCodeChip {...args} />
			{' - '}
			<DsCodeChip value="\{{vendor}}" type="literal" />
		</>
	),
	decorators: [
		(Story) => (
			<div className={styles.field}>
				<Story />
			</div>
		),
	],
};

/**
 * To show a stored expression in a field, pass the chips to a read-only text input as
 * `slots.startAdornment`, and give the user a button that opens the editor for it.
 */
export const InTextInput: Story = {
	parameters: {
		docs: {
			source: { type: 'code' },
		},
	},
	render: function Render() {
		const expressionId = useId();

		return (
			<DsFormControl label="Correlation value">
				<DsFormControl.TextInput
					readOnly
					badge={{ label: 'LHS' }}
					slotProps={{ input: { 'aria-describedby': expressionId } }}
					slots={{
						startAdornment: (
							<span id={expressionId}>
								<DsCodeChip value="{{order.id}}" />
								{' - '}
								<DsCodeChip value="\{{vendor}}" type="literal" />
							</span>
						),
						endAdornment: (
							<DsButtonV3 variant="tertiary" size="small" icon="open_in_new" aria-label="Edit expression" />
						),
					}}
				/>
			</DsFormControl>
		);
	},
	decorators: [
		(Story) => (
			<div className={styles.control}>
				<Story />
			</div>
		),
	],
};

/**
 * A chip never wraps and never grows past its container. A value that does not fit
 * ends with an ellipsis.
 */
export const LongValue: Story = {
	args: {
		value: '{{order.shipping.address.postalCode}}',
	},
	decorators: [
		(Story) => (
			<div className={classNames(styles.field, styles.narrow)}>
				<Story />
			</div>
		),
	],
};

/**
 * Pass `locale` to translate the tooltip, the menu options and the type name that
 * screen readers hear after the value, or to word them in your product's terms.
 */
export const Localized: Story = {
	parameters: {
		docs: {
			source: { type: 'code' },
		},
	},
	render: function Render() {
		const [value, setValue] = useState('{{order.id}}');
		const type = value.startsWith('\\') ? 'literal' : 'variable';

		return (
			<DsCodeChip
				value={value}
				type={type}
				locale={{
					variableLabel: 'workflow variable',
					literalLabel: 'task literal',
					variableTooltip: 'Resolved by the workflow at runtime',
					literalTooltip: 'Passed to the task unchanged',
					variableOption: 'Resolve as workflow variable',
					variableOptionDescription: 'Replaced with the workflow value at runtime',
					literalOption: 'Pass to the task as-is',
					literalOptionDescription: 'Passed to the task unchanged',
				}}
				onTypeChange={(nextType) => setValue(nextType === 'literal' ? `\\${value}` : value.slice(1))}
			/>
		);
	},
};
