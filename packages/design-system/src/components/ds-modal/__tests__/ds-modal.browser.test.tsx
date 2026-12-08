import { useState } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import DsModal from '../ds-modal';
import type { DsModalProps } from '../ds-modal.types';
import styles from '../ds-modal.module.scss';
import { findElement, readZIndex, resetZIndexTiers, setZIndexTier } from '../../../../vitest/z-index-tiers';

const ModalExample = ({ onOpenChange }: { onOpenChange?: (open: boolean) => void } = {}) => {
	const [open, setOpen] = useState(false);

	const handleOpenChange = (next: boolean) => {
		setOpen(next);
		onOpenChange?.(next);
	};

	return (
		<>
			<button type="button" onClick={() => setOpen(true)}>
				Open modal
			</button>
			<DsModal open={open} columns={4} onOpenChange={handleOpenChange}>
				<DsModal.Header>
					<DsModal.Title>Modal title</DsModal.Title>
					<DsModal.CloseTrigger />
				</DsModal.Header>
				<DsModal.Body>
					<p>Modal body content.</p>
				</DsModal.Body>
				<DsModal.Footer>
					<DsModal.Actions>
						<button type="button" onClick={() => setOpen(false)}>
							Confirm
						</button>
					</DsModal.Actions>
				</DsModal.Footer>
			</DsModal>
		</>
	);
};

const UnmountWhileOpenModal = () => {
	const [open, setOpen] = useState(false);
	const [mounted, setMounted] = useState(true);

	if (!mounted) {
		return <div>unmounted</div>;
	}

	return (
		<>
			<button type="button" onClick={() => setOpen(true)}>
				Open Modal
			</button>
			<DsModal open={open} onOpenChange={setOpen}>
				<DsModal.Body>
					<button
						type="button"
						onClick={() => {
							setOpen(false);
							setMounted(false);
						}}
					>
						Close and Unmount
					</button>
				</DsModal.Body>
			</DsModal>
		</>
	);
};

const FullScreenModal = (props: Partial<DsModalProps>) => (
	<DsModal open onOpenChange={vi.fn()} {...props}>
		<DsModal.Header>
			<DsModal.Title>Full screen modal</DsModal.Title>
			<DsModal.FullScreenTrigger aria-label="Toggle full screen" />
			<DsModal.CloseTrigger />
		</DsModal.Header>
		<DsModal.Body>
			<p>Body content</p>
		</DsModal.Body>
		<DsModal.Footer>
			<DsModal.Actions>
				<button type="button">Save</button>
			</DsModal.Actions>
		</DsModal.Footer>
	</DsModal>
);

const fullScreenTrigger = () => page.getByRole('button', { name: 'Toggle full screen' });

const getModal = () => page.getByRole('dialog').element() as HTMLElement;

const getModalStyle = () => getComputedStyle(getModal());

const viewportWidth = () => `${String(document.documentElement.clientWidth)}px`;
const viewportHeight = () => `${String(document.documentElement.clientHeight)}px`;

const waitForModalAnimations = () =>
	expect
		.poll(
			() =>
				getModal()
					.getAnimations()
					.filter((animation) => animation.playState === 'running').length,
		)
		.toBe(0);

