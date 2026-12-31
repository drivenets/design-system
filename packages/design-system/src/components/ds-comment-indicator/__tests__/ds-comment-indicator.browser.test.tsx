// cspell:ignore kommentar öffnen
import type { MouseEvent } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { page } from 'vitest/browser';
import { DsCommentIndicator, type DsCommentIndicatorProps } from '../index';
import { DsPopover } from '../../ds-popover';
import { DsTooltip } from '../../ds-tooltip';

describe('DsCommentIndicator', () => {
	it('should render placeholder type with "Add comment" label', async () => {
		await page.render(<DsCommentIndicator type="placeholder" onClick={vi.fn()} />);

		const indicator = page.getByRole('button', { name: /add comment/i });

		await expect.element(indicator).toBeInTheDocument();
		await expect.element(indicator).toHaveAttribute('aria-label', 'Add comment');
	});

	it('should render default type with "View comment" label', async () => {
		await page.render(
			<DsCommentIndicator type="default" avatarSrc="https://i.pravatar.cc/40?img=1" onClick={vi.fn()} />,
		);

		const indicator = page.getByRole('button', { name: /view comment/i });

		await expect.element(indicator).toBeInTheDocument();
		await expect.element(indicator).toHaveAttribute('aria-label', 'View comment');
	});

	it('should render action-required type with "View comment" label and actionRequired class', async () => {
		await page.render(
			<DsCommentIndicator
				type="action-required"
				avatarSrc="https://i.pravatar.cc/40?img=2"
				onClick={vi.fn()}
			/>,
		);

		const indicator = page.getByRole('button', { name: /view comment/i });

		await expect.element(indicator).toBeInTheDocument();
		await expect.element(indicator).toHaveClass(/actionRequired/);
	});

	it('should work directly inside a tooltip', async () => {
		await page.render(
			<DsTooltip content="Open the comment">
				<DsCommentIndicator type="default" avatarName="Karen J." />
			</DsTooltip>,
		);

		await page.getByRole('button', { name: 'View comment' }).hover();

		await expect.element(page.getByRole('tooltip')).toHaveTextContent('Open the comment');
	});

	it('should accept a custom accessible name and a test id', async () => {
		await page.render(<DsCommentIndicator aria-label="Kommentar öffnen" data-testid="pin" />);

		await expect.element(page.getByTestId('pin')).toHaveAttribute('aria-label', 'Kommentar öffnen');
	});

	it('should accept ordinary button props', async () => {
		const onMouseEnter = vi.fn();

		await page.render(<DsCommentIndicator type="default" title="Open thread" onMouseEnter={onMouseEnter} />);

		const indicator = page.getByRole('button', { name: 'View comment' });

		await expect.element(indicator).toHaveAttribute('title', 'Open thread');
		await expect.element(indicator).toHaveAttribute('type', 'button');
		await indicator.hover();
		expect(onMouseEnter).toHaveBeenCalled();
	});

	it('should stay a placeholder and open the panel as a bare popover trigger', async () => {
		await page.render(
			<DsPopover.Root>
				<DsPopover.Trigger>
					<DsCommentIndicator />
				</DsPopover.Trigger>
				<DsPopover.Panel aria-label="New comment">Content</DsPopover.Panel>
			</DsPopover.Root>,
		);

		const indicator = page.getByRole('button', { name: 'Add comment' });

		await expect.element(indicator).toHaveTextContent('+');
		await indicator.click();

		await expect.element(page.getByRole('dialog', { name: 'New comment' })).toBeVisible();
	});

	it('should keep the default name when aria-label is undefined', async () => {
		await page.render(<DsCommentIndicator type="default" aria-label={undefined} />);

		await expect.element(page.getByRole('button', { name: 'View comment' })).toBeInTheDocument();
	});

	it('should let a wrapper call onClick without an event', async () => {
		const Wrapper = ({ onClick }: DsCommentIndicatorProps) => (
			<DsCommentIndicator type="default" onClick={() => onClick?.()} />
		);
		const onClick = vi.fn<() => void>();

		await page.render(<Wrapper onClick={onClick} />);
		await page.getByRole('button', { name: 'View comment' }).click();

		expect(onClick).toHaveBeenCalledExactlyOnceWith();
	});

	it('should pass the click to onClick inside a tooltip and a popover trigger', async () => {
		const onClick = vi.fn<(event: MouseEvent<HTMLButtonElement>) => void>();

		await page.render(
			<DsPopover.Root>
				<DsPopover.Trigger>
					<DsTooltip content="Open the comment">
						<DsCommentIndicator type="default" onClick={onClick} />
					</DsTooltip>
				</DsPopover.Trigger>
				<DsPopover.Panel aria-label="Comment">Content</DsPopover.Panel>
			</DsPopover.Root>,
		);

		await page.getByRole('button', { name: 'View comment' }).click();

		await expect.element(page.getByRole('dialog', { name: 'Comment' })).toBeVisible();
		expect(onClick).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({ type: 'click' }));
	});
});
