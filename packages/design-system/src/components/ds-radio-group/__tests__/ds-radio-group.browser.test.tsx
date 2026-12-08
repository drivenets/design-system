import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { page } from 'vitest/browser';
import { DsRadioGroup } from '../ds-radio-group';

function clickRadio(locator: ReturnType<typeof page.getByRole>) {
	(locator.element() as HTMLElement).click();
}

describe('DsRadioGroup', () => {
	it('should select a radio item when clicked', async () => {
		function Controlled() {
			const [value, setValue] = useState<string | null>('option2');

			return (
				<DsRadioGroup.Root value={value} onValueChange={setValue}>
					<DsRadioGroup.Item value="option1" label="Option 1" />
					<DsRadioGroup.Item value="option2" label="Option 2" />
					<DsRadioGroup.Item value="option3" label="Option 3" />
				</DsRadioGroup.Root>
			);
		}

		await page.render(<Controlled />);

		const option1 = page.getByRole('radio', { name: /Option 1/i });
		const option2 = page.getByRole('radio', { name: /Option 2/i });
		const option3 = page.getByRole('radio', { name: /Option 3/i });

		await expect.element(option2).toBeChecked();

		clickRadio(option3);
		await expect.element(option2).not.toBeChecked();
		await expect.element(option3).toBeChecked();

		clickRadio(option1);
		await expect.element(option1).toBeChecked();
		await expect.element(option3).not.toBeChecked();
	});

	it('should not select a disabled item when clicked', async () => {
		function Controlled() {
			const [value, setValue] = useState<string | null>('option2');

			return (
				<DsRadioGroup.Root value={value} onValueChange={setValue}>
					<DsRadioGroup.Item
						value="option1"
						label="Disabled Option"
						labelInfo="This option is disabled"
						disabled
					/>
					<DsRadioGroup.Item value="option2" label="Option 2" labelInfo="Available option" />
					<DsRadioGroup.Item value="option3" label="Option 3" />
				</DsRadioGroup.Root>
			);
		}

		await page.render(<Controlled />);

		const option1 = page.getByRole('radio', { name: /Disabled Option/i });
		const option2 = page.getByRole('radio', { name: /Option 2/i });

		await expect.element(option2).toBeChecked();

		clickRadio(option1);
		await expect.element(option1).not.toBeChecked();
		await expect.element(option2).toBeChecked();
	});

	it('should call onValueChange when selection changes', async () => {
		const onValueChange = vi.fn();

		await page.render(
			<DsRadioGroup.Root onValueChange={onValueChange}>
				<DsRadioGroup.Item value="a" label="A" />
				<DsRadioGroup.Item value="b" label="B" />
			</DsRadioGroup.Root>,
		);

		clickRadio(page.getByRole('radio', { name: /B/i }));
		await expect.element(page.getByRole('radio', { name: /B/i })).toBeChecked();
		expect(onValueChange).toHaveBeenCalledWith('b');
	});

	it('should stack items by default', async () => {
		await page.render(
			<DsRadioGroup.Root>
				<DsRadioGroup.Item value="a" label="First" />
				<DsRadioGroup.Item value="b" label="Second" />
			</DsRadioGroup.Root>,
		);

		const first = page.getByText('First').element().getBoundingClientRect();
		const second = page.getByText('Second').element().getBoundingClientRect();

		expect(second.top).toBeGreaterThanOrEqual(first.bottom);
		expect(second.left).toBe(first.left);
	});

	it('should lay items out in a row when orientation is horizontal', async () => {
		await page.render(
			<DsRadioGroup.Root orientation="horizontal">
				<DsRadioGroup.Item value="a" label="First" labelInfo="First info" />
				<DsRadioGroup.Item value="b" label="Second" labelInfo="Second info" />
			</DsRadioGroup.Root>,
		);

		const first = page.getByText('First', { exact: true }).element().getBoundingClientRect();
		const second = page.getByText('Second', { exact: true }).element().getBoundingClientRect();

		expect(second.top).toBe(first.top);
		expect(second.left).toBeGreaterThan(first.right);
	});

	it('should keep the info text under its own label when horizontal', async () => {
		await page.render(
			<DsRadioGroup.Root orientation="horizontal">
				<DsRadioGroup.Item value="a" label="First" labelInfo="First info" />
				<DsRadioGroup.Item value="b" label="Second" labelInfo="Second info" />
			</DsRadioGroup.Root>,
		);

		const label = page.getByText('First', { exact: true }).element().getBoundingClientRect();
		const info = page.getByText('First info').element().getBoundingClientRect();
		const nextLabel = page.getByText('Second', { exact: true }).element().getBoundingClientRect();

		expect(info.top).toBeGreaterThanOrEqual(label.bottom);
		expect(info.right).toBeLessThan(nextLabel.left);
	});

	it('should size a horizontal item to its widest line', async () => {
		await page.render(
			<DsRadioGroup.Root orientation="horizontal">
				<DsRadioGroup.Item value="a" label="First" labelInfo="First info" />
				<DsRadioGroup.Item value="b" label="Second" labelInfo="Second info" />
			</DsRadioGroup.Root>,
		);

		const info = page.getByText('First info').element();
		const item = info.parentElement as HTMLElement;

		expect(item.getBoundingClientRect().width).toBe(info.getBoundingClientRect().width);
	});
});
