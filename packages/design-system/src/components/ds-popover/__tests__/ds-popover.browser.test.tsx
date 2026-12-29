import { createRef, useRef, useState, type ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { DsDrawer } from '../../ds-drawer';
import { DsTooltip } from '../../ds-tooltip';
import { DsPopover } from '../ds-popover';
import type { DsPopoverRootProps } from '../ds-popover.types';
import styles from '../ds-popover.stories.module.scss';
import { modalContainers } from '../../../../vitest/modal-containers';

const PLACEHOLDER_IMAGE = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';

type ExampleProps = Pick<
	DsPopoverRootProps,
	'open' | 'defaultOpen' | 'onOpenChange' | 'side' | 'align' | 'modal'
>;

const Example = (props: ExampleProps) => (
	<DsPopover.Root {...props}>
		<DsPopover.Trigger>
			<button type="button">Open details</button>
		</DsPopover.Trigger>
		<DsPopover.Panel>
			<DsPopover.Header>Device details</DsPopover.Header>
			<DsPopover.Content>
				<DsPopover.ContentItem headline="Status">Edge router is online.</DsPopover.ContentItem>
			</DsPopover.Content>
		</DsPopover.Panel>
	</DsPopover.Root>
);

// Ark wires the panel as role="dialog" labelled by DsPopover.Header (the Title).
const getPanel = () => page.getByRole('dialog', { name: /device details/i });
const getTrigger = () => page.getByRole('button', { name: /open details/i });

describe('DsPopover', () => {
	it('opens on trigger click and reveals the panel content', async () => {
		await page.render(<Example />);

		await expect.element(page.getByText(/edge router is online/i)).not.toBeInTheDocument();

		await getTrigger().click();

		await expect.element(getPanel()).toBeVisible();
		await expect.element(getPanel().getByText(/edge router is online/i)).toBeVisible();
	});

	it('fires onOpenChange with true on open and false on close', async () => {
		const onOpenChange = vi.fn();
		await page.render(<Example onOpenChange={onOpenChange} />);

		await getTrigger().click();
		expect(onOpenChange).toHaveBeenCalledWith(true);

		await getTrigger().click();
		expect(onOpenChange).toHaveBeenLastCalledWith(false);
	});

	it('closes on Escape', async () => {
		await page.render(<Example />);

		await getTrigger().click();
		await expect.element(getPanel()).toBeVisible();

		await userEvent.keyboard('{Escape}');

		await expect.element(page.getByText(/edge router is online/i)).not.toBeInTheDocument();
	});

	it('closes when clicking outside the panel', async () => {
		await page.render(
			<div>
				<button type="button">Outside</button>
				<Example />
			</div>,
		);

		await getTrigger().click();
		await expect.element(getPanel()).toBeVisible();

		await page.getByRole('button', { name: 'Outside' }).click();

		await expect.element(page.getByText(/edge router is online/i)).not.toBeInTheDocument();
	});

	it('respects the controlled open prop', async () => {
		const onOpenChange = vi.fn();
		const { rerender } = await page.render(<Example open={false} onOpenChange={onOpenChange} />);

		// Controlled: parent ignores the request, so the trigger cannot self-open the panel.
		await getTrigger().click();
		expect(onOpenChange).toHaveBeenCalledWith(true);
		await expect.element(page.getByText(/edge router is online/i)).not.toBeInTheDocument();

		await rerender(<Example open onOpenChange={onOpenChange} />);
		await expect.element(getPanel()).toBeVisible();
	});
});

describe('DsPopover placement and sizing', () => {
	it('applies the default panel width', async () => {
		await page.render(<Example defaultOpen />);

		await expect.element(getPanel()).toHaveStyle({ width: '400px' });
	});

	it('applies a custom panel width', async () => {
		await page.render(
			<DsPopover.Root defaultOpen>
				<DsPopover.Trigger>
					<button type="button">Open</button>
				</DsPopover.Trigger>
				<DsPopover.Panel width={520}>
					<DsPopover.Header>Sized panel</DsPopover.Header>
					<DsPopover.Content>
						<DsPopover.ContentItem>Body</DsPopover.ContentItem>
					</DsPopover.Content>
				</DsPopover.Panel>
			</DsPopover.Root>,
		);

		await expect.element(page.getByRole('dialog', { name: /sized panel/i })).toHaveStyle({ width: '520px' });
	});
});

describe('DsPopover stacking', () => {
	const setPopoverZIndex = (value: string) =>
		document.documentElement.style.setProperty('--z-index-popover', value);
	const resetPopoverZIndex = () => document.documentElement.style.removeProperty('--z-index-popover');

	it('stacks the panel at z-index 1000 by default', async () => {
		await page.render(<Example defaultOpen />);

		await expect.element(getPanel()).toBeVisible();
		expect(getComputedStyle(getPanel().element()).zIndex).toBe('1000');
	});

	it('stacks the panel at --z-index-popover when set on :root', async () => {
		setPopoverZIndex('1234');

		try {
			await page.render(<Example defaultOpen />);

			await expect.element(getPanel()).toBeVisible();
			expect(getComputedStyle(getPanel().element()).zIndex).toBe('1234');
		} finally {
			resetPopoverZIndex();
		}
	});

	it('is the hit target over an open DsDrawer when --z-index-popover is above the drawer', async () => {
		setPopoverZIndex('1210');

		try {
			await page.render(
				<DsDrawer open onOpenChange={() => {}} columns={12}>
					<DsDrawer.Body>
						<Example />
					</DsDrawer.Body>
				</DsDrawer>,
			);

			await getTrigger().click();
			await expect.element(getPanel()).toBeVisible();

			const { left, top, width, height } = getPanel().element().getBoundingClientRect();
			const hit = document.elementFromPoint(left + width / 2, top + height / 2);

			expect(getPanel().element().contains(hit)).toBe(true);
		} finally {
			resetPopoverZIndex();
		}
	});
});

describe('DsPopover content composition', () => {
	it('renders the header icon and exposes the title as the accessible name', async () => {
		await page.render(
			<DsPopover.Root defaultOpen>
				<DsPopover.Trigger>
					<button type="button">Open</button>
				</DsPopover.Trigger>
				<DsPopover.Panel>
					<DsPopover.Header icon={<img alt="severity high" src={PLACEHOLDER_IMAGE} />}>
						Incident summary
					</DsPopover.Header>
					<DsPopover.Content>
						<DsPopover.ContentItem>Body</DsPopover.ContentItem>
					</DsPopover.Content>
				</DsPopover.Panel>
			</DsPopover.Root>,
		);

		const panel = page.getByRole('dialog', { name: /incident summary/i });
		await expect.element(panel).toBeVisible();
		await expect.element(panel.getByRole('img', { name: /severity high/i })).toBeVisible();
	});

	it('renders every content item, including raw text children', async () => {
		await page.render(
			<DsPopover.Root defaultOpen>
				<DsPopover.Trigger>
					<button type="button">Open</button>
				</DsPopover.Trigger>
				<DsPopover.Panel>
					<DsPopover.Header>Items</DsPopover.Header>
					<DsPopover.Content>
						<DsPopover.ContentItem>One</DsPopover.ContentItem>
						<DsPopover.ContentItem>Two</DsPopover.ContentItem>
						<DsPopover.ContentItem>Three</DsPopover.ContentItem>
					</DsPopover.Content>
				</DsPopover.Panel>
			</DsPopover.Root>,
		);

		const panel = page.getByRole('dialog', { name: /items/i });
		await expect.element(panel.getByText('One')).toBeVisible();
		await expect.element(panel.getByText('Two')).toBeVisible();
		await expect.element(panel.getByText('Three')).toBeVisible();
	});

	it('renders ContentItem status, headline, and body', async () => {
		await page.render(
			<DsPopover.Root defaultOpen>
				<DsPopover.Trigger>
					<button type="button">Open</button>
				</DsPopover.Trigger>
				<DsPopover.Panel>
					<DsPopover.Header>Details</DsPopover.Header>
					<DsPopover.Content>
						<DsPopover.ContentItem status={<span>Active</span>} headline="Last version 2.3.4">
							Releases a physical lock.
						</DsPopover.ContentItem>
						<DsPopover.ContentItem>
							<img alt="map preview" src={PLACEHOLDER_IMAGE} />
						</DsPopover.ContentItem>
					</DsPopover.Content>
				</DsPopover.Panel>
			</DsPopover.Root>,
		);

		const panel = page.getByRole('dialog', { name: /details/i });
		await expect.element(panel.getByText('Active')).toBeVisible();
		await expect.element(panel.getByText(/last version 2\.3\.4/i)).toBeVisible();
		await expect.element(panel.getByText(/releases a physical lock/i)).toBeVisible();
		await expect.element(panel.getByRole('img', { name: /map preview/i })).toBeVisible();
	});

	it('keeps footer actions interactive', async () => {
		const onConfirm = vi.fn();
		await page.render(
			<DsPopover.Root defaultOpen>
				<DsPopover.Trigger>
					<button type="button">Open</button>
				</DsPopover.Trigger>
				<DsPopover.Panel>
					<DsPopover.Header>Footer demo</DsPopover.Header>
					<DsPopover.Content>
						<DsPopover.ContentItem>Body</DsPopover.ContentItem>
					</DsPopover.Content>
					<DsPopover.Footer>
						<button type="button" onClick={onConfirm}>
							Confirm
						</button>
					</DsPopover.Footer>
				</DsPopover.Panel>
			</DsPopover.Root>,
		);

		await page.getByRole('button', { name: /confirm/i }).click();
		expect(onConfirm).toHaveBeenCalledOnce();
	});
});

describe('DsPopover legacy call form', () => {
	// The deprecated single-element API must keep working (non-breaking).
	it('opens on click, closes on outside click, and reopens', async () => {
		await page.render(
			<div>
				<button type="button">Outside</button>
				<DsPopover trigger={<button type="button">Open popover</button>}>
					<DsPopover.Header>Legacy details</DsPopover.Header>
					<DsPopover.Content>
						<DsPopover.ContentItem>ID: 123456, Dallas, USA</DsPopover.ContentItem>
					</DsPopover.Content>
				</DsPopover>
			</div>,
		);

		const panel = page.getByRole('dialog', { name: /legacy details/i });
		const trigger = page.getByRole('button', { name: /open popover/i });

		await expect.element(page.getByText(/dallas/i)).not.toBeInTheDocument();

		await trigger.click();
		await expect.element(panel).toBeVisible();
		await expect.element(panel.getByText(/dallas/i)).toBeVisible();

		await page.getByRole('button', { name: 'Outside' }).click();
		await expect.element(page.getByText(/dallas/i)).not.toBeInTheDocument();

		await trigger.click();
		await expect.element(panel).toBeVisible();
	});
});

const OPEN_DELAY = 300;
// A real pointer crosses the gutter in a few milliseconds; Playwright's hover
// actionability checks take much longer, so the test window is generous.
const CLOSE_DELAY = 800;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Synthetic pointer entry, so the touch guard can be exercised without a touch device.
const pointerEnterTrigger = (pointerType: 'mouse' | 'touch') =>
	getTrigger()
		.element()
		.dispatchEvent(new PointerEvent('pointerover', { pointerType, bubbles: true }));

type HoverExampleProps = Pick<DsPopoverRootProps, 'open' | 'onOpenChange' | 'openDelay' | 'closeDelay'>;

const HoverExample = (props: HoverExampleProps) => (
	<DsPopover.Root openOn="hover" openDelay={OPEN_DELAY} closeDelay={CLOSE_DELAY} side="right" {...props}>
		<DsPopover.Trigger>
			<button type="button">Open details</button>
		</DsPopover.Trigger>
		<DsPopover.Panel width={200}>
			<DsPopover.Header>Device details</DsPopover.Header>
			<DsPopover.Content>
				<DsPopover.ContentItem>
					<a href="#status">Edge router is online.</a>
				</DsPopover.ContentItem>
			</DsPopover.Content>
		</DsPopover.Panel>
	</DsPopover.Root>
);

const renderHoverExample = async (props?: HoverExampleProps) => {
	await page.render(<HoverExample {...props} />);
	// The physical cursor may still be parked on the trigger from a previous test.
	await getTrigger().unhover();
};

describe('DsPopover openOn="hover"', () => {
	it('opens after the open delay, not immediately', async () => {
		await renderHoverExample();

		await getTrigger().hover();
		await expect.element(page.getByText(/edge router is online/i)).not.toBeInTheDocument();

		await expect.element(getPanel()).toBeVisible();
	});

	it('keeps the panel open while the pointer travels from the trigger onto it', async () => {
		await renderHoverExample();

		await getTrigger().hover();
		await expect.element(getPanel()).toBeVisible();

		// Move from the trigger across the gutter onto the panel. `unhover()` after
		// open parks the pointer on <body>; Playwright's later hover then scrolls
		// the portaled dialog and loses the race to the close timer.
		await getPanel().hover();

		// Well past the close delay: entering the panel must have cancelled the pending close.
		await wait(CLOSE_DELAY + OPEN_DELAY);
		await expect.element(getPanel()).toBeVisible();
		await expect.element(getPanel().getByRole('link', { name: /edge router is online/i })).toBeVisible();
	});

	it('closes after the close delay once the pointer leaves the panel', async () => {
		await renderHoverExample();

		await getTrigger().hover();
		await expect.element(getPanel()).toBeVisible();

		await getPanel().hover();
		await getPanel().unhover();

		await expect.element(page.getByText(/edge router is online/i)).not.toBeInTheDocument();
	});

	it('still opens and closes on click', async () => {
		await renderHoverExample();

		// Click resolves immediately — it must not wait for, or be swallowed by, hover intent.
		await getTrigger().click();
		await expect.element(getPanel()).toBeVisible();

		await getTrigger().click();
		await expect.element(page.getByText(/edge router is online/i)).not.toBeInTheDocument();
	});

	it('keeps a hover-opened panel open when the trigger is clicked', async () => {
		await renderHoverExample();

		await getTrigger().hover();
		await expect.element(getPanel()).toBeVisible();

		await getTrigger().click();
		await wait(OPEN_DELAY);

		await expect.element(getPanel()).toBeVisible();
	});

	it('keeps a click-opened panel open after the pointer leaves', async () => {
		await renderHoverExample();

		await getTrigger().click();
		await expect.element(getPanel()).toBeVisible();

		await getTrigger().unhover();
		await wait(CLOSE_DELAY + OPEN_DELAY);

		await expect.element(getPanel()).toBeVisible();
	});

	it('closes a hover-opened panel once the pointer leaves the trigger', async () => {
		await renderHoverExample();

		await getTrigger().hover();
		await expect.element(getPanel()).toBeVisible();

		await getTrigger().unhover();

		await expect.element(page.getByText(/edge router is online/i)).not.toBeInTheDocument();
	});

	it('keeps a pinned panel open when the pointer enters and leaves it', async () => {
		await renderHoverExample();

		await getTrigger().hover();
		await expect.element(getPanel()).toBeVisible();
		await getTrigger().click();

		await getPanel().hover();
		await getPanel().unhover();
		await wait(CLOSE_DELAY + OPEN_DELAY);

		await expect.element(getPanel()).toBeVisible();
	});

	it('closes a pinned panel on a second trigger click', async () => {
		await renderHoverExample();

		await getTrigger().hover();
		await expect.element(getPanel()).toBeVisible();

		await getTrigger().click();
		await getTrigger().click();

		await expect.element(page.getByText(/edge router is online/i)).not.toBeInTheDocument();
	});

	it('does not carry a pin over to the next hover-opened session', async () => {
		await renderHoverExample();

		await getTrigger().click();
		await expect.element(getPanel()).toBeVisible();
		await userEvent.keyboard('{Escape}');
		await expect.element(page.getByText(/edge router is online/i)).not.toBeInTheDocument();

		await getTrigger().unhover();
		await getTrigger().hover();
		await expect.element(getPanel()).toBeVisible();
		await getTrigger().unhover();

		await expect.element(page.getByText(/edge router is online/i)).not.toBeInTheDocument();
	});

	it('stays closed after a quick open-close click pair, before the hover delay elapses', async () => {
		await renderHoverExample();

		// The pointer enters and schedules a hover open; clicking must drop that pending open.
		await getTrigger().click();
		await getTrigger().click();
		await wait(OPEN_DELAY * 2);

		await expect.element(page.getByText(/edge router is online/i)).not.toBeInTheDocument();
	});

	it('ignores touch pointers so a tap stays a plain click', async () => {
		await renderHoverExample();

		pointerEnterTrigger('touch');

		await wait(OPEN_DELAY * 2);
		await expect.element(page.getByText(/edge router is online/i)).not.toBeInTheDocument();

		// The same synthetic path with a mouse pointer does open it — the guard is on
		// `pointerType`, not on the test's events failing to reach the handler at all.
		pointerEnterTrigger('mouse');
		await expect.element(getPanel()).toBeVisible();
	});

	it('still closes on Escape', async () => {
		await renderHoverExample();

		await getTrigger().hover();
		await expect.element(getPanel()).toBeVisible();

		await userEvent.keyboard('{Escape}');

		await expect.element(page.getByText(/edge router is online/i)).not.toBeInTheDocument();
	});

	it('lets a controlled open prop win over hover intent', async () => {
		const onOpenChange = vi.fn();
		await renderHoverExample({ open: false, onOpenChange });

		await getTrigger().hover();

		// Hover reports intent, but the parent owns the state and said no.
		await vi.waitFor(() => expect(onOpenChange).toHaveBeenCalledWith(true));
		await expect.element(page.getByText(/edge router is online/i)).not.toBeInTheDocument();
	});
});

const FocusExample = ({ openDelay = 100 }: { openDelay?: number }) => (
	<div>
		<input aria-label="Elsewhere" />
		<DsPopover.Root openOn="hover" openDelay={openDelay} closeDelay={200} side="right">
			<DsPopover.Trigger>
				<button type="button">Open details</button>
			</DsPopover.Trigger>
			<DsPopover.Panel width={200}>
				<DsPopover.Header>Device details</DsPopover.Header>
				<DsPopover.Content>
					<DsPopover.ContentItem>
						<a href="#status">Edge router is online.</a>
					</DsPopover.ContentItem>
				</DsPopover.Content>
			</DsPopover.Panel>
		</DsPopover.Root>
	</div>
);

const getElsewhere = () => page.getByRole('textbox', { name: 'Elsewhere' });
const panelText = () => page.getByText(/edge router is online/i);

describe('DsPopover openOn="hover" focus behavior', () => {
	it('does not pull focus into the panel when hover opens it', async () => {
		await page.render(<FocusExample />);
		await getTrigger().unhover();
		await getElsewhere().click();

		await getTrigger().hover();
		await expect.element(panelText()).toBeVisible();
		await wait(200);

		expect(document.activeElement?.getAttribute('aria-label')).toBe('Elsewhere');
	});

	it('does not steal focus back to the trigger when hover closes it', async () => {
		await page.render(<FocusExample />);
		await getTrigger().unhover();
		await getElsewhere().click();

		await getTrigger().hover();
		await expect.element(panelText()).toBeVisible();

		// "Hover away" — move the pointer off the trigger, as in the reported repro.
		await getTrigger().unhover();
		await expect.element(panelText()).not.toBeInTheDocument();
		await wait(300);

		// Ark restores focus to the trigger on close; under hover the user never
		// asked for it, so their focus must stay where it was.
		expect(document.activeElement?.getAttribute('aria-label')).toBe('Elsewhere');
	});

	it('opens when the trigger is reached by keyboard tab', async () => {
		await page.render(<FocusExample />);
		await getTrigger().unhover();

		await getElsewhere().click();
		await expect.element(panelText()).not.toBeInTheDocument();

		// Tab from the input onto the trigger.
		await userEvent.keyboard('{Tab}');
		await expect.element(panelText()).toBeVisible();
	});

	it('does not open from the focus a mouse click puts on the trigger', async () => {
		const openDelay = 200;

		await page.render(<FocusExample openDelay={openDelay} />);
		await getTrigger().unhover();

		const trigger = getTrigger().element() as HTMLElement;

		// locator.click() waits longer than openDelay, so the hover timer fires while the
		// panel is still open and the race disappears. These are the same events, back to back.
		trigger.dispatchEvent(new PointerEvent('pointerover', { bubbles: true, pointerType: 'mouse' }));
		trigger.click();
		await expect.element(panelText()).toBeVisible();
		trigger.click();
		await expect.element(panelText()).not.toBeInTheDocument();

		await wait(openDelay + 100);
		await expect.element(panelText()).not.toBeInTheDocument();
	});

	it('leaves focus on the trigger when Escape closes a tab-opened panel', async () => {
		await page.render(<FocusExample />);
		await getTrigger().unhover();
		await getElsewhere().click();

		await userEvent.keyboard('{Tab}');
		await expect.element(panelText()).toBeVisible();

		await userEvent.keyboard('{Escape}');
		await expect.element(panelText()).not.toBeInTheDocument();
		await wait(300);

		expect(document.activeElement?.textContent).toBe('Open details');
	});

	it('returns focus to the trigger when Escape closes a panel the user tabbed into', async () => {
		await page.render(<FocusExample />);
		await getTrigger().unhover();
		await getElsewhere().click();

		await userEvent.keyboard('{Tab}');
		await expect.element(panelText()).toBeVisible();

		// Tab again — Ark proxies this into the portalled panel.
		await userEvent.keyboard('{Tab}');
		await wait(200);

		await userEvent.keyboard('{Escape}');
		await expect.element(panelText()).not.toBeInTheDocument();
		await wait(300);

		// Focus was genuinely inside the panel, so it must not be stranded on <body>.
		expect(document.activeElement?.textContent).toBe('Open details');
	});
});

describe('DsPopover.Anchor', () => {
	it('stays open when clicking non-trigger content inside the anchor, and closes on a true outside click', async () => {
		await page.render(
			<div>
				<button type="button">Outside</button>
				<DsPopover.Root>
					<DsPopover.Anchor>
						<div>
							<span>Anchor label</span>
							<DsPopover.Trigger>
								<button type="button">Open details</button>
							</DsPopover.Trigger>
						</div>
					</DsPopover.Anchor>
					<DsPopover.Panel>
						<DsPopover.Header>Device details</DsPopover.Header>
						<DsPopover.Content>
							<DsPopover.ContentItem>Edge router is online.</DsPopover.ContentItem>
						</DsPopover.Content>
					</DsPopover.Panel>
				</DsPopover.Root>
			</div>,
		);

		await getTrigger().click();
		await expect.element(getPanel()).toBeVisible();

		await page.getByText('Anchor label').click();
		await expect.element(getPanel()).toBeVisible();

		await page.getByRole('button', { name: 'Outside' }).click();
		await expect.element(page.getByText(/edge router is online/i)).not.toBeInTheDocument();
	});
});

describe('DsPopover matchAnchorWidth', () => {
	it('sizes the panel to the anchor instead of the default 400px', async () => {
		await page.render(
			<DsPopover.Root matchAnchorWidth align="start">
				<DsPopover.Anchor>
					<div className={styles.anchorField}>
						<DsPopover.Trigger>
							<button type="button">Open</button>
						</DsPopover.Trigger>
					</div>
				</DsPopover.Anchor>
				<DsPopover.Panel>
					<DsPopover.Header>Matched width</DsPopover.Header>
					<DsPopover.Content>
						<DsPopover.ContentItem>Body</DsPopover.ContentItem>
					</DsPopover.Content>
				</DsPopover.Panel>
			</DsPopover.Root>,
		);

		await page.getByRole('button', { name: /^open$/i }).click();

		const panel = page.getByRole('dialog', { name: /matched width/i });
		await expect.element(panel).toBeVisible();

		await expect
			.poll(() => {
				const panelNode = panel.element();

				return panelNode instanceof HTMLElement ? panelNode.offsetWidth : 0;
			})
			.toBe(320);
	});
});

describe('DsPopover focus', () => {
	it('focuses the first control in the panel on open by default', async () => {
		await page.render(
			<DsPopover.Root>
				<DsPopover.Trigger>
					<button type="button">Open</button>
				</DsPopover.Trigger>
				<DsPopover.Panel>
					<DsPopover.Header>Focus demo</DsPopover.Header>
					<DsPopover.Content>
						<DsPopover.ContentItem>
							<button type="button">First action</button>
						</DsPopover.ContentItem>
					</DsPopover.Content>
				</DsPopover.Panel>
			</DsPopover.Root>,
		);

		await page.getByRole('button', { name: /^open$/i }).click();
		await expect.element(page.getByRole('button', { name: /first action/i })).toHaveFocus();
	});

	it('keeps focus on the trigger when onOpenAutoFocus calls preventDefault', async () => {
		const onOpenAutoFocus = vi.fn((event: Event) => event.preventDefault());

		await page.render(
			<DsPopover.Root onOpenAutoFocus={onOpenAutoFocus}>
				<DsPopover.Trigger>
					<button type="button">Open details</button>
				</DsPopover.Trigger>
				<DsPopover.Panel>
					<DsPopover.Header>Device details</DsPopover.Header>
					<DsPopover.Content>
						<DsPopover.ContentItem>
							<button type="button">First action</button>
						</DsPopover.ContentItem>
					</DsPopover.Content>
				</DsPopover.Panel>
			</DsPopover.Root>,
		);

		await getTrigger().click();
		await expect.element(getPanel()).toBeVisible();
		expect(onOpenAutoFocus).toHaveBeenCalled();
		await expect.element(getTrigger()).toHaveFocus();
		await expect.element(page.getByRole('button', { name: /first action/i })).not.toHaveFocus();
	});

	it('moves focus to a consumer node when onCloseAutoFocus calls preventDefault', async () => {
		const CloseFocusExample = () => {
			const returnRef = useRef<HTMLButtonElement>(null);

			return (
				<div>
					<button ref={returnRef} type="button">
						Return here
					</button>
					<DsPopover.Root
						defaultOpen
						onCloseAutoFocus={(event) => {
							event.preventDefault();
							returnRef.current?.focus();
						}}
					>
						<DsPopover.Trigger>
							<button type="button">Open details</button>
						</DsPopover.Trigger>
						<DsPopover.Panel>
							<DsPopover.Header>Device details</DsPopover.Header>
							<DsPopover.Content>
								<DsPopover.ContentItem>Edge router is online.</DsPopover.ContentItem>
							</DsPopover.Content>
						</DsPopover.Panel>
					</DsPopover.Root>
				</div>
			);
		};

		await page.render(<CloseFocusExample />);
		await expect.element(getPanel()).toBeVisible();

		// defaultOpen does not move focus. Escape is delivered to the focused node.
		(getPanel().element() as HTMLElement).focus();
		await userEvent.keyboard('{Escape}');

		await expect.element(page.getByText(/edge router is online/i)).not.toBeInTheDocument();
		await expect.element(page.getByRole('button', { name: /return here/i })).toHaveFocus();
	});

	it('moves focus to a consumer node when restoreFocus is false and onCloseAutoFocus calls preventDefault', async () => {
		const onCloseAutoFocus = vi.fn();

		const CloseFocusExample = () => {
			const returnRef = useRef<HTMLButtonElement>(null);

			return (
				<div>
					<button ref={returnRef} type="button">
						Return here
					</button>
					<DsPopover.Root
						defaultOpen
						restoreFocus={false}
						onCloseAutoFocus={(event) => {
							event.preventDefault();
							returnRef.current?.focus();
							onCloseAutoFocus(event);
						}}
					>
						<DsPopover.Trigger>
							<button type="button">Open details</button>
						</DsPopover.Trigger>
						<DsPopover.Panel>
							<DsPopover.Header>Device details</DsPopover.Header>
							<DsPopover.Content>
								<DsPopover.ContentItem>Edge router is online.</DsPopover.ContentItem>
							</DsPopover.Content>
						</DsPopover.Panel>
					</DsPopover.Root>
				</div>
			);
		};

		await page.render(<CloseFocusExample />);
		await expect.element(getPanel()).toBeVisible();

		// defaultOpen does not move focus. Escape is delivered to the focused node.
		(getPanel().element() as HTMLElement).focus();
		await userEvent.keyboard('{Escape}');

		await expect.element(page.getByText(/edge router is online/i)).not.toBeInTheDocument();
		expect(onCloseAutoFocus).toHaveBeenCalled();
		await expect.element(page.getByRole('button', { name: /return here/i })).toHaveFocus();
		await expect.element(getTrigger()).not.toHaveFocus();
		expect(document.activeElement).not.toBe(document.body);
	});
});

describe('DsPopover.Panel id', () => {
	it('forwards id onto the dialog', async () => {
		await page.render(
			<DsPopover.Root defaultOpen>
				<DsPopover.Trigger>
					<button type="button" aria-controls="device-panel">
						Open
					</button>
				</DsPopover.Trigger>
				<DsPopover.Panel id="device-panel">
					<DsPopover.Header>Sized panel</DsPopover.Header>
					<DsPopover.Content>
						<DsPopover.ContentItem>Body</DsPopover.ContentItem>
					</DsPopover.Content>
				</DsPopover.Panel>
			</DsPopover.Root>,
		);

		await expect
			.element(page.getByRole('dialog', { name: /sized panel/i }))
			.toHaveAttribute('id', 'device-panel');
	});
});

describe('DsPopover accessible name', () => {
	const NamedPanel = ({ headers }: { headers: number }) => (
		<DsPopover.Root>
			<DsPopover.Trigger>
				<button type="button">Open</button>
			</DsPopover.Trigger>
			<DsPopover.Panel aria-label="Quick info">
				{Array.from({ length: headers }, (_, i) => (
					<DsPopover.Header key={i}>Device details</DsPopover.Header>
				))}
				<DsPopover.Content>
					<DsPopover.ContentItem>Edge router is online.</DsPopover.ContentItem>
				</DsPopover.Content>
			</DsPopover.Panel>
		</DsPopover.Root>
	);

	it('keeps the header name while any header is rendered, and falls back to aria-label without one', async () => {
		const { rerender } = await page.render(<NamedPanel headers={2} />);
		await page.getByRole('button', { name: 'Open' }).click();
		await expect.element(page.getByRole('dialog', { name: 'Device details' })).toBeVisible();

		await rerender(<NamedPanel headers={1} />);
		await expect.element(page.getByRole('dialog', { name: 'Device details' })).toBeVisible();

		await rerender(<NamedPanel headers={0} />);
		await expect.element(page.getByRole('dialog', { name: 'Quick info' })).toBeVisible();
	});
});

type CompositionProps = Pick<DsPopoverRootProps, 'defaultOpen' | 'onOpenChange'> & {
	onTooltipOpenChange?: (open: boolean) => void;
};

const PanelBody = () => (
	<DsPopover.Panel width={200}>
		<DsPopover.Header>Device details</DsPopover.Header>
		<DsPopover.Content>
			<DsPopover.ContentItem>Edge router is online.</DsPopover.ContentItem>
		</DsPopover.Content>
	</DsPopover.Panel>
);

const TooltipAroundTrigger = ({ onTooltipOpenChange, ...props }: CompositionProps) => (
	<DsPopover.Root {...props}>
		<DsTooltip content="Preview" onOpenChange={onTooltipOpenChange}>
			<DsPopover.Trigger>
				<button type="button">Open details</button>
			</DsPopover.Trigger>
		</DsTooltip>
		<PanelBody />
	</DsPopover.Root>
);

const TooltipInsideTrigger = ({ onTooltipOpenChange, ...props }: CompositionProps) => (
	<DsPopover.Root {...props}>
		<DsPopover.Trigger>
			<DsTooltip content="Preview" onOpenChange={onTooltipOpenChange}>
				<button type="button">Open details</button>
			</DsTooltip>
		</DsPopover.Trigger>
		<PanelBody />
	</DsPopover.Root>
);

const expectPanelBelowTrigger = () =>
	expect
		.poll(() => {
			const trigger = getTrigger().element().getBoundingClientRect();
			const panel = getPanel().element().getBoundingClientRect();

			// Default side is bottom with an 8px gutter; a panel with no reference element sits at the viewport origin.
			return Math.round(panel.top - trigger.bottom);
		})
		.toBe(8);

// The WithTooltip story recipe: the tooltip is disabled while the panel is open.
const TooltipDisabledWhileOpen = () => {
	const [open, setOpen] = useState(false);

	return (
		<div>
			<button type="button">Outside</button>
			<DsPopover.Root onOpenChange={setOpen}>
				<DsPopover.Trigger>
					<DsTooltip content="Preview" disabled={open}>
						<button type="button">Open details</button>
					</DsTooltip>
				</DsPopover.Trigger>
				<PanelBody />
			</DsPopover.Root>
		</div>
	);
};

describe('DsPopover with a tooltip disabled while open', () => {
	it('shows the tooltip on the first hover after the panel closes', async () => {
		await page.render(<TooltipDisabledWhileOpen />);

		await getTrigger().hover();
		await expect.element(page.getByRole('tooltip', { name: 'Preview' })).toBeVisible();

		await getTrigger().click();
		await expect.element(getPanel()).toBeVisible();

		// The pointer leaves the trigger while the tooltip is disabled.
		await page.getByRole('button', { name: 'Outside' }).click();
		await expect.element(page.getByText(/edge router is online/i)).not.toBeInTheDocument();

		await getTrigger().hover();
		await expect.element(page.getByRole('tooltip', { name: 'Preview' })).toBeVisible();
	});
});

describe.each([
	['DsTooltip > DsPopover.Trigger', TooltipAroundTrigger],
	['DsPopover.Trigger > DsTooltip', TooltipInsideTrigger],
])('DsPopover composed with DsTooltip (%s)', (_, Composition) => {
	it('shows the tooltip on hover and swaps it for the panel on click', async () => {
		const onTooltipOpenChange = vi.fn<(open: boolean) => void>();
		// A pointer leave and re-entry (e.g. layout shifting under the resting pointer) re-shows the tooltip, so check it at the swap.
		const onOpenChange = vi.fn(() => ({ tooltipOpen: onTooltipOpenChange.mock.lastCall?.[0] }));

		await page.render(<Composition onOpenChange={onOpenChange} onTooltipOpenChange={onTooltipOpenChange} />);

		await getTrigger().hover();
		await expect.element(page.getByRole('tooltip', { name: 'Preview' })).toBeVisible();
		expect(onTooltipOpenChange).toHaveBeenCalledWith(true);

		await getTrigger().click();

		await expect.element(getPanel()).toBeVisible();
		expect(onOpenChange.mock.calls).toEqual([[true]]);
		expect(onOpenChange).toHaveReturnedWith({ tooltipOpen: false });
		await expect.element(getTrigger()).toHaveAttribute('aria-haspopup', 'dialog');
		await expect.element(getTrigger()).toHaveAttribute('data-state', 'open');
	});

	it('closes on a second trigger click and positions the panel against the trigger', async () => {
		const onOpenChange = vi.fn();
		await page.render(<Composition onOpenChange={onOpenChange} />);

		await getTrigger().click();
		await expect.element(getPanel()).toBeVisible();
		await expectPanelBelowTrigger();

		// The trigger must stay excluded from outside-click dismissal, or this click closes then reopens.
		await getTrigger().click();

		await expect.element(page.getByText(/edge router is online/i)).not.toBeInTheDocument();
		expect(onOpenChange.mock.calls).toEqual([[true], [false]]);
	});

	it('positions and dismisses a panel that is open on mount', async () => {
		await page.render(<Composition defaultOpen />);

		await expect.element(getPanel()).toBeVisible();
		await expectPanelBelowTrigger();

		await getTrigger().click();

		await expect.element(page.getByText(/edge router is online/i)).not.toBeInTheDocument();
	});

	it('returns focus to the trigger when Escape closes the panel', async () => {
		await page.render(<Composition />);

		await getTrigger().click();
		await expect.element(getPanel()).toBeVisible();

		await userEvent.keyboard('{Escape}');

		await expect.element(page.getByText(/edge router is online/i)).not.toBeInTheDocument();
		await expect.element(getTrigger()).toHaveFocus();
	});
});

describe('DsPopover ref forwarding', () => {
	it('forwards a ref through DsPopover.Trigger to the trigger element', async () => {
		const ref = createRef<HTMLElement>();

		await page.render(
			<DsPopover.Root>
				<DsPopover.Trigger ref={ref}>
					<button type="button">Open details</button>
				</DsPopover.Trigger>
				<PanelBody />
			</DsPopover.Root>,
		);

		expect(ref.current).toBe(getTrigger().element());
	});

	it('forwards a ref through DsPopover.Anchor while still positioning against it', async () => {
		const ref = createRef<HTMLElement>();

		await page.render(
			<DsPopover.Root defaultOpen align="start">
				<DsPopover.Anchor ref={ref}>
					<div data-testid="anchor" style={{ display: 'flex', gap: 40, marginInlineStart: 100 }}>
						<span>Field</span>
						<DsPopover.Trigger>
							<button type="button">Open details</button>
						</DsPopover.Trigger>
					</div>
				</DsPopover.Anchor>
				<PanelBody />
			</DsPopover.Root>,
		);

		const anchor = page.getByTestId('anchor');
		expect(ref.current).toBe(anchor.element());

		await expect
			.poll(() => Math.round(getPanel().element().getBoundingClientRect().left))
			.toBe(Math.round(anchor.element().getBoundingClientRect().left));
	});
});

const CloseExample = ({
	actions = <DsPopover.CloseTrigger />,
	...props
}: Pick<DsPopoverRootProps, 'open' | 'onOpenChange'> & { actions?: ReactNode }) => (
	<DsPopover.Root {...props}>
		<DsPopover.Trigger>
			<button type="button">Open details</button>
		</DsPopover.Trigger>
		<DsPopover.Panel>
			<DsPopover.Header actions={actions}>Device details</DsPopover.Header>
			<DsPopover.Content>
				<DsPopover.ContentItem>Edge router is online.</DsPopover.ContentItem>
			</DsPopover.Content>
		</DsPopover.Panel>
	</DsPopover.Root>
);

describe('DsPopover.CloseTrigger', () => {
	it('closes the panel and returns focus to the trigger', async () => {
		await page.render(<CloseExample />);

		await getTrigger().click();
		await expect.element(getPanel()).toBeVisible();

		await getPanel().getByRole('button', { name: 'Close' }).click();

		await expect.element(page.getByText(/edge router is online/i)).not.toBeInTheDocument();
		await expect.element(getTrigger()).toHaveFocus();
	});

	it('uses the locale for its accessible name and is not a toggle button', async () => {
		await page.render(<CloseExample actions={<DsPopover.CloseTrigger locale={{ close: 'Dismiss' }} />} />);

		await getTrigger().click();

		const close = getPanel().getByRole('button', { name: 'Dismiss' });
		await expect.element(close).toBeVisible();
		await expect.element(close).not.toHaveAttribute('aria-pressed');
	});

	it('asks a controlled parent to close', async () => {
		const onOpenChange = vi.fn();
		await page.render(<CloseExample open onOpenChange={onOpenChange} />);

		await getPanel().getByRole('button', { name: 'Close' }).click();

		expect(onOpenChange).toHaveBeenCalledWith(false);
	});

	it('keeps header actions out of the panel accessible name', async () => {
		await page.render(<CloseExample open />);

		await expect.element(page.getByRole('dialog', { name: 'Device details', exact: true })).toBeVisible();
	});
});

// A modal aria-hides content already portalled to <body> when it opens, so it must mount after.
describe.each(modalContainers)('DsPopover inside $container', ({ Container }) => {
	const ModalHarness = () => {
		const [open, setOpen] = useState(true);

		return (
			<>
				<button type="button" onClick={() => setOpen(true)}>
					Open modal
				</button>
				<Container open={open} onOpenChange={setOpen}>
					<Example />
					<button type="button" onClick={() => setOpen(false)}>
						Close modal
					</button>
				</Container>
			</>
		);
	};

	it('exposes the panel by role', async () => {
		await page.render(<ModalHarness />);

		await getTrigger().click();

		await expect.element(getPanel()).toBeVisible();
		await expect.element(getPanel().getByText(/edge router is online/i)).toBeVisible();
	});

	it('exposes the panel by role after the modal is closed and reopened', async () => {
		await page.render(<ModalHarness />);

		await getTrigger().click();
		await expect.element(getPanel()).toBeVisible();
		await getTrigger().click();
		await expect.element(getPanel()).not.toBeInTheDocument();

		await page.getByRole('button', { name: 'Close modal' }).click();
		await page.getByRole('button', { name: 'Open modal' }).click();

		await getTrigger().click();

		await expect.element(getPanel()).toBeVisible();
	});

	it('reports the clicked element to onInteractOutside', async () => {
		const onInteractOutside = vi.fn<NonNullable<DsPopoverRootProps['onInteractOutside']>>();

		await page.render(
			<>
				<button type="button">Outside</button>
				<DsPopover.Root defaultOpen onInteractOutside={onInteractOutside}>
					<DsPopover.Trigger>
						<button type="button">Open details</button>
					</DsPopover.Trigger>
					<DsPopover.Panel aria-label="Details">Content</DsPopover.Panel>
				</DsPopover.Root>
			</>,
		);

		await expect.element(page.getByRole('dialog', { name: 'Details' })).toBeVisible();

		const outside = page.getByRole('button', { name: 'Outside' });

		await outside.click();

		expect(onInteractOutside.mock.calls[0]?.[0].detail.target).toBe(outside.element());
	});

	it('fits the panel to its content when width is auto', async () => {
		await page.render(
			<DsPopover.Root defaultOpen>
				<DsPopover.Trigger>
					<button type="button">Open details</button>
				</DsPopover.Trigger>
				<DsPopover.Panel aria-label="Details" width="auto">
					<div style={{ width: 240 }}>Content</div>
				</DsPopover.Panel>
			</DsPopover.Root>,
		);

		const panel = page.getByRole('dialog', { name: 'Details' });

		await expect.element(panel).toBeVisible();
		expect((panel.element() as HTMLElement).clientWidth).toBe(240);
	});
});