describe('DsModal', () => {
	it('opens from the trigger and shows the title', async () => {
		await page.render(<ModalExample />);

		await page.getByRole('button', { name: /open modal/i }).click();

		await expect.element(page.getByRole('dialog')).toBeVisible();
		await expect.element(page.getByRole('heading', { name: /modal title/i })).toBeVisible();
	});

	it('closes when a footer action is clicked', async () => {
		await page.render(<ModalExample />);

		await page.getByRole('button', { name: /open modal/i }).click();
		await expect.element(page.getByRole('dialog')).toBeVisible();

		await page
			.getByRole('dialog')
			.getByRole('button', { name: /confirm/i })
			.click();

		await expect.element(page.getByRole('dialog')).not.toBeInTheDocument();
	});

	it('closes when the close trigger is clicked', async () => {
		await page.render(<ModalExample />);

		await page.getByRole('button', { name: /open modal/i }).click();
		const dialog = page.getByRole('dialog');
		await expect.element(dialog).toBeVisible();

		await dialog.getByRole('button', { name: /close/i }).click();

		await expect.element(page.getByRole('dialog')).not.toBeInTheDocument();
	});

	it('renders the close trigger as a small tertiary icon button', async () => {
		await page.render(<ModalExample />);

		await page.getByRole('button', { name: /open modal/i }).click();

		const close = page.getByRole('dialog').getByRole('button', { name: 'Close' });
		await expect.element(close).toHaveAttribute('data-variant', 'tertiary');
		await expect.element(close).toHaveAttribute('data-size', 'small');
		await expect.element(close).toHaveAttribute('data-icon-only');
	});

	it('names the close trigger from the locale', async () => {
		await page.render(
			<DsModal open onOpenChange={vi.fn()}>
				<DsModal.Header>
					<DsModal.Title>Localized</DsModal.Title>
					<DsModal.CloseTrigger locale={{ close: 'Dismiss dialog' }} />
				</DsModal.Header>
			</DsModal>,
		);

		await expect.element(page.getByRole('button', { name: 'Dismiss dialog' })).toBeInTheDocument();
	});

	it('closes and reports the change when Escape is pressed', async () => {
		const onOpenChange = vi.fn();
		await page.render(<ModalExample onOpenChange={onOpenChange} />);

		await page.getByRole('button', { name: /open modal/i }).click();
		await expect.element(page.getByRole('dialog')).toBeVisible();

		await userEvent.keyboard('{Escape}');

		await expect.element(page.getByRole('dialog')).not.toBeInTheDocument();
		expect(onOpenChange).toHaveBeenCalledWith(false);
	});

	it('stays open on an outside click by default', async () => {
		const onOpenChange = vi.fn();
		await page.render(<ModalExample onOpenChange={onOpenChange} />);

		await page.getByRole('button', { name: /open modal/i }).click();
		await expect.element(page.getByRole('dialog')).toBeVisible();

		// The open modal disables pointer events outside it, backdrop included, so a click in the
		// viewport corner lands on <html> — outside the dialog, as a real click would.
		await page.elementLocator(document.documentElement).click({ position: { x: 1, y: 1 } });

		await expect.element(page.getByRole('dialog')).toBeVisible();
		expect(onOpenChange).not.toHaveBeenCalled();
	});

	it('draws a full-width border in the border color under the header', async () => {
		await page.render(<ModalExample />);

		await page.getByRole('button', { name: /open modal/i }).click();
		const dialog = page.getByRole('dialog');
		await expect.element(dialog).toBeVisible();

		const header = dialog.getByRole('heading', { name: /modal title/i }).element().parentElement;
		if (!header) {
			throw new Error('header not found');
		}

		const borderColor = getComputedStyle(document.documentElement).getPropertyValue('--border');
		const swatch = document.createElement('div');
		swatch.style.color = borderColor;
		document.body.append(swatch);
		const expectedColor = getComputedStyle(swatch).color;
		swatch.remove();

		const style = getComputedStyle(header);
		expect(style.borderBottomStyle).toBe('solid');
		expect(style.borderBottomWidth).toBe('1px');
		expect(style.borderBottomColor).toBe(expectedColor);
		expect(header.offsetWidth).toBe((dialog.element() as HTMLElement).offsetWidth);
	});

	it('should release body scroll-lock when unmounted while open', async () => {
		await page.render(<UnmountWhileOpenModal />);

		await page.getByRole('button', { name: /open modal/i }).click();
		await expect.element(page.getByRole('dialog')).toHaveAttribute('data-state', 'open');
		expect(document.body.hasAttribute('data-scroll-lock')).toBe(true);

		await page
			.getByRole('dialog')
			.getByRole('button', { name: /close and unmount/i })
			.click();
		await expect.element(page.getByText('unmounted')).toBeInTheDocument();

		await vi.waitFor(() => {
			expect(document.body.hasAttribute('data-scroll-lock')).toBe(false);
			expect(document.body.style.pointerEvents).not.toBe('none');
			expect(document.body.getAttribute('aria-hidden')).toBeNull();
		});
	});
});

