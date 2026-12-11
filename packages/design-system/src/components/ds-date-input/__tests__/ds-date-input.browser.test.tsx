import { useState } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { page } from 'vitest/browser';
import { DsDateInput } from '../index';
import { modalContainers } from '../../../../vitest/modal-containers';

// A modal aria-hides content already portalled to <body> when it opens, so it must mount after.
describe.each(modalContainers)('DsDateInput inside $container', ({ Container }) => {
	const ModalHarness = () => {
		const [open, setOpen] = useState(true);
		const [value, setValue] = useState<string | undefined>('2026-01-10');

		return (
			<>
				<button type="button" onClick={() => setOpen(true)}>
					Open modal
				</button>
				<Container open={open} onOpenChange={setOpen}>
					<DsDateInput value={value} onValueChange={setValue} />
					<button type="button" onClick={() => setOpen(false)}>
						Close modal
					</button>
				</Container>
			</>
		);
	};

	it('should expose the calendar by role and select a date', async () => {
		await page.render(<ModalHarness />);

		await page.getByRole('button', { name: 'Open calendar' }).click();

		await expect.element(page.getByRole('grid')).toBeVisible();
		await page.getByRole('button', { name: /Choose.*January 15, 2026/i }).click();

		await expect.element(page.getByPlaceholder('MM/DD/YYYY')).toHaveValue('01/15/2026');
	});

	it('should expose the calendar by role after the modal is closed and reopened', async () => {
		await page.render(<ModalHarness />);

		await page.getByRole('button', { name: 'Open calendar' }).click();
		await page.getByRole('button', { name: /Choose.*January 15, 2026/i }).click();
		await expect.element(page.getByRole('grid')).not.toBeInTheDocument();

		await page.getByRole('button', { name: 'Close modal' }).click();
		await page.getByRole('button', { name: 'Open modal' }).click();

		await page.getByRole('button', { name: 'Open calendar' }).click();
		await page.getByRole('button', { name: /Choose.*January 20, 2026/i }).click();

		await expect.element(page.getByPlaceholder('MM/DD/YYYY')).toHaveValue('01/20/2026');
	});
});

const selectedCell = () => page.getByRole('gridcell', { selected: true });
const selectedDates = () =>
	selectedCell()
		.elements()
		.map((cell) => cell.getAttribute('data-value'));

describe('DsDateInput', () => {
	beforeEach(() => {
		vi.useFakeTimers({ toFake: ['Date'] });
		vi.setSystemTime(new Date('2026-01-15T12:00:00'));
	});

	afterEach(() => {
		vi.useRealTimers();
	});

	const Single = ({ hideClearButton }: { hideClearButton?: boolean }) => {
		const [value, setValue] = useState<string>();

		return <DsDateInput value={value} onValueChange={setValue} hideClearButton={hideClearButton} />;
	};

	const Range = () => {
		const [value, setValue] = useState<[string, string]>();

		return <DsDateInput value={value} onValueChange={setValue} range />;
	};

	it('should show a date picked in the calendar and mark it as selected', async () => {
		await page.render(<Single />);

		await page.getByRole('button', { name: 'Open calendar' }).click();
		await page.getByRole('button', { name: /Choose.*January 15, 2026/i }).click();
		await expect.element(page.getByPlaceholder('MM/DD/YYYY')).toHaveValue('01/15/2026');

		await page.getByRole('button', { name: 'Open calendar' }).click();
		await expect.element(selectedCell()).toHaveAttribute('data-value', '2026-01-15');
	});

	it('should move the calendar selection to a typed date, then accept a calendar pick', async () => {
		await page.render(<Single />);
		const input = page.getByPlaceholder('MM/DD/YYYY');

		await page.getByRole('button', { name: 'Open calendar' }).click();
		await page.getByRole('button', { name: /Choose.*January 15, 2026/i }).click();
		await page.getByRole('button', { name: 'Open calendar' }).click();

		await input.fill('01/16/2026');
		await expect.element(selectedCell()).toHaveAttribute('data-value', '2026-01-16');

		await page.getByRole('button', { name: /Choose.*January 17, 2026/i }).click();
		await expect.element(input).toHaveValue('01/17/2026');
	});

	it('should empty the input and remove the clear button when cleared', async () => {
		await page.render(<Single />);
		const input = page.getByPlaceholder('MM/DD/YYYY');

		await page.getByRole('button', { name: 'Open calendar' }).click();
		await page.getByRole('button', { name: /Choose.*January 15, 2026/i }).click();
		await page.getByRole('button', { name: /clear date/i }).click();

		await expect.element(input).toHaveValue('');
		await expect.element(page.getByRole('button', { name: /clear date/i })).not.toBeInTheDocument();
	});

	it('should not render the clear button with hideClearButton', async () => {
		await page.render(<Single hideClearButton />);

		await page.getByRole('button', { name: 'Open calendar' }).click();
		await page.getByRole('button', { name: /Choose.*January 15, 2026/i }).click();

		await expect.element(page.getByPlaceholder('MM/DD/YYYY')).toHaveValue('01/15/2026');
		await expect.element(page.getByRole('button', { name: /clear date/i })).not.toBeInTheDocument();
	});

	it('should fill the range input from two calendar picks and mark the range', async () => {
		await page.render(<Range />);

		await page.getByRole('button', { name: 'Open calendar' }).click();
		await page.getByRole('button', { name: /January 15, 2026/i }).click();
		await page.getByRole('button', { name: /January 17, 2026/i }).click();

		await expect
			.element(page.getByPlaceholder('MM/DD/YYYY - MM/DD/YYYY'))
			.toHaveValue('01/15/2026 - 01/17/2026');
		await expect.poll(selectedDates).toEqual(['2026-01-15', '2026-01-16', '2026-01-17']);
	});

	it('should mark a typed range in the calendar', async () => {
		await page.render(<Range />);

		await page.getByPlaceholder('MM/DD/YYYY - MM/DD/YYYY').fill('01/14/2026 - 01/18/2026');
		await page.getByRole('button', { name: 'Open calendar' }).click();

		await expect
			.poll(selectedDates)
			.toEqual(['2026-01-14', '2026-01-15', '2026-01-16', '2026-01-17', '2026-01-18']);
	});

	it('should clear a typed range', async () => {
		await page.render(<Range />);
		const input = page.getByPlaceholder('MM/DD/YYYY - MM/DD/YYYY');

		await input.fill('01/14/2026 - 01/18/2026');
		await page.getByRole('button', { name: /clear date/i }).click();

		await expect.element(input).toHaveValue('');
		await expect.element(page.getByRole('button', { name: /clear date/i })).not.toBeInTheDocument();
	});
});
