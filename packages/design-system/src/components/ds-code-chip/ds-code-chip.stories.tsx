import type { Meta, StoryObj } from '@storybook/react-vite';
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import classNames from 'classnames';
import styles from './ds-code-chip.stories.module.scss';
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
	parameters: { docs: { source: { type: 'code' } } },
	argTypes: {
		value: { control: false },
		type: { control: false },
	},
	render: function Render(args) {
		const [value, setValue] = useState('{{order.id}}');
		const type = value.startsWith('\\') ? 'literal' : 'variable';

		return (
			<DsCodeChip
				{...args}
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
			Order <DsCodeChip {...args} />, vendor <DsCodeChip value="\{{vendor}}" type="literal" />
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

const EXPRESSION_PATTERN = /\\?\{\{[^{}]+\}\}/g;

const ExpressionContext = createContext('');

const toChips = (expression: string) => {
	const parts: ReactNode[] = [];
	let textStart = 0;

	for (const match of expression.matchAll(EXPRESSION_PATTERN)) {
		const [value] = match;

		parts.push(
			expression.slice(textStart, match.index),
			<DsCodeChip
				key={match.index}
				className={styles.expressionChip}
				value={value}
				type={value.startsWith('\\') ? 'literal' : 'variable'}
			/>,
		);
		textStart = match.index + value.length;
	}

	parts.push(expression.slice(textStart));

	return parts;
};

const ExpressionChips = ({ children }: { children: ReactNode }) => {
	const expression = useContext(ExpressionContext);
	const rootRef = useRef<HTMLSpanElement>(null);
	const chipsRef = useRef<HTMLSpanElement>(null);

	const syncScroll = () => {
		const input = rootRef.current?.querySelector('input');

		if (input && chipsRef.current) {
			chipsRef.current.scrollLeft = input.scrollLeft;
		}
	};

	useEffect(syncScroll, [expression]);

	return (
		<span ref={rootRef} className={styles.expression} onScrollCapture={syncScroll}>
			<span ref={chipsRef} className={styles.expressionChips} aria-hidden="true">
				{toChips(expression)}
			</span>
			{children}
		</span>
	);
};

/**
 * A text input can show chips while the user types. The input keeps the whole
 * expression as plain text, so editing, selection and screen readers work as in
 * any field. A layer under it draws the same text and turns every `{{name}}` into
 * a variable chip, or into a literal chip when a backslash comes before it. A chip
 * appears when its closing braces are typed and goes away when the pattern is broken.
 * The layer is passed to the input as `slots.inputWrapper`. It is not part of
 * `DsCodeChip`; build it in your app.
 */
export const InTextInput: Story = {
	tags: ['!manifest'],
	parameters: {
		docs: { canvas: { sourceState: 'none' } },
	},
	render: function Render() {
		const [expression, setExpression] = useState('{{order.id}} - \\{{vendor}}');

		return (
			<ExpressionContext value={expression}>
				<DsFormControl label="Correlation value">
					<DsFormControl.TextInput
						value={expression}
						badge={{ label: 'LHS' }}
						slots={{ inputWrapper: ExpressionChips }}
						onValueChange={setExpression}
					/>
				</DsFormControl>
			</ExpressionContext>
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
	parameters: { docs: { source: { type: 'code' } } },
	argTypes: {
		value: { control: false },
		type: { control: false },
	},
	render: function Render(args) {
		const [value, setValue] = useState('{{order.id}}');
		const type = value.startsWith('\\') ? 'literal' : 'variable';

		return (
			<DsCodeChip
				{...args}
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