describe('DsModal full screen', () => {
	it('fills the viewport when fullScreen', async () => {
		await page.render(<FullScreenModal fullScreen />);
		await expect.element(page.getByRole('dialog')).toBeVisible();

		await expect
			.poll(() => {
				const style = getModalStyle();
				return [style.width, style.height];
			})
			.toEqual([viewportWidth(), viewportHeight()]);
	});

	it('toggles full screen and its icon in uncontrolled mode and calls onFullScreenChange with the new value', async () => {
		const onFullScreenChange = vi.fn();
		await page.render(<FullScreenModal onFullScreenChange={onFullScreenChange} />);

		await expect.element(fullScreenTrigger()).toHaveAttribute('aria-pressed', 'false');
		await expect.element(fullScreenTrigger()).toHaveTextContent('open_in_full');

		await fullScreenTrigger().click();

		await expect.element(fullScreenTrigger()).toHaveAttribute('aria-pressed', 'true');
		await expect.element(fullScreenTrigger()).toHaveTextContent('close_fullscreen');
		expect(onFullScreenChange).toHaveBeenLastCalledWith(true);
		await expect.poll(() => getModalStyle().width).toBe(viewportWidth());

		await fullScreenTrigger().click();

		await expect.element(fullScreenTrigger()).toHaveAttribute('aria-pressed', 'false');
		await expect.element(fullScreenTrigger()).toHaveTextContent('open_in_full');
		await expect.poll(() => getModalStyle().width).not.toBe(viewportWidth());
		expect(onFullScreenChange).toHaveBeenLastCalledWith(false);
		expect(onFullScreenChange).toHaveBeenCalledTimes(2);
	});

	it('renders the full screen trigger as a small tertiary icon button', async () => {
		await page.render(<FullScreenModal />);

		await expect.element(fullScreenTrigger()).toHaveAttribute('data-variant', 'tertiary');
		await expect.element(fullScreenTrigger()).toHaveAttribute('data-size', 'small');
		await expect.element(fullScreenTrigger()).toHaveAttribute('data-icon-only');
		await expect.element(fullScreenTrigger()).not.toHaveAttribute('data-selected');
	});

	it('starts full screen when defaultFullScreen is set', async () => {
		await page.render(<FullScreenModal defaultFullScreen />);

		await expect.element(fullScreenTrigger()).toHaveAttribute('aria-pressed', 'true');
		await expect.poll(() => getModalStyle().width).toBe(viewportWidth());
	});

	it('returns to defaultFullScreen when reopened after closing', async () => {
		const { rerender } = await page.render(<FullScreenModal />);

		await fullScreenTrigger().click();
		await expect.element(fullScreenTrigger()).toHaveAttribute('aria-pressed', 'true');

		await rerender(<FullScreenModal open={false} />);
		await expect.element(page.getByRole('dialog')).not.toBeInTheDocument();

		await rerender(<FullScreenModal open />);

		await expect.element(fullScreenTrigger()).toHaveAttribute('aria-pressed', 'false');
		await expect.poll(() => getModalStyle().width).not.toBe(viewportWidth());
	});

	it('calls onFullScreenChange but follows only the fullScreen prop in controlled mode', async () => {
		const onFullScreenChange = vi.fn();
		const { rerender } = await page.render(
			<FullScreenModal fullScreen={false} onFullScreenChange={onFullScreenChange} />,
		);

		await fullScreenTrigger().click();

		expect(onFullScreenChange).toHaveBeenCalledExactlyOnceWith(true);
		await expect.element(fullScreenTrigger()).toHaveAttribute('aria-pressed', 'false');
		expect(getModalStyle().width).not.toBe(viewportWidth());

		await rerender(<FullScreenModal fullScreen onFullScreenChange={onFullScreenChange} />);

		await expect.element(fullScreenTrigger()).toHaveAttribute('aria-pressed', 'true');
		await expect.poll(() => getModalStyle().width).toBe(viewportWidth());

		await fullScreenTrigger().click();

		expect(onFullScreenChange).toHaveBeenLastCalledWith(false);
		await expect.element(fullScreenTrigger()).toHaveAttribute('aria-pressed', 'true');
		expect(getModalStyle().width).toBe(viewportWidth());
	});

	it('stays controlled when fullScreen is passed without onFullScreenChange', async () => {
		await page.render(<FullScreenModal fullScreen={false} />);

		await fullScreenTrigger().click();

		await expect.element(fullScreenTrigger()).toHaveAttribute('aria-pressed', 'false');
		expect(getModalStyle().width).not.toBe(viewportWidth());
	});

	it('keeps the footer at the bottom edge while resizing to full screen', async () => {
		await page.render(<FullScreenModal />);
		await expect.element(page.getByRole('dialog')).toBeVisible();
		await waitForModalAnimations();

		const modal = getModal();
		const transitions: CSSTransition[] = [];
		// The resize can finish before click() resolves on a slow runner, so freeze it halfway before the first frame
		const observer = new MutationObserver(() => {
			observer.disconnect();
			transitions.push(...modal.getAnimations().filter((animation) => animation instanceof CSSTransition));
			transitions.forEach((transition) => {
				transition.pause();
				transition.currentTime = 100;
			});
		});
		observer.observe(modal, { attributes: true, attributeFilter: ['data-full-screen'] });

		await fullScreenTrigger().click();
		observer.disconnect();

		expect(transitions.length).toBeGreaterThan(0);

		const modalRect = modal.getBoundingClientRect();
		const footer = styles.footer ? modal.getElementsByClassName(styles.footer).item(0) : null;

		expect(modalRect.width).toBeGreaterThan(0);
		expect(modalRect.width).toBeLessThan(document.documentElement.clientWidth);
		expect(footer?.getBoundingClientRect().bottom).toBeCloseTo(modalRect.bottom, 0);
	});

	it('ignores columns while full screen and restores the columns width when toggled back', async () => {
		const { rerender } = await page.render(<FullScreenModal columns={3} />);
		await expect.element(page.getByRole('dialog')).toBeVisible();
		await waitForModalAnimations();

		const columnsWidth = getModalStyle().width;
		expect(columnsWidth).not.toBe(viewportWidth());

		await fullScreenTrigger().click();
		await expect.poll(() => getModalStyle().width).toBe(viewportWidth());

		await rerender(<FullScreenModal columns={8} />);
		await waitForModalAnimations();
		expect(getModalStyle().width).toBe(viewportWidth());

		await rerender(<FullScreenModal columns={3} />);
		await fullScreenTrigger().click();
		await expect.poll(() => getModalStyle().width).toBe(columnsWidth);
	});
});

describe('DsModal stacking', () => {
	afterEach(resetZIndexTiers);

	const renderOpenModal = async () => {
		await page.render(
			<DsModal open onOpenChange={() => {}}>
				<DsModal.Body>Modal body</DsModal.Body>
			</DsModal>,
		);
		await expect.element(page.getByRole('dialog')).toBeVisible();

		return {
			content: page.getByRole('dialog').element(),
			backdrop: await findElement('[data-scope="dialog"][data-part="backdrop"]'),
		};
	};

	it('stacks the content at 1200 and the backdrop just below it by default', async () => {
		const { content, backdrop } = await renderOpenModal();

		expect(readZIndex(content)).toBe(1200);
		expect(readZIndex(backdrop)).toBe(1199);
	});

	it('moves the content and backdrop with --z-index-modal', async () => {
		setZIndexTier('modal', 1500);

		const { content, backdrop } = await renderOpenModal();

		expect(readZIndex(content)).toBe(1500);
		expect(readZIndex(backdrop)).toBe(1499);
	});
});
