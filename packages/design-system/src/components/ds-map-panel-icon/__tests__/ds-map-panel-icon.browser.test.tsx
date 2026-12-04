import { describe, expect, it } from 'vitest';
import { page } from 'vitest/browser';
import DsMapPanelIcon from '../ds-map-panel-icon';
import { mapPanelIconVariants } from '../ds-map-panel-icon.types';

const SMALL_SIZE = 16;
const MEDIUM_SIZE = 20;

describe('DsMapPanelIcon', () => {
	it('is hidden from assistive technology without an aria-label', async () => {
		const { container } = await page.render(<DsMapPanelIcon variant="site" />);

		expect(container.firstElementChild?.getAttribute('aria-hidden')).toBe('true');
		await expect.element(page.getByRole('img')).not.toBeInTheDocument();
	});

	it('is an image named by its aria-label', async () => {
		await page.render(<DsMapPanelIcon variant="stage" stage="planned" aria-label="Planned" />);

		await expect.element(page.getByRole('img', { name: 'Planned' })).toBeInTheDocument();
	});

	it.each(mapPanelIconVariants)('keeps the %s icon in the same square box per size', async (variant) => {
		const { rerender } = await page.render(<DsMapPanelIcon variant={variant} aria-label="icon" />);

		const icon = page.getByRole('img', { name: 'icon' });
		const small = icon.element().getBoundingClientRect();

		expect([small.width, small.height]).toEqual([SMALL_SIZE, SMALL_SIZE]);

		await rerender(<DsMapPanelIcon variant={variant} size="medium" aria-label="icon" />);

		const medium = icon.element().getBoundingClientRect();

		expect([medium.width, medium.height]).toEqual([MEDIUM_SIZE, MEDIUM_SIZE]);
	});

	it('draws a different line pattern for each stage', async () => {
		const paths = new Set<string | null | undefined>();

		for (const stage of ['deployed', 'planned', 'designed'] as const) {
			const { container, unmount } = await page.render(<DsMapPanelIcon variant="stage" stage={stage} />);

			paths.add(container.querySelector('path')?.getAttribute('d'));
			await unmount();
		}

		expect(paths.size).toBe(3);
	});
});
