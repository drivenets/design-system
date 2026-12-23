import { useState } from 'react';
import { resetLocalTimeZone, setLocalTimeZone } from '@internationalized/date';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import DsDatePicker from '../ds-date-picker';
import { modalContainers } from '../../../../vitest/modal-containers';
import { findElement, readZIndex, resetZIndexTiers, setZIndexTier } from '../../../../vitest/z-index-tiers';

describe('DsDatePicker', () => {
	beforeEach(() => {
		vi.useFakeTimers({ toFake: ['Date'] });
		vi.setSystemTime(new Date('2026-01-15T12:00:00'));
	});

	afterEach(() => {
		vi.useRealTimers();
		resetLocalTimeZone();
	});

	it('should select a date via calendar', async () => {
		function Wrapper() {
			const [value, setValue] = useState<Date | null>(null);

			return <DsDatePicker value={value} onChange={setValue} disablePortal />;
		}

		await page.render(<Wrapper />);

		const input = page.getByPlaceholder('mm/dd/yyyy');
		const calendarButton = page.getByRole('button', { name: /open calendar/i });

		await calendarButton.click();

		const jan15Button = page.getByRole('button', { name: /Choose.*January 15, 2026/i });
		await jan15Button.click();

		expect(input).toHaveValue('01/15/2026');

		await userEvent.keyboard('{Escape}');
	});

	it('should select a date with time via calendar', async () => {
		function Wrapper() {
			const [value, setValue] = useState<Date | null>(null);

			return <DsDatePicker value={value} onChange={setValue} withTime disablePortal />;
		}

		await page.render(<Wrapper />);

		const input = page.getByPlaceholder('mm/dd/yyyy, hh:mm AM/PM');
		const calendarButton = page.getByRole('button', { name: /open calendar/i });

		await calendarButton.click();

		const jan15Button = page.getByRole('button', { name: /Choose.*January 15, 2026/i });
		await jan15Button.click();

		expect(input).toHaveValue('01/15/2026, 12:00 AM');

		await userEvent.keyboard('{Escape}');
	});

	it('should name each day of a midnight value after the day it shows', async () => {
		setLocalTimeZone('Asia/Tokyo');

		await page.render(<DsDatePicker value={new Date('2026-01-15T00:00:00+09:00')} disablePortal />);

		await page.getByRole('button', { name: /open calendar/i }).click();

		await expect
			.element(page.getByRole('button', { name: 'Selected date. Thursday, January 15, 2026' }))
			.toHaveTextContent('15');

		await userEvent.keyboard('{Escape}');
	});

	it('should display default value', async () => {
		await page.render(<DsDatePicker defaultValue={new Date('2024-12-25T14:30:00')} withTime />);

		const input = page.getByPlaceholder('mm/dd/yyyy, hh:mm AM/PM');
		expect(input).toHaveValue('12/25/2024, 02:30 PM');
	});

	it('should display controlled value', async () => {
		function Wrapper() {
			const [value, setValue] = useState<Date | null>(new Date('2026-01-15T09:45:00'));

			return <DsDatePicker value={value} onChange={setValue} withTime />;
		}

		await page.render(<Wrapper />);

		const input = page.getByPlaceholder('mm/dd/yyyy, hh:mm AM/PM');
		expect(input).toHaveValue('01/15/2026, 09:45 AM');
	});

	it('should support disabled state', async () => {
		await page.render(<DsDatePicker value={new Date('2024-12-25T14:30:00')} disabled />);

		const input = page.getByPlaceholder('mm/dd/yyyy');
		expect(input).toBeDisabled();
	});

	it('should support read-only state', async () => {
		await page.render(<DsDatePicker value={new Date('2024-12-25T14:30:00')} readOnly />);

		const input = page.getByPlaceholder('mm/dd/yyyy');
		expect(input).toHaveAttribute('readonly');
	});

	it('should show calendar with min/max constraints', async () => {
		function Wrapper() {
			const [value, setValue] = useState<Date | null>(null);

			return (
				<DsDatePicker
					value={value}
					onChange={setValue}
					withTime
					min={new Date('2026-01-01T00:30:00')}
					max={new Date('2026-03-31T23:20:00')}
					disablePortal
				/>
			);
		}

		await page.render(<Wrapper />);

		const calendarButton = page.getByRole('button', { name: /open calendar/i });
		await calendarButton.click();

		expect(page.getByRole('button', { name: /Choose.*January 15, 2026/i })).toBeVisible();

		await userEvent.keyboard('{Escape}');
	});

	it('should show clear button on hover when value is selected', async () => {
		await page.render(
			<div>
				<button type="button">outside</button>
				<DsDatePicker value={new Date('2026-01-15T00:00:00')} />
			</div>,
		);

		await page.getByPlaceholder('mm/dd/yyyy').hover();
		await expect.element(page.getByRole('button', { name: /clear date/i })).toBeVisible();

		await page.getByRole('button', { name: 'outside' }).hover();
		await expect.element(page.getByRole('button', { name: /clear date/i })).not.toBeInTheDocument();
	});

	it('should not render clear button when hideClearButton is true', async () => {
		await page.render(<DsDatePicker value={new Date('2026-01-15T00:00:00')} hideClearButton />);

		const input = page.getByPlaceholder('mm/dd/yyyy');

		await input.hover();

		await expect.element(page.getByRole('button', { name: /clear date/i })).not.toBeInTheDocument();
	});

	it('should not show clear button in the nested time picker', async () => {
		function Wrapper() {
			const [value, setValue] = useState<Date | null>(new Date('2026-01-15T14:30:00'));

			return <DsDatePicker value={value} onChange={setValue} withTime disablePortal />;
		}

		await page.render(<Wrapper />);

		await page.getByRole('button', { name: /open calendar/i }).click();

		const timeInput = page.getByRole('textbox', { name: 'hh:mm AM/PM', exact: true });
		await timeInput.hover();

		await expect.element(page.getByRole('button', { name: /clear time/i })).not.toBeInTheDocument();

		await userEvent.keyboard('{Escape}');
	});

	it('should reset input to last valid value on blur after appending invalid characters', async () => {
		function Wrapper() {
			const [value, setValue] = useState<Date | null>(new Date('2026-01-15T00:00:00'));

			return <DsDatePicker value={value} onChange={setValue} />;
		}

		await page.render(<Wrapper />);

		const input = page.getByPlaceholder('mm/dd/yyyy');
		expect(input).toHaveValue('01/15/2026');

		await input.clear();
		await userEvent.type(input, '03/20/2026');
		input.element().blur();

		await expect.element(input).toHaveValue('03/20/2026');

		await input.click();
		await userEvent.type(input, 'xyz');
		input.element().blur();

		await expect.element(input).toHaveValue('03/20/2026');
	});

	it('should select the same day again after the value is cleared from outside', async () => {
		function Wrapper() {
			const [value, setValue] = useState<Date | null>(null);

			return (
				<>
					<button type="button" onClick={() => setValue(null)}>
						Reset
					</button>
					<DsDatePicker value={value} onChange={setValue} />
				</>
			);
		}

		await page.render(<Wrapper />);

		const input = page.getByPlaceholder('mm/dd/yyyy');
		const day = page.getByRole('button', { name: 'Choose Tuesday, January 20, 2026' });

		await page.getByRole('button', { name: /open calendar/i }).click();
		await day.click();
		await expect.element(input).toHaveValue('01/20/2026');

		await page.getByRole('button', { name: 'Reset' }).click();
		await expect.element(input).toHaveValue('');

		await page.getByRole('button', { name: /open calendar/i }).click();
		await day.click();

		await expect.element(input).toHaveValue('01/20/2026');
	});

	it('should select and clear a date when uncontrolled', async () => {
		await page.render(<DsDatePicker defaultValue={new Date('2026-01-10T00:00:00')} />);

		const input = page.getByPlaceholder('mm/dd/yyyy');

		await page.getByRole('button', { name: /open calendar/i }).click();
		await page.getByRole('button', { name: 'Choose Tuesday, January 20, 2026' }).click();
		await expect.element(input).toHaveValue('01/20/2026');

		await input.hover();
		await page.getByRole('button', { name: /clear date/i }).click();
		await expect.element(input).toHaveValue('');

		input.element().blur();
		await page.getByRole('button', { name: /open calendar/i }).click();
		await page.getByRole('button', { name: 'Choose Tuesday, January 20, 2026' }).click();

		await expect.element(input).toHaveValue('01/20/2026');
	});

	it('should not keep a partly typed year when the full date is out of range', async () => {
		const onChange = vi.fn();

		function Wrapper() {
			const [value, setValue] = useState<Date | null>(null);

			return (
				<DsDatePicker
					value={value}
					onChange={(next) => {
						onChange(next);
						setValue(next);
					}}
					max={new Date('2026-03-10T00:00:00')}
				/>
			);
		}

		await page.render(<Wrapper />);

		const input = page.getByPlaceholder('mm/dd/yyyy');

		await userEvent.type(input, '03/20/2026');
		input.element().blur();

		await expect.element(input).toHaveValue('');
		expect(onChange).not.toHaveBeenCalled();
	});

	it('should accept a two-digit year on blur', async () => {
		await page.render(<DsDatePicker />);

		const input = page.getByPlaceholder('mm/dd/yyyy');

		await userEvent.type(input, '03/20/26');
		input.element().blur();

		await expect.element(input).toHaveValue('03/20/2026');
	});

	it('should save a two-digit year before Enter submits the form', async () => {
		const onChange = vi.fn<(date: Date | null) => void>();
		const onSubmit = vi.fn<(date: Date | null) => void>();

		function Form() {
			const [value, setValue] = useState<Date | null>(new Date(2026, 2, 20));

			return (
				<form
					onSubmit={(e) => {
						e.preventDefault();
						onSubmit(value);
					}}
				>
					<DsDatePicker
						value={value}
						onChange={(date) => {
							onChange(date);
							setValue(date);
						}}
					/>
				</form>
			);
		}

		await page.render(<Form />);

		await userEvent.fill(page.getByPlaceholder('mm/dd/yyyy'), '03/20/27');
		expect(onChange).not.toHaveBeenCalled();
		await userEvent.keyboard('{Enter}');

		expect(onSubmit).toHaveBeenCalledExactlyOnceWith(new Date(2027, 2, 20));
	});

	it('should not save again when the text was not edited', async () => {
		const onChange = vi.fn();

		await page.render(<DsDatePicker value={new Date(2026, 2, 20, 14, 30)} onChange={onChange} />);

		const input = page.getByPlaceholder('mm/dd/yyyy');

		await input.click();
		await userEvent.keyboard('{Enter}');
		input.element().blur();

		await expect.element(input).toHaveValue('03/20/2026');
		expect(onChange).not.toHaveBeenCalled();
	});

	it('should keep the calendar at its own width, aligned to the start of a wide input', async () => {
		await page.viewport(1280, 720);
		await page.render(
			<div style={{ width: '800px', margin: '40px' }}>
				<DsDatePicker />
			</div>,
		);

		await page.getByRole('button', { name: /open calendar/i }).click();
		const calendar = await findElement('[data-scope="date-picker"][data-part="content"]');
		await expect.element(page.elementLocator(calendar)).toBeVisible();

		const control = await findElement('[data-scope="date-picker"][data-part="control"]');
		const controlRect = control.getBoundingClientRect();
		const calendarRect = calendar.getBoundingClientRect();

		expect(calendarRect.width).toBeLessThan(controlRect.width / 2);
		expect(calendarRect.left).toBeCloseTo(controlRect.left, 0);

		await userEvent.keyboard('{Escape}');
	});
});

