import { describe, expect, it } from 'vitest';
import { page } from 'vitest/browser';
import { DsNetGenLogo } from '../index';

const svgOf = (container: HTMLElement) => container.querySelector('svg') as SVGSVGElement;
const fillsOf = (container: HTMLElement) =>
	Array.from(svgOf(container).querySelectorAll('path'), (path) => getComputedStyle(path).fill);

describe('DsNetGenLogo', () => {
	it('is hidden from assistive tech by default', async () => {
		const { container } = await page.render(<DsNetGenLogo />);
		const svg = svgOf(container);

		expect(svg).toHaveAttribute('aria-hidden', 'true');
		expect(svg).toHaveAttribute('focusable', 'false');
		await expect.element(page.getByRole('img')).not.toBeInTheDocument();
	});

	it('exposes an image with the given accessible name', async () => {
		const { container } = await page.render(<DsNetGenLogo aria-label="NetGen" />);

		await expect.element(page.getByRole('img', { name: 'NetGen' })).toBeVisible();
		expect(svgOf(container)).not.toHaveAttribute('aria-hidden');
	});

	it('renders at the 48 px Figma reference size by default', async () => {
		const { container } = await page.render(<DsNetGenLogo />);
		const { width, height } = svgOf(container).getBoundingClientRect();

		expect(width).toBe(48);
		expect(height).toBe(48);
	});

	it('scales to the given size', async () => {
		const { container } = await page.render(<DsNetGenLogo size={16} />);
		const { width, height } = svgOf(container).getBoundingClientRect();

		expect(width).toBe(16);
		expect(height).toBe(16);
	});

	it('draws the color tone in the NetGen blues by default', async () => {
		const { container } = await page.render(<DsNetGenLogo />);

		expect(fillsOf(container)).toEqual(['rgb(23, 147, 255)', 'rgb(0, 102, 250)']);
	});

	it('draws the greyscale tone in the NetGen greys', async () => {
		const { container } = await page.render(<DsNetGenLogo tone="greyscale" />);

		expect(fillsOf(container)).toEqual(['rgb(139, 152, 166)', 'rgb(44, 58, 75)']);
	});
});
