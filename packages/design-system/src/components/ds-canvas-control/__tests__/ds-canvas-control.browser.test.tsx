import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { DsButtonV3 } from '../../ds-button-v3';
import { DsDivider } from '../../ds-divider';
import DsCanvasControl from '../ds-canvas-control';

const renderZoomControl = (onZoomOut = vi.fn()) =>
	page.render(
		<DsCanvasControl aria-label="Canvas controls">
			<DsButtonV3 variant="tertiary" size="small" icon="add" aria-label="Zoom in" />
			<DsButtonV3 variant="tertiary" size="small" icon="remove" aria-label="Zoom out" onClick={onZoomOut} />
			<DsDivider />
			<DsButtonV3 variant="tertiary" size="small" icon="fit_screen" aria-label="Fit to screen" />
		</DsCanvasControl>,
	);

describe('DsCanvasControl', () => {
	it('exposes a named vertical toolbar', async () => {
		await renderZoomControl();

		const toolbar = page.getByRole('toolbar', { name: 'Canvas controls' });

		await expect.element(toolbar).toHaveAttribute('aria-orientation', 'vertical');
		expect(toolbar.getByRole('button').elements()).toHaveLength(3);
	});

	it('moves focus between actions with the arrow keys and wraps at the ends', async () => {
		await renderZoomControl();

		await userEvent.keyboard('{Tab}');
		await expect.element(page.getByRole('button', { name: 'Zoom in' })).toHaveFocus();

		await userEvent.keyboard('{ArrowDown}');
		await expect.element(page.getByRole('button', { name: 'Zoom out' })).toHaveFocus();

		await userEvent.keyboard('{ArrowDown}');
		await expect.element(page.getByRole('button', { name: 'Fit to screen' })).toHaveFocus();

		await userEvent.keyboard('{ArrowDown}');
		await expect.element(page.getByRole('button', { name: 'Zoom in' })).toHaveFocus();

		await userEvent.keyboard('{ArrowUp}');
		await expect.element(page.getByRole('button', { name: 'Fit to screen' })).toHaveFocus();
	});

	it('jumps to the first and last action with Home and End', async () => {
		await renderZoomControl();

		await userEvent.keyboard('{Tab}');
		await userEvent.keyboard('{End}');
		await expect.element(page.getByRole('button', { name: 'Fit to screen' })).toHaveFocus();

		await userEvent.keyboard('{Home}');
		await expect.element(page.getByRole('button', { name: 'Zoom in' })).toHaveFocus();
	});

	it('skips disabled actions', async () => {
		await page.render(
			<DsCanvasControl aria-label="Canvas controls">
				<DsButtonV3 variant="tertiary" size="small" icon="add" aria-label="Zoom in" />
				<DsButtonV3 variant="tertiary" size="small" icon="remove" aria-label="Zoom out" disabled />
				<DsButtonV3 variant="tertiary" size="small" icon="fit_screen" aria-label="Fit to screen" />
			</DsCanvasControl>,
		);

		await userEvent.keyboard('{Tab}');
		await userEvent.keyboard('{ArrowDown}');

		await expect.element(page.getByRole('button', { name: 'Fit to screen' })).toHaveFocus();
	});

	it('activates the focused action with Enter', async () => {
		const onZoomOut = vi.fn();
		await renderZoomControl(onZoomOut);

		await userEvent.keyboard('{Tab}');
		await userEvent.keyboard('{ArrowDown}');
		await userEvent.keyboard('{Enter}');

		expect(onZoomOut).toHaveBeenCalledOnce();
	});

	it('reports a toggle action as pressed once it is turned on', async () => {
		const Toggle = () => {
			const [labelsHidden, setLabelsHidden] = useState(false);

			return (
				<DsCanvasControl aria-label="Canvas controls">
					<DsButtonV3
						variant="tertiary"
						size="small"
						icon="visibility"
						aria-label="Hide labels"
						selected={labelsHidden}
						onClick={() => setLabelsHidden(!labelsHidden)}
					/>
				</DsCanvasControl>
			);
		};

		await page.render(<Toggle />);

		const toggle = page.getByRole('button', { name: 'Hide labels' });
		await expect.element(toggle).toHaveAttribute('aria-pressed', 'false');

		await toggle.click();
		await expect.element(toggle).toHaveAttribute('aria-pressed', 'true');
	});

	it('hugs its actions at a fixed width', async () => {
		await renderZoomControl();

		const toolbar = page.getByRole('toolbar').element();

		expect(toolbar.getBoundingClientRect().width).toBe(38);
	});
});