// A modal aria-hides content already portalled to <body> when it opens, so it must mount after.
// Real timers: the modal's exit animation must finish before it can reopen.
describe.each(modalContainers)('DsDatePicker inside $container', ({ Container }) => {
	const ModalHarness = () => {
		const [open, setOpen] = useState(true);
		const [value, setValue] = useState<Date | null>(new Date('2026-01-10T12:00:00'));

		return (
			<>
				<button type="button" onClick={() => setOpen(true)}>
					Open modal
				</button>
				<Container open={open} onOpenChange={setOpen}>
					<DsDatePicker value={value} onChange={setValue} />
					<button type="button" onClick={() => setOpen(false)}>
						Close modal
					</button>
				</Container>
			</>
		);
	};

	it('should expose the calendar by role and select a date', async () => {
		await page.render(<ModalHarness />);

		await page.getByRole('button', { name: /open calendar/i }).click();

		await expect.element(page.getByRole('grid')).toBeVisible();
		await page.getByRole('button', { name: /Choose.*January 15, 2026/i }).click();

		await expect.element(page.getByPlaceholder('mm/dd/yyyy')).toHaveValue('01/15/2026');
	});

	it('should expose the calendar by role after the modal is closed and reopened', async () => {
		await page.render(<ModalHarness />);

		await page.getByRole('button', { name: /open calendar/i }).click();
		await page.getByRole('button', { name: /Choose.*January 15, 2026/i }).click();
		await expect.element(page.getByRole('grid')).not.toBeInTheDocument();

		await page.getByRole('button', { name: 'Close modal' }).click();
		await page.getByRole('button', { name: 'Open modal' }).click();

		await page.getByRole('button', { name: /open calendar/i }).click();

		await expect.element(page.getByRole('grid')).toBeVisible();
		await expect.element(page.getByRole('button', { name: /Choose.*January 20, 2026/i })).toBeVisible();
	});
});

