// cspell:ignore kommentar erledigen
import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { type Locator, page, userEvent } from 'vitest/browser';
import { DsButtonV3 } from '../../ds-button-v3';
import { DsCommentCard } from '../index';
import type { CommentData } from '../ds-comment-card.types';

const author = {
	id: 'user-1',
	name: 'Karen J.',
	avatarSrc: 'https://i.pravatar.cc/40?img=1',
};

const createMockComment = (overrides: Partial<CommentData> = {}): CommentData => ({
	id: 'comment-1',
	numericId: 63,
	author,
	createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
	isResolved: false,
	messages: [
		{
			id: 'msg-1',
			author,
			content:
				'We need to review the resource allocation for this project. I think we should consider adjusting the timeline to ensure we have enough resources for the development phase. This will help us maintain quality standards and meet all the project requirements efficiently.',
			createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
			isInitialMessage: true,
		},
		{
			id: 'msg-2',
			author: {
				id: 'user-2',
				name: 'John D.',
				avatarSrc: 'https://i.pravatar.cc/40?img=2',
			},
			content: 'Thanks for the feedback!',
			createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000),
		},
		{
			id: 'msg-3',
			author: {
				id: 'user-3',
				name: 'Jane S.',
				avatarSrc: 'https://i.pravatar.cc/40?img=3',
			},
			content: 'I agree with this approach.',
			createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000),
		},
		{
			id: 'msg-4',
			author,
			content: 'Great, let us proceed then.',
			createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
		},
	],
	...overrides,
});

const waitForAnimations = async (element: Element | null) => {
	await Promise.all(
		(element?.getAnimations({ subtree: true }) ?? [])
			.filter((animation) => animation instanceof CSSTransition)
			.map((animation) => animation.finished),
	);
};

const hoverAndSettle = async (locator: Locator) => {
	await locator.hover();
	await waitForAnimations(locator.element());
};

