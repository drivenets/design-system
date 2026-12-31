import type { ReactNode } from 'react';
import { describe, expect, it } from 'vitest';
import { page } from 'vitest/browser';
import { DsIcon } from '../../ds-icon';
import DsFormControl from '../ds-form-control';

const TYPED_VALUE = 'Hello world Design System!';

const LearnMoreDescription = () => (
	<DsFormControl.Description>
		This is a description text. It&apos;s an optional and will not exceeds more than 2 rows. A{' '}
		<button type="button">Learn more</button> can be added.
	</DsFormControl.Description>
);

async function expectTypeAndClear(label: string) {
	const input = page.getByLabelText(label);

	await input.fill(TYPED_VALUE);
	await expect.element(input).toHaveValue(TYPED_VALUE);

	await input.clear();
	await expect.element(input).toHaveValue('');
}

describe('DsFormControl with TextInput', () => {
	it('should update and clear the value when typing', async () => {
		await page.render(
			<DsFormControl label="Input label" required message="This is a message">
				<DsFormControl.TextInput placeholder="Input" />
			</DsFormControl>,
		);

		await expect.element(page.getByText('This is a message')).toBeVisible();
		await expectTypeAndClear('Input label');
	});

	it('should wire an explicit id to the labelled control', async () => {
		await page.render(
			<DsFormControl id="email-field" label="Input label">
				<DsFormControl.TextInput placeholder="Input" />
			</DsFormControl>,
		);

		await expect.element(page.getByLabelText('Input label')).toHaveAttribute('id', 'email-field');
	});

	it('keeps the label as the accessible name when hideLabel is set', async () => {
		await page.render(
			<DsFormControl label="Input label" hideLabel>
				<DsFormControl.TextInput placeholder="Search" />
			</DsFormControl>,
		);

		await expect.element(page.getByRole('textbox', { name: 'Input label' })).toBeVisible();
	});

	it('describes a code input with the message', async () => {
		await page.render(
			<DsFormControl label="Query" status="error" message="Unknown field">
				<DsFormControl.CodeInput placeholder="Enter a query" />
			</DsFormControl>,
		);

		await expect.element(page.getByPlaceholder('Enter a query')).toHaveAccessibleDescription('Unknown field');
	});

	it('announces a message that appears after render', async () => {
		const { rerender } = await page.render(
			<DsFormControl label="Query">
				<DsFormControl.CodeInput placeholder="Enter a query" />
			</DsFormControl>,
		);

		const regionsBefore = [...document.querySelectorAll('[aria-live="polite"]')];

		await rerender(
			<DsFormControl label="Query" status="error" message="Unknown field">
				<DsFormControl.CodeInput placeholder="Enter a query" />
			</DsFormControl>,
		);

		await expect.element(page.getByText('Unknown field')).toBeVisible();

		// The live region is mounted with the form, before any message. A region that
		// appears together with the message is not announced by a screen reader.
		const region = page.getByText('Unknown field').element().closest('[aria-live="polite"]');

		expect(regionsBefore).toContain(region);
	});

	it('should support custom inline styles', async () => {
		await page.render(
			<DsFormControl label="Input label" required style={{ width: '300px' }}>
				<DsFormControl.TextInput placeholder="Input with custom width" />
			</DsFormControl>,
		);

		await expect.element(page.getByLabelText('Input label')).toBeVisible();
		await expectTypeAndClear('Input label');
	});

	it('should space the required asterisk 4px from the label text', async () => {
		await page.render(
			<DsFormControl label="Input label" required>
				<DsFormControl.TextInput placeholder="Input" />
			</DsFormControl>,
		);

		const label = page.getByText('Input label', { exact: true }).element();
		const asterisk = getComputedStyle(label, '::after');
		const gap = parseFloat(asterisk.marginLeft) + (parseFloat(asterisk.left) || 0);

		expect(asterisk.content).toBe('"*"');
		expect(gap).toBe(4);
	});

	it('should render a description alongside the input', async () => {
		await page.render(
			<DsFormControl label="Input label" required style={{ width: '300px' }}>
				<LearnMoreDescription />
				<DsFormControl.TextInput
					placeholder="Search"
					slots={{ startAdornment: <DsIcon icon="search" size="tiny" /> }}
				/>
			</DsFormControl>,
		);

		await expect.element(page.getByText(/This is a description text/i)).toBeVisible();
		await expect.element(page.getByRole('button', { name: 'Learn more' })).toBeVisible();
		await expectTypeAndClear('Input label');
	});

	it('should render an end adornment help action', async () => {
		await page.render(
			<DsFormControl
				label="Input label"
				required
				slots={{
					endAdornment: (
						<button type="button" aria-label="Help">
							<DsIcon icon="info" size="small" />
						</button>
					),
				}}
			>
				<LearnMoreDescription />
				<DsFormControl.TextInput
					placeholder="Search"
					slots={{ startAdornment: <DsIcon icon="search" size="tiny" /> }}
				/>
			</DsFormControl>,
		);

		await expect.element(page.getByRole('button', { name: 'Help' })).toBeVisible();
		await expectTypeAndClear('Input label');
	});

	it('should render a start adornment icon', async () => {
		await page.render(
			<DsFormControl label="Input label" required message="This is a message">
				<DsFormControl.TextInput
					placeholder="Input"
					slots={{ startAdornment: <DsIcon icon="call" size="tiny" /> }}
				/>
			</DsFormControl>,
		);

		await expect.element(page.getByLabelText('Input label')).toBeVisible();
		await expectTypeAndClear('Input label');
	});

	it.each([
		{
			status: 'success',
			message: 'This is a success caption under a text input.',
			messageIcon: 'check_circle',
		},
		{ status: 'error', message: 'This is an error caption under a text input.', messageIcon: 'error' },
		{ status: 'warning', message: 'This is a warning caption under a text input.', messageIcon: 'info' },
	] as const)('should display the $status status message', async ({ status, message, messageIcon }) => {
		await page.render(
			<DsFormControl label="Input label" status={status} message={message} messageIcon={messageIcon}>
				<LearnMoreDescription />
				<DsFormControl.TextInput />
			</DsFormControl>,
		);

		await expect.element(page.getByText(message)).toBeVisible();
		await expectTypeAndClear('Input label');
	});

	it('should be disabled and not editable', async () => {
		await page.render(
			<DsFormControl label="Input label" required>
				<DsFormControl.TextInput placeholder="Disabled Input" disabled />
			</DsFormControl>,
		);

		const input = page.getByLabelText('Input label');
		await expect.element(input).toBeDisabled();
		await expect.element(input).toHaveValue('');
	});
});

