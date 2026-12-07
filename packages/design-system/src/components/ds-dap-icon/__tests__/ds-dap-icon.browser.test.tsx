import { describe, expect, it } from 'vitest';
import { page } from 'vitest/browser';
import { DsDapIcon } from '../index';

const svgOf = (container: HTMLElement) => container.querySelector('svg') as SVGSVGElement;

describe('DsDapIcon', () => {
	it('is hidden from assistive tech by default', async () => {
		const { container } = await page.render(<DsDapIcon />);
		const svg = svgOf(container);

		expect(svg).toHaveAttribute('aria-hidden', 'true');
		expect(svg).toHaveAttribute('focusable', 'false');
		expect(svg).not.toHaveAttribute('role');
		await expect.element(page.getByRole('img')).not.toBeInTheDocument();
	});

	it('exposes an image with the given accessible name', async () => {
		const { container } = await page.render(<DsDapIcon aria-label="DAP" />);

		await expect.element(page.getByRole('img', { name: 'DAP' })).toBeVisible();
		expect(svgOf(container)).not.toHaveAttribute('aria-hidden');
	});

	it.each([
		['small', 16],
		['medium', 32],
	] as const)('renders %s at %i px', async (size, px) => {
		const { container } = await page.render(<DsDapIcon size={size} />);
		const { width, height } = svgOf(container).getBoundingClientRect();

		expect(width).toBe(px);
		expect(height).toBe(px);
	});

	it('defaults to the medium size', async () => {
		const { container } = await page.render(<DsDapIcon />);

		expect(svgOf(container).getBoundingClientRect().width).toBe(32);
	});

	it.each([
		['dark-blue', 'rgb(0, 26, 71)'],
		['white', 'rgb(255, 255, 255)'],
	] as const)('fills the %s mark with %s', async (color, rgb) => {
		const { container } = await page.render(<DsDapIcon color={color} />);
		const path = svgOf(container).querySelector('path') as SVGPathElement;

		expect(getComputedStyle(path).fill).toBe(rgb);
	});
});