describe('DsCommentCard', () => {
	it('should render the card button with an aria-label, comment text, and reply count', async () => {
		await page.render(<DsCommentCard comment={createMockComment()} overflow="hidden" />);

		const card = page.getByRole('button', { name: /Comment #/i });

		await expect.element(card).toBeInTheDocument();
		await expect.element(card).toHaveAttribute('aria-label');
		await expect.element(page.getByText(/resource allocation/)).toBeInTheDocument();
		await expect.element(page.getByText(/3 replies/i)).toBeInTheDocument();
	});

	it('should render the action required affordance when isActionRequired is set', async () => {
		await page.render(
			<DsCommentCard comment={createMockComment({ isActionRequired: true })} overflow="hidden" />,
		);

		const card = page.getByRole('button', { name: /action required/i });

		await expect.element(card).toBeInTheDocument();
	});

	it('should disable the card button when disabled', async () => {
		await page.render(<DsCommentCard comment={createMockComment()} disabled overflow="hidden" />);

		const card = page.getByRole('button', { name: /Comment #/i });

		await expect.element(card).toBeDisabled();
	});

	it('should keep the resting styles and hidden actions when a disabled card is hovered', async () => {
		await page.render(
			<DsCommentCard
				comment={createMockComment()}
				disabled
				onResolve={vi.fn()}
				onEdit={vi.fn()}
				data-testid="card"
			/>,
		);

		const card = page.getByTestId('card');
		const { backgroundColor, borderColor, boxShadow } = getComputedStyle(card.element());

		await hoverAndSettle(card);

		const hovered = getComputedStyle(card.element());

		expect(hovered.backgroundColor).toBe(backgroundColor);
		expect(hovered.borderColor).toBe(borderColor);
		expect(hovered.boxShadow).toBe(boxShadow);
		await expect
			.element(page.getByRole('button', { name: 'Resolve comment', includeHidden: true }))
			.not.toBeVisible();
		await expect
			.element(page.getByRole('button', { name: 'More actions', includeHidden: true }))
			.not.toBeVisible();
	});

	it('should render the full comment text when overflow is displayed', async () => {
		await page.render(<DsCommentCard comment={createMockComment()} overflow="displayed" />);

		const card = page.getByRole('button', { name: /Comment #/i });

		await expect.element(card).toBeInTheDocument();
		await expect.element(page.getByText(/resource allocation/)).toBeInTheDocument();
	});

	it('should render a single-message comment', async () => {
		await page.render(
			<DsCommentCard
				comment={createMockComment({
					messages: [
						{
							id: 'msg-1',
							author,
							content: 'This is a short single message comment.',
							createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
							isInitialMessage: true,
						},
					],
				})}
				overflow="hidden"
			/>,
		);

		const card = page.getByRole('button', { name: /Comment #/i });

		await expect.element(card).toBeInTheDocument();
		await expect.element(page.getByText(/This is a short single message comment/)).toBeInTheDocument();
	});

	it('should render the reference tag text', async () => {
		await page.render(
			<DsCommentCard
				comment={createMockComment({ referenceTag: 'Resource allocation' })}
				overflow="hidden"
			/>,
		);

		await expect.element(page.getByText('Resource allocation', { exact: true })).toBeInTheDocument();
	});

	it('should call onClick once when the card is clicked', async () => {
		const onClick = vi.fn();

		await page.render(<DsCommentCard comment={createMockComment()} overflow="hidden" onClick={onClick} />);

		await page.getByRole('button', { name: /Comment #63/i }).click();

		expect(onClick).toHaveBeenCalledOnce();
	});

	it('should render "1 reply" (singular) for a comment with exactly one reply', async () => {
		await page.render(
			<DsCommentCard
				comment={createMockComment({
					messages: [
						{
							id: 'msg-1',
							author: { id: 'user-1', name: 'Karen J.' },
							content: 'Initial message',
							createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
							isInitialMessage: true,
						},
						{
							id: 'msg-2',
							author: { id: 'user-2', name: 'John D.' },
							content: 'One reply',
							createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000),
						},
					],
				})}
				overflow="hidden"
			/>,
		);

		await expect.element(page.getByText('1 reply')).toBeInTheDocument();
	});

	it('should use a custom timestamp formatter to render an absolute date', async () => {
		const formatTimestamp = (date: Date): string =>
			date.toLocaleDateString('en-US', {
				year: 'numeric',
				month: 'short',
				day: 'numeric',
				hour: '2-digit',
				minute: '2-digit',
			});

		await page.render(
			<DsCommentCard comment={createMockComment()} overflow="hidden" formatTimestamp={formatTimestamp} />,
		);

		const card = page.getByRole('button', { name: /Comment #/i });

		await expect.element(card).toBeInTheDocument();

		const cardText = card.element().textContent;

		expect(cardText).toMatch(/\d{4}/);
		expect(cardText).not.toMatch(/ago/i);
	});

	it('should call onResolve, not onClick, when the resolve button is clicked', async () => {
		const onResolve = vi.fn();
		const onClick = vi.fn();

		await page.render(
			<DsCommentCard comment={createMockComment()} onResolve={onResolve} onClick={onClick} />,
		);

		await page.getByRole('button', { name: /Comment #63/ }).hover();
		await page.getByRole('button', { name: 'Resolve comment' }).click();

		expect(onResolve).toHaveBeenCalledOnce();
		expect(onClick).not.toHaveBeenCalled();
	});

	it('should call onUnresolve from the resolve button of a resolved comment', async () => {
		const onResolve = vi.fn();
		const onUnresolve = vi.fn();

		await page.render(
			<DsCommentCard
				comment={createMockComment({ isResolved: true })}
				onResolve={onResolve}
				onUnresolve={onUnresolve}
			/>,
		);

		await page.getByRole('button', { name: /Comment #63/ }).hover();
		await page.getByRole('button', { name: 'Unresolve comment' }).click();

		expect(onUnresolve).toHaveBeenCalledOnce();
		expect(onResolve).not.toHaveBeenCalled();
	});

	it('should fall back to onResolve to unresolve when onUnresolve is omitted', async () => {
		const onResolve = vi.fn();

		await page.render(
			<DsCommentCard comment={createMockComment({ isResolved: true })} onResolve={onResolve} />,
		);

		await page.getByRole('button', { name: /Comment #63/ }).hover();
		await page.getByRole('button', { name: 'Unresolve comment' }).click();

		expect(onResolve).toHaveBeenCalledOnce();
	});

	it('should show a tooltip naming the resolve action on hover', async () => {
		await page.render(
			<DsCommentCard comment={createMockComment({ isResolved: true })} onUnresolve={vi.fn()} />,
		);

		await page.getByRole('button', { name: /Comment #63/ }).hover();
		await page.getByRole('button', { name: 'Unresolve comment' }).hover();

		await expect.element(page.getByRole('tooltip')).toHaveTextContent('Unresolve');
	});

	it('should disable the resolve button while the promise from onResolve is pending', async () => {
		let settle: () => void = () => undefined;
		const onResolve = vi.fn(
			() =>
				new Promise<void>((resolve) => {
					settle = resolve;
				}),
		);

		await page.render(<DsCommentCard comment={createMockComment()} onResolve={onResolve} />);

		await page.getByRole('button', { name: /Comment #63/ }).hover();
		const resolveButton = page.getByRole('button', { name: 'Resolve comment' });

		await resolveButton.click();
		await expect.element(resolveButton).toBeDisabled();
		await expect.element(resolveButton).toHaveAttribute('aria-busy', 'true');

		await resolveButton.click({ force: true });
		expect(onResolve).toHaveBeenCalledOnce();

		settle();
		await expect.element(resolveButton).toBeEnabled();
	});

	it('should not render the resolve button or the menu without callbacks', async () => {
		await page.render(<DsCommentCard comment={createMockComment()} />);

		await expect.element(page.getByRole('button', { name: /resolve comment/i })).not.toBeInTheDocument();
		await expect.element(page.getByRole('button', { name: 'More actions' })).not.toBeInTheDocument();
	});

	it('should render only the menu items whose callbacks are passed', async () => {
		const onEdit = vi.fn();

		await page.render(<DsCommentCard comment={createMockComment()} onEdit={onEdit} onDelete={vi.fn()} />);

		await page.getByRole('button', { name: /Comment #63/ }).hover();
		await page.getByRole('button', { name: 'More actions' }).click();

		await expect.element(page.getByRole('menuitem', { name: 'Delete' })).toBeInTheDocument();
		await expect.element(page.getByRole('menuitem', { name: 'Forward' })).not.toBeInTheDocument();
		await expect.element(page.getByRole('menuitem', { name: /require action/i })).not.toBeInTheDocument();

		await page.getByRole('menuitem', { name: 'Edit' }).click();

		expect(onEdit).toHaveBeenCalledOnce();
	});

	it('should announce a resolved comment in the card name', async () => {
		await page.render(<DsCommentCard comment={createMockComment({ isResolved: true })} />);

		await expect
			.element(page.getByRole('button', { name: 'Comment #63 by Karen J., resolved' }))
			.toBeInTheDocument();
	});

	it('should mark the selected card as current', async () => {
		const { rerender } = await page.render(<DsCommentCard comment={createMockComment()} />);

		const card = page.getByRole('button', { name: /Comment #63/ });

		await expect.element(card).not.toHaveAttribute('aria-current');

		await rerender(<DsCommentCard comment={createMockComment()} selected />);

		await expect.element(card).toHaveAttribute('aria-current', 'true');
	});

	it('should keep the selected border and ring when a selected card is hovered', async () => {
		await page.render(<DsCommentCard comment={createMockComment()} selected data-testid="card" />);

		const card = page.getByTestId('card');
		const { borderColor, boxShadow } = getComputedStyle(card.element());

		await hoverAndSettle(card);

		const hovered = getComputedStyle(card.element());

		expect(hovered.borderColor).toBe(borderColor);
		expect(hovered.boxShadow).toBe(boxShadow);
	});

	it('should cut off a long title and subtitle and include the title in the card name', async () => {
		const title = 'Core router replacement in the northern region '.repeat(3).trim();
		const subtitle = 'Step 4 of the migration workflow, waiting for approval '.repeat(3).trim();

		await page.render(
			<div style={{ width: 320 }}>
				<DsCommentCard comment={createMockComment({ title, subtitle })} />
			</div>,
		);

		for (const text of [title, subtitle]) {
			const element = page.getByText(text).element();

			expect(element.scrollWidth).toBeGreaterThan(element.clientWidth);
		}

		await expect
			.element(page.getByRole('button', { name: `Comment #63 by Karen J., ${title}` }))
			.toBeInTheDocument();
	});

	it('should not call onClick when a menu item is picked', async () => {
		const onClick = vi.fn();
		const onEdit = vi.fn();

		await page.render(
			<DsCommentCard
				comment={createMockComment()}
				actionsVisibility="always"
				onClick={onClick}
				onEdit={onEdit}
			/>,
		);

		await page.getByRole('button', { name: 'More actions' }).click();
		await page.getByRole('menuitem', { name: 'Edit' }).click();

		expect(onEdit).toHaveBeenCalledOnce();
		expect(onClick).not.toHaveBeenCalled();
	});

	it('should not pass clicks on its actions to elements around the card', async () => {
		const onAncestorClick = vi.fn();
		const onPin = vi.fn();
		const onEdit = vi.fn();

		await page.render(
			<div role="presentation" onClick={onAncestorClick}>
				<DsCommentCard
					comment={createMockComment()}
					onEdit={onEdit}
					actionsVisibility="always"
					slots={{ actions: <DsButtonV3 icon="keep" aria-label="Pin comment" onClick={onPin} /> }}
				/>
			</div>,
		);

		await page.getByRole('button', { name: 'Pin comment' }).click();
		await page.getByRole('button', { name: 'More actions' }).click();
		await page.getByRole('menuitem', { name: 'Edit' }).click();

		expect(onPin).toHaveBeenCalledOnce();
		expect(onEdit).toHaveBeenCalledOnce();
		expect(onAncestorClick).not.toHaveBeenCalled();
	});

	it('should draw the keyboard focus ring around the whole card', async () => {
		await page.render(<DsCommentCard className="my-card" comment={createMockComment()} />);

		await userEvent.tab();
		await expect
			.element(document.querySelector<HTMLElement>('.my-card'))
			.toHaveStyle({ outlineStyle: 'auto' });
	});

	it('should let className replace the keyboard focus ring', async () => {
		const { container } = await page.render(
			<>
				<style>{'.my-card:has(> button:focus-visible) { outline: 3px solid red; }'}</style>
				<DsCommentCard className="my-card" comment={createMockComment()} />
			</>,
		);

		await userEvent.tab();
		await expect.element(page.getByRole('button', { name: /Comment #63/ })).toHaveFocus();
		await expect
			.element(container.querySelector<HTMLElement>('.my-card'))
			.toHaveStyle({ outlineStyle: 'solid', outlineWidth: '3px' });
	});

	it('should translate its texts and accessible names', async () => {
		await page.render(
			<DsCommentCard
				comment={createMockComment()}
				actionsVisibility="always"
				onResolve={vi.fn()}
				locale={{
					cardLabel: (comment) => `Kommentar ${String(comment.numericId)}`,
					resolveComment: 'Kommentar erledigen',
					resolve: 'Erledigen',
				}}
			/>,
		);

		await expect.element(page.getByRole('button', { name: 'Kommentar 63' })).toBeInTheDocument();
		await page.getByRole('button', { name: 'Kommentar erledigen' }).hover();
		await expect.element(page.getByRole('tooltip')).toHaveTextContent('Erledigen');
	});

	it('should put attributes, class and style on the root and the ref on the button', async () => {
		const ref = createRef<HTMLButtonElement>();

		await page.render(
			<DsCommentCard
				ref={ref}
				comment={createMockComment({ isResolved: true })}
				selected
				disabled
				className="custom"
				style={{ maxWidth: 300 }}
				data-testid="card"
			/>,
		);

		const root = page.getByTestId('card');

		await expect.element(root).toHaveAttribute('data-comment-id', 'comment-1');
		await expect.element(root).toHaveAttribute('data-resolved');
		await expect.element(root).toHaveAttribute('data-selected');
		await expect.element(root).toHaveAttribute('data-disabled');
		await expect.element(root).toHaveClass('custom');
		await expect.element(root).toHaveStyle({ maxWidth: '300px' });
		expect(ref.current).toBe(page.getByRole('button', { name: /Comment #63/ }).element());
		expect(ref.current?.offsetWidth).toBe(root.element().clientWidth);
		expect(ref.current?.offsetHeight).toBe(root.element().clientHeight);
	});

	it('should not nest a button in another button', async () => {
		const { container } = await page.render(
			<DsCommentCard
				comment={createMockComment({ referenceTag: 'Resource allocation' })}
				onResolve={vi.fn()}
				onEdit={vi.fn()}
				slots={{ actions: <DsButtonV3 icon="keep" aria-label="Pin comment" /> }}
			/>,
		);

		expect(container.querySelectorAll('button')).toHaveLength(4);
		expect(container.querySelector('button button')).toBeNull();
	});

	it('should call onClick once from the keyboard and from a click on the card text', async () => {
		const onClick = vi.fn();

		await page.render(<DsCommentCard comment={createMockComment()} onClick={onClick} />);

		await userEvent.tab();
		await expect.element(page.getByRole('button', { name: /Comment #63/ })).toHaveFocus();

		await userEvent.keyboard('{Enter}');
		expect(onClick).toHaveBeenCalledTimes(1);

		await userEvent.keyboard(' ');
		expect(onClick).toHaveBeenCalledTimes(2);

		await page.getByText(/resource allocation/).click();
		expect(onClick).toHaveBeenCalledTimes(3);
	});

	it('should show and run every action from the keyboard without calling onClick', async () => {
		const onClick = vi.fn();
		const onPin = vi.fn();
		const onEdit = vi.fn();
		const onResolve = vi.fn();

		await page.render(
			<DsCommentCard
				comment={createMockComment()}
				onClick={onClick}
				onEdit={onEdit}
				onResolve={onResolve}
				slots={{ actions: <DsButtonV3 icon="keep" aria-label="Pin comment" onClick={onPin} /> }}
			/>,
		);

		const pin = page.getByRole('button', { name: 'Pin comment', includeHidden: true });
		const menu = page.getByRole('button', { name: 'More actions' });

		await expect.element(pin).not.toBeVisible();

		await userEvent.tab();
		await userEvent.tab();
		await expect.element(pin).toHaveFocus();
		await expect.element(pin).toBeVisible();
		await userEvent.keyboard('{Enter}');
		expect(onPin).toHaveBeenCalledOnce();

		await userEvent.tab();
		await expect.element(menu).toHaveFocus();
		await userEvent.keyboard('{Enter}');
		await expect.element(page.getByRole('menuitem', { name: 'Edit' })).toHaveAttribute('data-highlighted');
		await userEvent.keyboard('{Enter}');
		expect(onEdit).toHaveBeenCalledOnce();
		await expect.element(menu).toHaveFocus();

		await userEvent.tab();
		await expect.element(page.getByRole('button', { name: 'Resolve comment' })).toHaveFocus();
		await userEvent.keyboard(' ');
		expect(onResolve).toHaveBeenCalledOnce();

		expect(onClick).not.toHaveBeenCalled();
	});

	it('should keep the actions visible while one started from the keyboard is pending', async () => {
		let settle: () => void = () => undefined;
		const onResolve = () =>
			new Promise<void>((resolve) => {
				settle = resolve;
			});

		await page.render(<DsCommentCard comment={createMockComment()} onResolve={onResolve} />);

		const resolveButton = page.getByRole('button', { name: 'Resolve comment', includeHidden: true });

		await page.getByRole('button', { name: /Comment #63/ }).unhover();
		await expect.element(resolveButton).not.toBeVisible();

		await userEvent.tab();
		await userEvent.tab();
		await expect.element(resolveButton).toHaveFocus();
		await userEvent.keyboard('{Enter}');

		await expect.element(resolveButton).toHaveAttribute('aria-busy', 'true');
		(document.activeElement as HTMLElement).blur();
		await waitForAnimations(page.getByRole('button', { name: /Comment #63/ }).element().parentElement);
		await expect.element(resolveButton).toBeVisible();

		settle();
		await expect.element(resolveButton).not.toBeVisible();
	});

	it('should keep wide actions from widening the card content', async () => {
		await page.render(
			<div style={{ width: 200 }}>
				<DsCommentCard
					comment={createMockComment()}
					actionsVisibility="always"
					slots={{ actions: <div style={{ width: 400 }}>Wide</div> }}
					data-testid="card"
				/>
			</div>,
		);

		const root = page.getByTestId('card').element();
		const button = page.getByRole('button', { name: /Comment #63/ }).element() as HTMLElement;
		const message = page.getByText(/resource allocation/).element();

		expect(button.offsetWidth).toBe(root.clientWidth);
		expect(message.getBoundingClientRect().right).toBeLessThanOrEqual(root.getBoundingClientRect().right);
	});

	it('should ignore the mouse and the keyboard on a disabled card and its actions', async () => {
		const onClick = vi.fn();
		const onResolve = vi.fn();

		await page.render(
			<DsCommentCard
				comment={createMockComment()}
				disabled
				actionsVisibility="always"
				onClick={onClick}
				onResolve={onResolve}
			/>,
		);

		await page.getByRole('button', { name: /Comment #63/ }).click({ force: true });
		const resolveButton = page.getByRole('button', { name: 'Resolve comment', includeHidden: true });

		await resolveButton.click({ force: true });

		await userEvent.tab();
		await expect.element(resolveButton).not.toHaveFocus();
		await userEvent.keyboard('{Enter}');

		expect(onClick).not.toHaveBeenCalled();
		expect(onResolve).not.toHaveBeenCalled();
	});
});