describe('DsDatePicker stacking', () => {
	afterEach(resetZIndexTiers);

	const openCalendarAndTimePicker = async () => {
		await page.render(<DsDatePicker defaultValue={new Date('2024-12-25T14:30:00')} withTime />);

		await page.getByRole('button', { name: /open calendar/i }).click();
		const calendar = await findElement('[data-scope="date-picker"][data-part="content"]');
		await expect.element(page.elementLocator(calendar)).toBeVisible();

		await page.getByRole('button', { name: /open time picker/i }).click();
		const timePicker = await findElement('[data-scope="popover"][data-part="content"]');
		await expect.element(page.elementLocator(timePicker)).toBeVisible();

		return { calendar, timePicker };
	};

	it('stacks the calendar at 9999 and its time picker just above it by default', async () => {
		const { calendar, timePicker } = await openCalendarAndTimePicker();

		expect(readZIndex(calendar)).toBe(9999);
		expect(readZIndex(timePicker)).toBe(10000);
	});

	it('moves the calendar and time picker with --z-index-dropdown', async () => {
		setZIndexTier('dropdown', 5000);

		const { calendar, timePicker } = await openCalendarAndTimePicker();

		expect(readZIndex(calendar)).toBe(5000);
		expect(readZIndex(timePicker)).toBe(5001);
	});
});
