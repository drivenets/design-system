import { describe, expect, it, vi } from 'vitest';
import { page } from 'vitest/browser';
import DsButtonLegacy from '../ds-button-legacy';

describe('DsButtonLegacy', () => {
	it('should call onClick when clicked', async () => {
		const onClick = vi.fn();
		await page.render(<DsButtonLegacy onClick={onClick}>Button Text</DsButtonLegacy>);

		await page.getByRole('button', { name: 'Button Text' }).click();

		expect(onClick).toHaveBeenCalledOnce();
	});

	it('should not call onClick when disabled', async () => {
		const onClick = vi.fn();
		await page.render(
			<DsButtonLegacy onClick={onClick} disabled>
				Button Text
			</DsButtonLegacy>,
		);

		await page.getByRole('button', { name: 'Button Text', disabled: true }).click({ force: true });

		expect(onClick).not.toHaveBeenCalled();
	});
});