describe('DsFormControl with Select', () => {
	const options = [{ label: 'One', value: 'one' }];

	it('marks the select as required when the field is required', async () => {
		await page.render(
			<DsFormControl label="Secret type" required>
				<DsFormControl.Select value="" options={options} />
			</DsFormControl>,
		);

		await expect.element(page.getByRole('combobox')).toHaveAttribute('aria-required', 'true');
	});

	it('does not mark the select as required when the field is optional', async () => {
		await page.render(
			<DsFormControl label="Secret type">
				<DsFormControl.Select value="" options={options} />
			</DsFormControl>,
		);

		await expect.element(page.getByRole('combobox')).toHaveAttribute('aria-required', 'false');
	});
});

describe('DsFormControl reserveMessageSpace', () => {
	const controls: [string, ReactNode][] = [
		['text input', <DsFormControl.TextInput key="c" />],
		['number input', <DsFormControl.NumberInput key="c" />],
		['password input', <DsFormControl.PasswordInput key="c" />],
		['textarea', <DsFormControl.Textarea key="c" />],
		['select', <DsFormControl.Select key="c" value="" options={[{ label: 'One', value: 'one' }]} />],
		['date picker', <DsFormControl.DatePicker key="c" />],
		['time picker', <DsFormControl.TimePicker key="c" />],
	];

	const renderField = (control: ReactNode, props: { message?: string; reserve?: boolean }) => (
		<div data-testid="form">
			<DsFormControl
				label="Field"
				status={props.message ? 'error' : undefined}
				message={props.message}
				reserveMessageSpace={props.reserve}
			>
				{control}
			</DsFormControl>
			<button type="button">Below</button>
		</div>
	);

	const buttonTop = () => page.getByRole('button', { name: 'Below' }).element().getBoundingClientRect().top;

	it.each(controls)('keeps the layout still when a message shows and clears (%s)', async (_, control) => {
		const { rerender } = await page.render(renderField(control, { reserve: true }));
		const topWithout = buttonTop();

		await rerender(renderField(control, { reserve: true, message: 'Required' }));
		await expect.element(page.getByText('Required')).toBeVisible();
		expect(buttonTop()).toBe(topWithout);

		await rerender(renderField(control, { reserve: true }));
		await expect.element(page.getByText('Required')).not.toBeInTheDocument();
		expect(buttonTop()).toBe(topWithout);
	});

	it('moves the layout when a message shows by default', async () => {
		const control = <DsFormControl.TextInput />;
		const { rerender } = await page.render(renderField(control, {}));
		const topWithout = buttonTop();

		await rerender(renderField(control, { message: 'Required' }));
		await expect.element(page.getByText('Required')).toBeVisible();
		expect(buttonTop()).toBeGreaterThan(topWithout);
	});

	it('announces a message that appears in the reserved space', async () => {
		const control = <DsFormControl.TextInput />;
		const { rerender } = await page.render(renderField(control, { reserve: true }));
		const regionsBefore = [...document.querySelectorAll('[aria-live="polite"]')];

		await rerender(renderField(control, { reserve: true, message: 'Required' }));

		const region = page.getByText('Required').element().closest('[aria-live="polite"]');
		expect(regionsBefore).toContain(region);
	});
});
