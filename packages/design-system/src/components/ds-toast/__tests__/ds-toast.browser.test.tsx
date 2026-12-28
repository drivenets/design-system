import { useEffect, useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { DsToastProvider, useToaster } from '../ds-toast-context';
import { DsButton } from '../../ds-button';
import { DsButtonV3 } from '../../ds-button-v3';
import { type DsToastProps, toastVariants } from '../ds-toast.types';

const LONG_DESCRIPTION =
	'Template render failed: GetRelatedNode returned no match for the requested node. '.repeat(40);

const ToastTrigger = (props: DsToastProps) => {
	const { createToast } = useToaster();

	return (
		<DsButton design="v1.2" variant="filled" onClick={() => createToast(props)}>
			Show toast
		</DsButton>
	);
};

const ToastWithActions = ({ onCancel, onRetry }: { onCancel?: () => void; onRetry?: () => void }) => {
	const { createToast, dismissToast } = useToaster();

	const showToast = () => {
		const id = createToast({
			variant: 'warning',
			title: 'File upload failed',
			description: 'Your file could not be uploaded.',
			persistent: true,
			actions: (
				<>
					<DsButtonV3
						variant="tertiary"
						color="light"
						size="small"
						onClick={() => {
							onCancel?.();
							dismissToast(id);
						}}
					>
						Cancel
					</DsButtonV3>
					<DsButtonV3
						variant="secondary"
						color="light"
						size="small"
						onClick={() => {
							onRetry?.();
							dismissToast(id);
						}}
					>
						Retry
					</DsButtonV3>
				</>
			),
		});
	};

	return (
		<DsButton design="v1.2" variant="filled" onClick={showToast}>
			Show toast
		</DsButton>
	);
};

const getPart = (part: string) =>
	document.querySelector<HTMLElement>(`[data-scope="toast"][data-part="${part}"]`);

const waitForOpen = async () => {
	await expect.poll(() => getPart('root')?.dataset.state).toBe('open');
	await expect
		.poll(() =>
			getPart('root')
				?.getAnimations()
				.every((animation) => animation.playState === 'finished'),
		)
		.toBe(true);
};

const isInViewportHeight = (el: HTMLElement | null) => {
	if (!el) {
		return false;
	}

	const rect = el.getBoundingClientRect();

	return rect.top >= 0 && rect.bottom <= window.innerHeight;
};

describe('DsToast', () => {
	it.each(['Cancel', 'Retry'])('runs the %s action handler and dismisses the toast', async (label) => {
		const onAction = vi.fn<(label: string) => void>();

		await page.render(
			<DsToastProvider>
				<ToastWithActions onCancel={() => onAction('Cancel')} onRetry={() => onAction('Retry')} />
			</DsToastProvider>,
		);

		await page.getByRole('button', { name: 'Show toast' }).click();
		await expect.element(page.getByText('File upload failed')).toBeVisible();
		await expect.element(page.getByText('Your file could not be uploaded.')).toBeVisible();

		await page.getByRole('button', { name: label }).click();

		expect(onAction).toHaveBeenCalledExactlyOnceWith(label);
		await expect.element(page.getByText('File upload failed')).not.toBeInTheDocument();
	});

	it('lays out actions right-aligned with a gap, without a consumer wrapper', async () => {
		await page.viewport(1280, 720);
		await page.render(
			<DsToastProvider>
				<ToastWithActions />
			</DsToastProvider>,
		);

		await page.getByRole('button', { name: 'Show toast' }).click();
		await expect.poll(() => getPart('root')?.dataset.state).toBe('open');

		const cancel = page.getByRole('button', { name: 'Cancel' }).element();
		const retry = page.getByRole('button', { name: 'Retry' }).element();

		await expect
			.poll(() => retry.getBoundingClientRect().left - cancel.getBoundingClientRect().right)
			.toBe(8);
		expect(retry.getBoundingClientRect().right).toBe(retry.parentElement?.getBoundingClientRect().right);
		expect(retry.getBoundingClientRect().top).toBe(cancel.getBoundingClientRect().top);
	});

	describe('close button', () => {
		const renderToast = async (onDismiss = vi.fn()) => {
			await page.render(
				<DsToastProvider>
					<ToastTrigger
						variant="success"
						title="Saved"
						description="All good."
						onDismiss={onDismiss}
						persistent
					/>
				</DsToastProvider>,
			);
			await page.getByRole('button', { name: 'Show toast' }).click();

			return page.getByRole('button', { name: 'Dismiss notification' });
		};

		it('renders as a light tertiary icon-only button', async () => {
			const close = await renderToast();

			await expect.element(close).toHaveAttribute('data-variant', 'tertiary');
			await expect.element(close).toHaveAttribute('data-color', 'light');
			await expect.element(close).toHaveAttribute('data-size', 'small');
			await expect.element(close).toHaveAttribute('data-icon-only');
			await expect.element(close).not.toHaveAttribute('aria-pressed');
		});

		it('lines up with the title without pushing the description down', async () => {
			await renderToast();
			await waitForOpen();

			const rectOf = (part: string) => getPart(part)?.getBoundingClientRect() ?? new DOMRect();
			const title = rectOf('title');
			const close = rectOf('close-trigger');
			const description = rectOf('description');
			const root = getPart('root');
			const rowGap = root ? parseFloat(getComputedStyle(root).rowGap) : NaN;

			expect(close.top + close.height / 2).toBeCloseTo(title.top + title.height / 2, 0);
			expect(description.top - close.bottom).toBeCloseTo(rowGap, 0);
		});

		it('dismisses the toast and calls onDismiss when clicked', async () => {
			const onDismiss = vi.fn();
			const close = await renderToast(onDismiss);

			await close.click();

			expect(onDismiss).toHaveBeenCalledOnce();
			await expect.element(page.getByText('Saved')).not.toBeInTheDocument();
		});

		it('is reachable with Tab, shows a focus ring and dismisses with Enter', async () => {
			const onDismiss = vi.fn();
			const close = await renderToast(onDismiss);
			await expect.element(close).toBeVisible();

			await userEvent.tab();
			await expect.element(page.getByRole('region').getByRole('status')).toHaveFocus();
			await userEvent.tab();
			await expect.element(close).toHaveFocus();
			expect(getComputedStyle(close.element()).outlineStyle).toBe('solid');

			await userEvent.keyboard('{Enter}');

			expect(onDismiss).toHaveBeenCalledOnce();
			await expect.element(page.getByText('Saved')).not.toBeInTheDocument();
		});
	});

	it('stacks multiple toasts and clears them with Dismiss all', async () => {
		const Harness = () => {
			const { createToast, dismissAllToasts, getToastsCount } = useToaster();
			const [count, setCount] = useState(0);

			useEffect(() => {
				const id = setInterval(() => setCount(getToastsCount()), 50);
				return () => clearInterval(id);
			}, [getToastsCount]);

			const showToasts = () => {
				createToast({ variant: 'success', title: 'First toast', description: 'First message.' });
				createToast({ variant: 'info', title: 'Second toast', description: 'Second message.' });
				createToast({ variant: 'warning', title: 'Third toast', description: 'Third message.' });
			};

			// Toasts render fixed at the top, so keep the controls clear of that overlay
			// to ensure the "Dismiss all" trigger stays clickable while toasts are shown.
			return (
				<div style={{ position: 'fixed', bottom: 0, left: 0, zIndex: 9999 }}>
					<DsButton design="v1.2" variant="filled" onClick={showToasts}>
						Show multiple toasts
					</DsButton>
					<DsButton design="v1.2" variant="ghost" onClick={() => dismissAllToasts()}>
						Dismiss all
					</DsButton>
					<span data-testid="toast-count">{count}</span>
				</div>
			);
		};

		await page.render(
			<DsToastProvider>
				<Harness />
			</DsToastProvider>,
		);

		await expect.element(page.getByTestId('toast-count')).toHaveTextContent('0');

		await page.getByRole('button', { name: 'Show multiple toasts' }).click();

		await expect.element(page.getByTestId('toast-count')).toHaveTextContent('3');

		await page.getByRole('button', { name: 'Dismiss all' }).click();

		await expect.element(page.getByTestId('toast-count')).toHaveTextContent('0');
	});

	describe.each([
		{ name: 'desktop', width: 1280, height: 720 },
		{ name: 'mobile', width: 375, height: 667 },
		{ name: 'short viewport', width: 1280, height: 360 },
	])('long description ($name)', ({ width, height }) => {
		it('should keep the toast and close button inside the viewport', async () => {
			await page.viewport(width, height);
			await page.render(
				<DsToastProvider>
					<ToastTrigger variant="error" title="Error" description={LONG_DESCRIPTION} persistent />
				</DsToastProvider>,
			);

			await page.getByRole('button', { name: 'Show toast' }).click();

			await expect.poll(() => getPart('root')?.dataset.state).toBe('open');
			await expect.poll(() => isInViewportHeight(getPart('root'))).toBe(true);
			await expect.poll(() => isInViewportHeight(getPart('close-trigger'))).toBe(true);
		});

		it('should let the user scroll to the end of the description', async () => {
			await page.viewport(width, height);
			await page.render(
				<DsToastProvider>
					<ToastTrigger variant="error" title="Error" description={LONG_DESCRIPTION} persistent />
				</DsToastProvider>,
			);

			await page.getByRole('button', { name: 'Show toast' }).click();

			const description = page.getByText(LONG_DESCRIPTION.trim());
			await expect.element(description).toBeInTheDocument();

			await expect.poll(() => getPart('root')?.dataset.state).toBe('open');

			const el = description.element() as HTMLElement;
			const rootBottom = getPart('root')?.getBoundingClientRect().bottom ?? 0;
			expect(el.scrollHeight).toBeGreaterThan(el.clientHeight);
			expect(getComputedStyle(el).overflowY).toBe('auto');
			expect(el.getBoundingClientRect().bottom).toBeLessThanOrEqual(rootBottom);
		});

		it('should keep a toast without a title inside the viewport', async () => {
			await page.viewport(width, height);
			await page.render(
				<DsToastProvider>
					<ToastTrigger variant="error" description={LONG_DESCRIPTION} persistent />
				</DsToastProvider>,
			);

			await page.getByRole('button', { name: 'Show toast' }).click();

			await expect.poll(() => getPart('root')?.dataset.state).toBe('open');
			await expect.poll(() => isInViewportHeight(getPart('root'))).toBe(true);
			await expect.poll(() => isInViewportHeight(getPart('close-trigger'))).toBe(true);
		});
	});

	it.each([
		{ name: 'cap at 400px by default', style: undefined, expected: 400 },
		{ name: 'let consumers lower the cap', style: { maxHeight: 200 }, expected: 200 },
		{ name: 'let consumers raise the cap', style: { maxHeight: 600 }, expected: 600 },
	])('should $name', async ({ style, expected }) => {
		await page.viewport(1280, 720);
		await page.render(
			<DsToastProvider>
				<ToastTrigger variant="error" title="Error" description={LONG_DESCRIPTION} style={style} persistent />
			</DsToastProvider>,
		);

		await page.getByRole('button', { name: 'Show toast' }).click();

		await expect.poll(() => getPart('root')?.dataset.state).toBe('open');
		await expect.poll(() => getPart('root')?.getBoundingClientRect().height).toBe(expected);

		const description = getPart('description');
		expect(description?.scrollHeight).toBeGreaterThan(description?.clientHeight ?? 0);
	});

	it('should not add a scrollbar to a short description', async () => {
		await page.viewport(1280, 720);
		await page.render(
			<DsToastProvider>
				<ToastTrigger variant="info" title="Info" description="Short message." />
			</DsToastProvider>,
		);

		await page.getByRole('button', { name: 'Show toast' }).click();

		const el = page.getByText('Short message.').element() as HTMLElement;
		expect(el.scrollHeight).toBe(el.clientHeight);
	});

	describe('layout', () => {
		const rectOf = (part: string) => getPart(part)?.getBoundingClientRect() ?? new DOMRect();
		const statusIcon = () => getPart('root')?.querySelector(':scope > :not([data-part], [data-ghost])');
		const iconRect = () => statusIcon()?.getBoundingClientRect() ?? new DOMRect();

		const showToast = async (props: DsToastProps) => {
			await page.viewport(1280, 720);
			await page.render(
				<DsToastProvider>
					<ToastTrigger {...props} />
				</DsToastProvider>,
			);
			await page.getByRole('button', { name: 'Show toast' }).click();
			await waitForOpen();

			return getPart('root') as HTMLElement;
		};

		const tokenColor = (token: string) => {
			const probe = document.createElement('div');
			probe.style.backgroundColor = `var(${token})`;
			document.body.append(probe);
			const color = getComputedStyle(probe).backgroundColor;
			probe.remove();

			return color;
		};

		it.each([
			{ variant: 'info', token: '--background-info-strong', glyph: 'info' },
			{ variant: 'success', token: '--background-success-strong', glyph: 'check_circle' },
			{ variant: 'warning', token: '--background-warning-strong', glyph: 'warning' },
			{ variant: 'error', token: '--background-error', glyph: 'do_not_disturb_on' },
		] as const)(
			'renders the $variant type on its own background and glyph',
			async ({ variant, token, glyph }) => {
				const root = await showToast({ variant, title: 'Title', description: 'Message.', persistent: true });

				expect(getComputedStyle(root).backgroundColor).toBe(tokenColor(token));
				expect(statusIcon()?.textContent).toBe(glyph);
				expect(iconRect().width).toBe(16);
				expect(iconRect().height).toBe(16);
			},
		);

		it('defaults to the info type', async () => {
			const root = await showToast({ title: 'Title', description: 'Message.', persistent: true });

			expect(getComputedStyle(root).backgroundColor).toBe(tokenColor('--background-info-strong'));
		});

		it('names the toast by its title and message', async () => {
			await showToast({ variant: 'success', title: 'Saved', description: 'All good.', persistent: true });

			const status = page.getByRole('status');
			await expect.element(status).toHaveAccessibleName('Saved');
			await expect.element(status).toHaveAccessibleDescription('All good.');
		});

		describe('extended (with title)', () => {
			const props: DsToastProps = {
				variant: 'info',
				title: 'Information',
				description: 'The configuration was applied to all selected devices.',
				persistent: true,
				actions: (
					<>
						<DsButtonV3 variant="tertiary" color="light" size="small">
							Undo
						</DsButtonV3>
						<DsButtonV3 variant="secondary" color="light" size="small">
							Retry
						</DsButtonV3>
					</>
				),
			};

			it('pads 8px block and 16px inline, between 480px and 560px wide', async () => {
				const root = await showToast(props);
				const style = getComputedStyle(root);

				expect(style.paddingBlock).toBe('8px');
				expect(style.paddingInline).toBe('16px');
				expect(root.getBoundingClientRect().width).toBeGreaterThanOrEqual(480);
				expect(style.maxWidth).toBe('560px');
				expect(style.borderRadius).toBe('4px');
			});

			it('styles the title as an 18px semi-bold heading and the message as 14px body text', async () => {
				await showToast(props);
				const title = getComputedStyle(getPart('title') as HTMLElement);
				const description = getComputedStyle(getPart('description') as HTMLElement);

				expect(title.fontSize).toBe('18px');
				expect(title.fontWeight).toBe('600');
				expect(title.lineHeight).toBe('24px');
				expect(description.fontSize).toBe('14px');
				expect(description.lineHeight).toBe('20px');
			});

			it('puts icon, title and close on one row and indents the message under the title', async () => {
				const root = await showToast(props);
				const rootRect = root.getBoundingClientRect();
				const icon = iconRect();
				const title = rectOf('title');
				const close = rectOf('close-trigger');
				const description = rectOf('description');

				expect(icon.left - rootRect.left).toBeCloseTo(16, 0);
				expect(close.top - rootRect.top).toBeCloseTo(8, 0);
				expect(close.height).toBe(28);
				expect(rootRect.right - close.right).toBeCloseTo(16, 0);
				expect(icon.top + icon.height / 2).toBeCloseTo(close.top + close.height / 2, 0);
				expect(title.top + title.height / 2).toBeCloseTo(close.top + close.height / 2, 0);
				expect(title.left - icon.right).toBeCloseTo(6, 0);
				expect(close.left - title.right).toBeCloseTo(8, 0);
				expect(description.left).toBeCloseTo(title.left, 0);
				expect(description.right).toBeCloseTo(close.right, 0);
				expect(description.top - close.bottom).toBeCloseTo(6, 0);
			});

			it('right-aligns the actions 12px below the message', async () => {
				const root = await showToast(props);
				const rootRect = root.getBoundingClientRect();
				const description = rectOf('description');
				const undo = page.getByRole('button', { name: 'Undo' }).element().getBoundingClientRect();
				const retry = page.getByRole('button', { name: 'Retry' }).element().getBoundingClientRect();

				expect(undo.top - description.bottom).toBeCloseTo(12, 0);
				expect(rootRect.right - retry.right).toBeCloseTo(16, 0);
				expect(rootRect.bottom - retry.bottom).toBeCloseTo(8, 0);
				expect(retry.left - undo.right).toBeCloseTo(8, 0);
			});

			it('ends 8px below the message when there are no actions', async () => {
				const root = await showToast({ ...props, actions: undefined });

				expect(root.getBoundingClientRect().bottom - rectOf('description').bottom).toBeCloseTo(8, 0);
			});

			it('ends 8px below the title when there is no message', async () => {
				const root = await showToast({ ...props, description: undefined, actions: undefined });

				expect(root.getBoundingClientRect().bottom - rectOf('close-trigger').bottom).toBeCloseTo(8, 0);
			});

			it('puts actions 12px below the title when there is no message', async () => {
				await showToast({ ...props, description: undefined });
				const undo = page.getByRole('button', { name: 'Undo' }).element().getBoundingClientRect();

				expect(undo.top - rectOf('close-trigger').bottom).toBeCloseTo(12, 0);
			});

			it('wraps long titles instead of overflowing', async () => {
				const root = await showToast({ ...props, title: 'A very long title '.repeat(10) });

				expect(rectOf('title').right).toBeLessThanOrEqual(rectOf('close-trigger').left);
				expect(root.scrollWidth).toBe(root.clientWidth);
			});
		});

		describe('minimal (without title)', () => {
			const action = (
				<DsButtonV3 variant="secondary" color="light" size="small">
					Undo
				</DsButtonV3>
			);

			it('lays icon, message, action and close on one 44px row', async () => {
				const root = await showToast({
					variant: 'success',
					description: 'Item deleted.',
					actions: action,
					persistent: true,
				});
				const rootRect = root.getBoundingClientRect();
				const icon = iconRect();
				const description = rectOf('description');
				const undo = page.getByRole('button', { name: 'Undo' }).element().getBoundingClientRect();
				const close = rectOf('close-trigger');
				const centerOf = (rect: DOMRect) => rect.top + rect.height / 2;

				expect(rootRect.height).toBeCloseTo(44, 0);
				expect(getPart('title')).toBeNull();
				expect(description.left - icon.right).toBeCloseTo(6, 0);
				expect(undo.left - description.right).toBeCloseTo(8, 0);
				expect(close.left - undo.right).toBeCloseTo(8, 0);
				expect(rootRect.right - close.right).toBeCloseTo(16, 0);
				[icon, description, undo].forEach((rect) => expect(centerOf(rect)).toBeCloseTo(centerOf(close), 0));
			});

			it('hugs short content instead of stretching to the extended width', async () => {
				const root = await showToast({ variant: 'info', description: 'Saved.', persistent: true });

				expect(root.getBoundingClientRect().width).toBeLessThan(480);
				expect(root.getBoundingClientRect().height).toBeCloseTo(44, 0);
			});

			it('wraps a long message within the 560px max width', async () => {
				const root = await showToast({
					variant: 'info',
					description: 'A message that is much longer than one line would allow. '.repeat(4),
					persistent: true,
				});

				expect(root.getBoundingClientRect().width).toBeLessThanOrEqual(560);
				expect(root.scrollWidth).toBe(root.clientWidth);
				expect(rectOf('description').height).toBeGreaterThan(20);
			});
		});

		it('drops the minimum width on narrow screens', async () => {
			await page.viewport(320, 640);
			await page.render(
				<DsToastProvider>
					<ToastTrigger variant="info" title="Information" description="Message." persistent />
				</DsToastProvider>,
			);
			await page.getByRole('button', { name: 'Show toast' }).click();
			await waitForOpen();

			const rect = rectOf('root');
			expect(rect.left).toBeGreaterThanOrEqual(0);
			expect(rect.right).toBeLessThanOrEqual(320);
		});

		it.each(toastVariants)('keeps every %s part inside the toast', async (variant) => {
			const root = await showToast({ variant, title: 'Title', description: 'Message.', persistent: true });
			const rootRect = root.getBoundingClientRect();

			['title', 'description', 'close-trigger'].forEach((part) => {
				const rect = rectOf(part);
				expect(rect.left).toBeGreaterThanOrEqual(rootRect.left);
				expect(rect.right).toBeLessThanOrEqual(rootRect.right);
			});
		});
	});

	describe('dismissal timing', () => {
		it('auto-dismisses after the given duration and calls no onDismiss', async () => {
			const onDismiss = vi.fn();
			await page.render(
				<DsToastProvider>
					<ToastTrigger variant="info" description="Short-lived." duration={300} onDismiss={onDismiss} />
				</DsToastProvider>,
			);

			await page.getByRole('button', { name: 'Show toast' }).click();
			await expect.element(page.getByText('Short-lived.')).toBeVisible();
			await expect.element(page.getByText('Short-lived.')).not.toBeInTheDocument();
			expect(onDismiss).not.toHaveBeenCalled();
		});

		it('keeps a persistent toast open past the default duration', async () => {
			vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'Date'] });

			try {
				await page.render(
					<DsToastProvider>
						<ToastTrigger variant="info" description="Stays." persistent />
					</DsToastProvider>,
				);
				await page.getByRole('button', { name: 'Show toast' }).click();
				await expect.element(page.getByText('Stays.')).toBeVisible();

				await vi.advanceTimersByTimeAsync(10_000);

				await expect.element(page.getByText('Stays.')).toBeVisible();
			} finally {
				vi.useRealTimers();
			}
		});
	});

	describe('keyboard', () => {
		it('tabs from the toast through the close button to the actions in the extended layout', async () => {
			await page.render(
				<DsToastProvider>
					<ToastWithActions />
				</DsToastProvider>,
			);
			await page.getByRole('button', { name: 'Show toast' }).click();
			await expect.poll(() => getPart('root')?.dataset.state).toBe('open');

			await userEvent.tab();
			await expect.element(page.getByRole('status')).toHaveFocus();
			await userEvent.tab();
			await expect.element(page.getByRole('button', { name: 'Dismiss notification' })).toHaveFocus();
			await userEvent.tab();
			await expect.element(page.getByRole('button', { name: 'Cancel' })).toHaveFocus();
			await userEvent.tab();
			await expect.element(page.getByRole('button', { name: 'Retry' })).toHaveFocus();
		});

		it('tabs from the toast through the inline action to the close button in the minimal layout', async () => {
			await page.render(
				<DsToastProvider>
					<ToastTrigger
						variant="success"
						description="Item deleted."
						persistent
						actions={
							<DsButtonV3 variant="secondary" color="light" size="small">
								Undo
							</DsButtonV3>
						}
					/>
				</DsToastProvider>,
			);
			await page.getByRole('button', { name: 'Show toast' }).click();
			await waitForOpen();

			await userEvent.tab();
			await expect.element(page.getByRole('status')).toHaveFocus();
			await userEvent.tab();
			await expect.element(page.getByRole('button', { name: 'Undo' })).toHaveFocus();
			await userEvent.tab();
			await expect.element(page.getByRole('button', { name: 'Dismiss notification' })).toHaveFocus();
		});

		it.each(['{Enter}', ' '])('runs an action with %s', async (key) => {
			const onRetry = vi.fn();
			await page.render(
				<DsToastProvider>
					<ToastWithActions onRetry={onRetry} />
				</DsToastProvider>,
			);
			await page.getByRole('button', { name: 'Show toast' }).click();

			const retry = page.getByRole('button', { name: 'Retry' });
			await expect.element(retry).toBeVisible();
			(retry.element() as HTMLElement).focus();
			await userEvent.keyboard(key);

			expect(onRetry).toHaveBeenCalledOnce();
			await expect.element(page.getByText('File upload failed')).not.toBeInTheDocument();
		});
	});
});
