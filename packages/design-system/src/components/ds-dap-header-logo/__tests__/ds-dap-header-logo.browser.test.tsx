import { describe, expect, it } from 'vitest';
import { page } from 'vitest/browser';
import { DsDapHeaderLogo } from '../index';

const svgOf = (container: HTMLElement) => container.querySelector('svg') as SVGSVGElement;

describe('DsDapHeaderLogo', () => {
	it('is hidden from assistive tech by default', async () => {
		const { container } = await page.render(<DsDapHeaderLogo />);
		const svg = svgOf(container);

		expect(svg).toHaveAttribute('aria-hidden', 'true');
		expect(svg).toHaveAttribute('focusable', 'false');
		await expect.element(page.getByRole('img')).not.toBeInTheDocument();
	});

	it('exposes an image with the given accessible name', async () => {
		const { container } = await page.render(<DsDapHeaderLogo aria-label="DAP" />);

		await expect.element(page.getByRole('img', { name: 'DAP' })).toBeVisible();
		expect(svgOf(container)).not.toHaveAttribute('aria-hidden');
	});

	it('renders the 88 x 32 lockup from Figma', async () => {
		const { container } = await page.render(<DsDapHeaderLogo />);
		const { width, height } = svgOf(container).getBoundingClientRect();

		expect(width).toBe(88);
		expect(height).toBe(32);
	});

	it('draws the mark and the wordmark as vectors in the inverse icon color', async () => {
		const { container } = await page.render(<DsDapHeaderLogo />);
		const paths = svgOf(container).querySelectorAll('path');

		expect(paths).toHaveLength(2);
		expect(svgOf(container).querySelector('text')).toBeNull();
		for (const path of paths) {
			expect(getComputedStyle(path).fill).toBe('rgb(255, 255, 255)');
		}
	});
});
