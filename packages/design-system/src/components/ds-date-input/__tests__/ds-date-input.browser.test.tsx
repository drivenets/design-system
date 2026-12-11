import { useState } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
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

const isSelected = (date: string) =>
	document.querySelector(`[role="gridcell"][data-value="${date}"]`)?.getAttribute('aria-selected');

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
		const input = page.getByPlaceholder('MM/DD/YYYY');

		await page.getByRole('button', { name: 'Open calendar' }).click();
		await page.getByRole('button', { name: /Choose.*January 15, 2026/i }).click();
		await expect.element(input).toHaveValue('01/15/2026');

		await page.getByRole('button', { name: 'Open calendar' }).click();
		await expect.poll(() => isSelected('2026-01-15')).toBe('true');
	});

	it('should select a typed date in the open calendar, then accept a calendar pick', async () => {
		await page.render(<Single />);
		const input = page.getByPlaceholder('MM/DD/YYYY');

		await page.getByRole('button', { name: 'Open calendar' }).click();
		await input.fill('01/16/2026');
		await expect.poll(() => isSelected('2026-01-16')).toBe('true');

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

	it('should fill the range input from two calendar picks and mark both ends', async () => {
		await page.render(<Range />);

		await page.getByRole('button', { name: 'Open calendar' }).click();
		await page.getByRole('button', { name: /January 15, 2026/i }).click();
		await page.getByRole('button', { name: /January 17, 2026/i }).click();

		await expect
			.element(page.getByPlaceholder('MM/DD/YYYY - MM/DD/YYYY'))
			.toHaveValue('01/15/2026 - 01/17/2026');
		await expect.poll(() => isSelected('2026-01-15')).toBe('true');
		await expect.poll(() => isSelected('2026-01-17')).toBe('true');
	});

	it('should mark a typed range in the calendar', async () => {
		await page.render(<Range />);
		const input = page.getByPlaceholder('MM/DD/YYYY - MM/DD/YYYY');

		await input.fill('01/14/2026 - 01/18/2026');
		await userEvent.keyboard('{Escape}');
		await expect.element(input).toHaveValue('01/14/2026 - 01/18/2026');

		await page.getByRole('button', { name: 'Open calendar' }).click();
		await expect.poll(() => isSelected('2026-01-14')).toBe('true');
		await expect.poll(() => isSelected('2026-01-18')).toBe('true');
	});

	it('should clear a selected range', async () => {
		await page.render(<Range />);
		const input = page.getByPlaceholder('MM/DD/YYYY - MM/DD/YYYY');

		await input.fill('01/14/2026 - 01/18/2026');
		await userEvent.keyboard('{Escape}');
		await page.getByRole('button', { name: /clear date/i }).click();

		await expect.element(input).toHaveValue('');
		await expect.element(page.getByRole('button', { name: /clear date/i })).not.toBeInTheDocument();
	});
});
