// cspell:ignore gestern kommentare filtern erledigte anzeigen antworten offen anwenden entfernen unclipped
// cspell:ignore maximiliana konstantinopolitanska wolfeschlegelsteinhausenbergerdorff weitere löschen
// cspell:ignore zeitraum startdatum wählen enddatum
import { createRef, useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { DsCommentsDrawer } from '../index';
import { DsButtonV3 } from '../../ds-button-v3';
import type { CommentData } from '../../ds-comment-card';

const createMockComments = (): CommentData[] => [
	{
		id: 'comment-1',
		numericId: 63,
		author: {
			id: 'user-1',
			name: 'Karen J.',
			avatarSrc: 'https://i.pravatar.cc/40?img=1',
		},
		createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
		isResolved: false,
		labels: ['Bug', 'High Priority'],
		messages: [
			{
				id: 'msg-1',
				author: {
					id: 'user-1',
					name: 'Karen J.',
					avatarSrc: 'https://i.pravatar.cc/40?img=1',
				},
				content:
					'We need to review the resource allocation for this project. I think we should consider adjusting the timeline to ensure we have enough resources for the development phase.',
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
		],
	},
	{
		id: 'comment-2',
		numericId: 64,
		author: {
			id: 'user-2',
			name: 'John D.',
			avatarSrc: 'https://i.pravatar.cc/40?img=2',
		},
		createdAt: new Date(Date.now() - 48 * 60 * 60 * 1000),
		isResolved: false,
		labels: ['Feature Request'],
		messages: [
			{
				id: 'msg-4',
				author: {
					id: 'user-2',
					name: 'John D.',
					avatarSrc: 'https://i.pravatar.cc/40?img=2',
				},
				content:
					'Could we add a dark mode feature to the application? This would improve usability for users working in low-light environments.',
				createdAt: new Date(Date.now() - 48 * 60 * 60 * 1000),
				isInitialMessage: true,
			},
		],
	},
	{
		id: 'comment-3',
		numericId: 65,
		author: {
			id: 'user-3',
			name: 'Jane S.',
			avatarSrc: 'https://i.pravatar.cc/40?img=3',
		},
		createdAt: new Date(Date.now() - 72 * 60 * 60 * 1000),
		isResolved: false,
		labels: ['Documentation', 'Enhancement'],
		messages: [
			{
				id: 'msg-5',
				author: {
					id: 'user-3',
					name: 'Jane S.',
					avatarSrc: 'https://i.pravatar.cc/40?img=3',
				},
				content:
					'The API documentation needs to be updated to reflect the recent changes we made to the authentication system. This will help developers integrate with our service more easily.',
				createdAt: new Date(Date.now() - 72 * 60 * 60 * 1000),
				isInitialMessage: true,
			},
			{
				id: 'msg-6',
				author: {
					id: 'user-1',
					name: 'Karen J.',
					avatarSrc: 'https://i.pravatar.cc/40?img=1',
				},
				content: 'Good point!',
				createdAt: new Date(Date.now() - 60 * 60 * 60 * 1000),
			},
			{
				id: 'msg-7',
				author: {
					id: 'user-4',
					name: 'Bob M.',
					avatarSrc: 'https://i.pravatar.cc/40?img=4',
				},
				content: 'I will look into this.',
				createdAt: new Date(Date.now() - 48 * 60 * 60 * 1000),
			},
			{
				id: 'msg-8',
				author: {
					id: 'user-3',
					name: 'Jane S.',
					avatarSrc: 'https://i.pravatar.cc/40?img=3',
				},
				content: 'Thanks everyone!',
				createdAt: new Date(Date.now() - 36 * 60 * 60 * 1000),
			},
		],
	},
	{
		id: 'comment-4',
		numericId: 66,
		author: {
			id: 'user-4',
			name: 'Bob M.',
			avatarSrc: 'https://i.pravatar.cc/40?img=4',
		},
		createdAt: new Date(Date.now() - 96 * 60 * 60 * 1000),
		isResolved: false,
		labels: ['Question'],
		messages: [
			{
				id: 'msg-9',
				author: {
					id: 'user-4',
					name: 'Bob M.',
					avatarSrc: 'https://i.pravatar.cc/40?img=4',
				},
				content:
					'Should we consider migrating to the new version of the framework? It offers better performance and security features that could benefit our application.',
				createdAt: new Date(Date.now() - 96 * 60 * 60 * 1000),
				isInitialMessage: true,
			},
		],
	},
	{
		id: 'comment-5',
		numericId: 67,
		author: {
			id: 'user-1',
			name: 'Karen J.',
			avatarSrc: 'https://i.pravatar.cc/40?img=1',
		},
		createdAt: new Date(Date.now() - 120 * 60 * 60 * 1000),
		isResolved: true,
		labels: ['Bug'],
		messages: [
			{
				id: 'msg-10',
				author: {
					id: 'user-1',
					name: 'Karen J.',
					avatarSrc: 'https://i.pravatar.cc/40?img=1',
				},
				content: 'This has been resolved.',
				createdAt: new Date(Date.now() - 120 * 60 * 60 * 1000),
				isInitialMessage: true,
			},
		],
	},
	{
		id: 'comment-6',
		numericId: 68,
		author: {
			id: 'user-2',
			name: 'John D.',
			avatarSrc: 'https://i.pravatar.cc/40?img=2',
		},
		createdAt: new Date(Date.now() - 144 * 60 * 60 * 1000),
		isResolved: true,
		labels: ['Documentation'],
		messages: [
			{
				id: 'msg-11',
				author: {
					id: 'user-2',
					name: 'John D.',
					avatarSrc: 'https://i.pravatar.cc/40?img=2',
				},
				content: 'Documentation updated.',
				createdAt: new Date(Date.now() - 144 * 60 * 60 * 1000),
				isInitialMessage: true,
			},
		],
	},
];

// At the default 414px viewport the drawer is too narrow and card avatars cover the card actions.
const DESKTOP_WIDTH = 1280;
const DESKTOP_HEIGHT = 720;
const NARROW_WIDTH = 320;

describe('DsCommentsDrawer', () => {
	it('should show comment count in header for unresolved comments', async () => {
		await page.render(<DsCommentsDrawer open onOpenChange={vi.fn()} comments={createMockComments()} />);

		await expect.element(page.getByText(/4 Comments/i)).toBeInTheDocument();
	});

	it('should render a search input', async () => {
		await page.render(
			<DsCommentsDrawer open onOpenChange={vi.fn()} comments={createMockComments()} searchQuery="Karen" />,
		);

		await expect.element(page.getByPlaceholder(/search/i)).toBeInTheDocument();
	});

	it('should show empty state when there are no comments', async () => {
		await page.render(<DsCommentsDrawer open onOpenChange={vi.fn()} comments={[]} />);

		await expect.element(page.getByText(/no comments yet/i)).toBeInTheDocument();
	});

	it('should show resolved toggle with resolved count and call onShowResolvedChange with true', async () => {
		const onShowResolvedChange = vi.fn();

		await page.render(
			<DsCommentsDrawer
				open
				onOpenChange={vi.fn()}
				comments={createMockComments()}
				showResolved={false}
				onShowResolvedChange={onShowResolvedChange}
			/>,
		);

		const toggleButton = page.getByRole('button', { name: /show resolved/i });

		await expect.element(toggleButton).toBeInTheDocument();
		await expect.element(toggleButton).toMatchTextContent(/\(2\)/);

		await toggleButton.click();

		expect(onShowResolvedChange).toHaveBeenCalledWith(true);
	});

	it('should show hide resolved toggle and call onShowResolvedChange with false', async () => {
		const onShowResolvedChange = vi.fn();

		await page.render(
			<DsCommentsDrawer
				open
				onOpenChange={vi.fn()}
				comments={createMockComments()}
				showResolved
				onShowResolvedChange={onShowResolvedChange}
			/>,
		);

		const toggleButton = page.getByRole('button', { name: /hide resolved/i });

		await expect.element(toggleButton).toBeInTheDocument();

		await toggleButton.click();

		expect(onShowResolvedChange).toHaveBeenCalledWith(false);
	});

	it('should call onCommentClick when a comment card is clicked', async () => {
		const onCommentClick = vi.fn();

		await page.render(
			<DsCommentsDrawer
				open
				onOpenChange={vi.fn()}
				comments={createMockComments()}
				onCommentClick={onCommentClick}
			/>,
		);

		const cards = page.getByRole('button', { name: /comment #/i });

		await cards.first().click();

		expect(onCommentClick).toHaveBeenCalledOnce();
	});

	it('should filter comments by search text', async () => {
		await page.render(
			<DsCommentsDrawer
				open
				onOpenChange={vi.fn()}
				comments={createMockComments()}
				searchQuery="dark mode"
			/>,
		);

		await expect.element(page.getByText(/dark mode/i)).toBeInTheDocument();
		expect(page.getByRole('button', { name: /comment #/i }).elements()).toHaveLength(1);
	});

	it('should filter comments by id search', async () => {
		await page.render(
			<DsCommentsDrawer open onOpenChange={vi.fn()} comments={createMockComments()} searchQuery="#65" />,
		);

		expect(page.getByRole('button', { name: /comment #/i }).elements()).toHaveLength(1);
	});

	it('should render a custom empty message', async () => {
		await page.render(
			<DsCommentsDrawer open onOpenChange={vi.fn()} comments={[]} noCommentsMessage="Nothing to see here!" />,
		);

		await expect.element(page.getByText('Nothing to see here!')).toBeInTheDocument();
	});

	it('should not show resolved toggle when there are no resolved comments', async () => {
		const unresolvedComments: CommentData[] = createMockComments().filter((comment) => !comment.isResolved);

		await page.render(<DsCommentsDrawer open onOpenChange={vi.fn()} comments={unresolvedComments} />);

		await expect.element(page.getByRole('button', { name: /show resolved/i })).not.toBeInTheDocument();
	});

	it('should not render card menus or resolve buttons without callbacks', async () => {
		await page.viewport(DESKTOP_WIDTH, DESKTOP_HEIGHT);

		await page.render(<DsCommentsDrawer open onOpenChange={vi.fn()} comments={createMockComments()} />);

		await expect.element(page.getByRole('button', { name: /comment #63/i })).toBeInTheDocument();
		await page.getByRole('button', { name: /comment #63/i }).hover();
		await expect
			.element(page.getByRole('button', { name: 'Resolve comment' }).first())
			.not.toBeInTheDocument();
		await expect.element(page.getByRole('button', { name: 'More actions' })).not.toBeInTheDocument();
	});

	it('should call onEdit with the comment id from a card menu', async () => {
		await page.viewport(DESKTOP_WIDTH, DESKTOP_HEIGHT);

		const onEdit = vi.fn();

		await page.render(
			<DsCommentsDrawer open onOpenChange={vi.fn()} comments={createMockComments()} onEdit={onEdit} />,
		);

		const card = page.getByRole('button', { name: /comment #63/i });

		await card.hover();
		await page.getByRole('button', { name: 'More actions' }).first().click();

		await expect.element(page.getByRole('menuitem', { name: 'Forward' })).not.toBeInTheDocument();

		await page.getByRole('menuitem', { name: 'Edit' }).click();

		expect(onEdit).toHaveBeenCalledWith('comment-1');
	});

	it('should call onUnresolveComment with the id of a resolved comment', async () => {
		await page.viewport(DESKTOP_WIDTH, DESKTOP_HEIGHT);

		const onUnresolveComment = vi.fn();
		const comments = createMockComments();
		const resolved = comments.find((comment) => comment.isResolved);

		await page.render(
			<DsCommentsDrawer
				open
				onOpenChange={vi.fn()}
				comments={comments}
				showResolved
				onResolveComment={vi.fn()}
				onUnresolveComment={onUnresolveComment}
			/>,
		);

		await page
			.getByRole('button', { name: /comment #.*resolved/i })
			.first()
			.hover();
		await page.getByRole('button', { name: 'Unresolve comment' }).first().click();

		expect(onUnresolveComment).toHaveBeenCalledWith(resolved?.id);
	});

	it('should mark the card matching selectedCommentId as current', async () => {
		await page.render(
			<DsCommentsDrawer
				open
				onOpenChange={vi.fn()}
				comments={createMockComments()}
				selectedCommentId="comment-1"
			/>,
		);

		await expect
			.element(page.getByRole('button', { name: /comment #63/i }))
			.toHaveAttribute('aria-current', 'true');
	});

	it('should replace the counted title with the title prop', async () => {
		await page.render(
			<DsCommentsDrawer open onOpenChange={vi.fn()} comments={createMockComments()} title="Notes (6)" />,
		);

		await expect.element(page.getByRole('dialog', { name: 'Notes (6)' })).toBeInTheDocument();
		await expect.element(page.getByText('4 Comments')).not.toBeInTheDocument();
	});

	it('should hide the resolved toggle when onShowResolvedChange is not passed', async () => {
		await page.render(<DsCommentsDrawer open onOpenChange={vi.fn()} comments={createMockComments()} />);

		await expect.element(page.getByText('4 Comments')).toBeInTheDocument();
		await expect.element(page.getByRole('button', { name: /show resolved/i })).not.toBeInTheDocument();
	});

	it('should clear the search and return focus to the field', async () => {
		const Controlled = () => {
			const [query, setQuery] = useState('dark mode');

			return (
				<DsCommentsDrawer
					open
					onOpenChange={vi.fn()}
					comments={createMockComments()}
					searchQuery={query}
					onSearchChange={setQuery}
				/>
			);
		};

		await page.render(<Controlled />);
		await page.getByRole('button', { name: 'Clear search' }).click();

		const search = page.getByPlaceholder('Search');

		await expect.element(search).toHaveValue('');
		await expect.element(search).toHaveFocus();
		await expect.element(page.getByRole('button', { name: 'Clear search' })).not.toBeInTheDocument();
		expect(page.getByRole('button', { name: /comment #/i }).elements()).toHaveLength(4);
	});

	it('should show custom card actions without hover and not open the comment when they are used', async () => {
		await page.viewport(DESKTOP_WIDTH, DESKTOP_HEIGHT);

		const onPin = vi.fn<(commentId: string) => void>();
		const onCommentClick = vi.fn();

		await page.render(
			<DsCommentsDrawer
				open
				onOpenChange={vi.fn()}
				comments={createMockComments()}
				actionsVisibility="always"
				onCommentClick={onCommentClick}
				renderCardActions={(comment) => (
					<DsButtonV3 size="tiny" onClick={() => onPin(comment.id)}>
						Pin {comment.numericId}
					</DsButtonV3>
				)}
			/>,
		);

		const pin = page.getByRole('button', { name: 'Pin 64', exact: true });

		await expect.element(pin).toBeVisible();
		await pin.click();

		expect(onPin).toHaveBeenCalledWith('comment-2');
		expect(onCommentClick).not.toHaveBeenCalled();
	});

	it('should shorten long messages when overflow is hidden', async () => {
		await page.render(
			<DsCommentsDrawer
				open
				onOpenChange={vi.fn()}
				comments={createMockComments()}
				width={320}
				overflow="hidden"
			/>,
		);

		const message = page.getByText(/API documentation needs/).element();

		expect(message.scrollHeight).toBeGreaterThan(message.clientHeight);
	});

	it('should fill its container and keep filter chips readable when narrow', async () => {
		await page.render(
			<div style={{ position: 'relative', width: NARROW_WIDTH, height: DESKTOP_HEIGHT }}>
				<DsCommentsDrawer open onOpenChange={vi.fn()} comments={createMockComments()} width="100%" />
			</div>,
		);

		await expect
			.poll(() => page.getByRole('dialog').element().getBoundingClientRect().width)
			.toBe(NARROW_WIDTH);

		await page.getByRole('button', { name: 'Filter' }).click();
		await page.getByRole('checkbox', { name: 'Unresolved' }).click({ force: true });
		await page.getByRole('checkbox', { name: 'Action required' }).click({ force: true });
		await page.getByRole('button', { name: 'Apply' }).click();

		const drawer = page.getByRole('dialog', { name: '4 Comments' });

		await expect.element(drawer.getByText('Status: Unresolved')).toBeVisible();
		await expect.element(drawer.getByRole('button', { name: 'Clear all filters' })).toBeVisible();
	});

	it('should translate the drawer, its cards and the filters dialog', async () => {
		await page.render(
			<DsCommentsDrawer
				open
				onOpenChange={vi.fn()}
				comments={createMockComments()}
				onShowResolvedChange={vi.fn()}
				formatTimestamp={() => 'gestern'}
				locale={{
					title: (count) => `${String(count)} Kommentare`,
					filter: 'Filtern',
					showResolved: (count) => `Erledigte anzeigen (${String(count)})`,
					card: { replyCount: (count) => `${String(count)} Antworten` },
					filters: {
						title: 'Filter',
						status: 'Status DE',
						unresolved: 'Offen',
						apply: 'Anwenden',
						removeFilter: 'Filter entfernen',
					},
				}}
			/>,
		);

		await expect.element(page.getByText('4 Kommentare')).toBeInTheDocument();
		await expect.element(page.getByRole('button', { name: 'Erledigte anzeigen (2)' })).toBeInTheDocument();
		await expect.element(page.getByText('2 Antworten')).toBeInTheDocument();
		await expect.element(page.getByText('gestern').first()).toBeInTheDocument();

		await page.getByRole('button', { name: 'Filtern' }).click();
		await page.getByRole('checkbox', { name: 'Offen' }).click({ force: true });
		await page.getByRole('button', { name: 'Anwenden' }).click();

		const drawer = page.getByRole('dialog', { name: '4 Kommentare' });

		await expect.element(drawer.getByText('Status DE: Offen')).toBeVisible();
		await expect.element(drawer.getByRole('button', { name: 'Filter entfernen' })).toBeInTheDocument();
	});

	it('should show a truncated chip and unclipped actions when a chip is wider than a narrow drawer', async () => {
		const longName = 'Maximiliana Alexandra Konstantinopolitanska-Wolfeschlegelsteinhausenbergerdorff';
		const comments = createMockComments().map((comment) => ({
			...comment,
			author: { ...comment.author, id: 'long', name: longName },
		}));

		await page.render(
			<div style={{ position: 'relative', width: NARROW_WIDTH, height: DESKTOP_HEIGHT }}>
				<DsCommentsDrawer open onOpenChange={vi.fn()} comments={comments} width="100%" />
			</div>,
		);

		await page.getByRole('button', { name: 'Filter' }).click();
		await page.getByRole('checkbox', { name: 'Unresolved' }).click({ force: true });
		await page.getByRole('tab', { name: 'Author' }).click();
		await page.getByRole('checkbox', { name: longName }).click({ force: true });
		await page.getByRole('button', { name: 'Apply' }).click();

		const drawer = page.getByRole('dialog', { name: '4 Comments' });
		const chipOfAuthor = drawer.getByRole('button', { name: `Author: ${longName}` });

		await drawer.getByRole('button', { name: 'Delete tag' }).first().click();
		await expect.element(drawer.getByText('Status: Unresolved')).not.toBeInTheDocument();

		const expectInsideDrawer = (element: Element) => {
			const drawerRect = drawer.element().getBoundingClientRect();
			const rect = element.getBoundingClientRect();

			expect(rect.width).toBeGreaterThan(0);
			expect(rect.left).toBeGreaterThanOrEqual(drawerRect.left);
			expect(rect.right).toBeLessThanOrEqual(drawerRect.right);
		};

		await expect.element(chipOfAuthor).toBeInTheDocument();
		expectInsideDrawer(chipOfAuthor.element());
		expectInsideDrawer(chipOfAuthor.getByRole('button', { name: 'Delete tag' }).element());
		expectInsideDrawer(drawer.getByRole('button', { name: 'Clear all filters' }).element());
	});

	it('should keep the first chip and both actions inside a narrow drawer when chips are hidden', async () => {
		const longName = 'Maximiliana Alexandra Konstantinopolitanska-Wolfeschlegelsteinhausenbergerdorff';
		const comments = createMockComments().map((comment, index) => ({
			...comment,
			author: { ...comment.author, id: String(index), name: `${longName} ${String(index)}` },
		}));

		await page.render(
			<div style={{ position: 'relative', width: NARROW_WIDTH, height: DESKTOP_HEIGHT }}>
				<DsCommentsDrawer
					open
					onOpenChange={vi.fn()}
					comments={comments}
					width="100%"
					locale={{
						filters: { showMore: 'Weitere Filter anzeigen', clearAllFilters: 'Alle Filter löschen' },
					}}
				/>
			</div>,
		);

		await page.getByRole('button', { name: 'Filter' }).click();
		await page.getByRole('tab', { name: 'Author' }).click();
		await page.getByRole('checkbox', { name: `${longName} 0` }).click({ force: true });
		await page.getByRole('checkbox', { name: `${longName} 1` }).click({ force: true });
		await page.getByRole('button', { name: 'Apply' }).click();

		const drawer = page.getByRole('dialog', { name: '4 Comments' });
		const showMore = drawer.getByRole('button', { name: 'Weitere Filter anzeigen (1)' });

		await expect.element(showMore).toBeInTheDocument();

		const drawerRect = drawer.element().getBoundingClientRect();
		const rects = [
			drawer.getByRole('button', { name: `Author: ${longName} 0` }),
			showMore,
			drawer.getByRole('button', { name: 'Alle Filter löschen' }),
		].map((locator) => locator.element().getBoundingClientRect());

		for (const rect of rects) {
			expect(rect.width).toBeGreaterThan(0);
			expect(rect.left).toBeGreaterThanOrEqual(drawerRect.left);
			expect(rect.right).toBeLessThanOrEqual(drawerRect.right);
		}
	});

	it('should find comments by card title and subtitle', async () => {
		const [first, ...others] = createMockComments();
		const comments = [
			{ ...(first as CommentData), title: 'Core Router', subtitle: 'Migration step' },
			...others,
		];
		const renderDrawer = (searchQuery: string) => (
			<DsCommentsDrawer open onOpenChange={vi.fn()} comments={comments} searchQuery={searchQuery} />
		);

		const { rerender } = await page.render(renderDrawer('core router'));

		expect(page.getByRole('button', { name: /comment #/i }).elements()).toHaveLength(1);

		await rerender(renderDrawer('migration STEP'));

		expect(page.getByRole('button', { name: /comment #/i }).elements()).toHaveLength(1);
	});

	it('should filter by date with translated labels', async () => {
		await page.viewport(DESKTOP_WIDTH, DESKTOP_HEIGHT);

		const [first, second] = createMockComments();
		const comments = [
			{ ...(first as CommentData), createdAt: new Date(2026, 2, 10, 0, 5) },
			{ ...(second as CommentData), createdAt: new Date(2026, 2, 11, 0, 5) },
		];

		await page.render(
			<DsCommentsDrawer
				open
				onOpenChange={vi.fn()}
				comments={comments}
				locale={{
					filters: {
						dateRange: 'Zeitraum',
						date: 'Datum',
						selectStartDate: 'Startdatum wählen',
						selectEndDate: 'Enddatum wählen',
						dateRangeValue: (from, to) => `${String(from)} bis ${String(to)}`,
					},
				}}
			/>,
		);

		await page.getByRole('button', { name: 'Filter' }).click();
		await page.getByRole('tab', { name: 'Zeitraum' }).click();

		const end = page.getByPlaceholder('Enddatum wählen');

		await userEvent.fill(page.getByPlaceholder('Startdatum wählen'), '03/10/2026');
		await userEvent.fill(end, '03/20/2026');
		await userEvent.tab();

		await page.getByRole('button', { name: 'Open calendar' }).nth(1).click();
		await page.getByRole('button', { name: /March 10, 2026/ }).click();
		await expect.element(end).toHaveValue('03/10/2026');

		await page.getByRole('button', { name: 'Apply' }).click();

		const drawer = page.getByRole('dialog', { name: '2 Comments' });

		await expect.element(drawer.getByText('Datum: 2026-03-10 bis 2026-03-10')).toBeInTheDocument();
		expect(drawer.getByRole('button', { name: /comment #/i }).elements()).toHaveLength(1);
	});

	it('should show an open-ended range when only the end date is set', async () => {
		await page.viewport(DESKTOP_WIDTH, DESKTOP_HEIGHT);
		await page.render(<DsCommentsDrawer open onOpenChange={vi.fn()} comments={createMockComments()} />);

		await page.getByRole('button', { name: 'Filter' }).click();
		await page.getByRole('tab', { name: 'Date range' }).click();
		await page.getByPlaceholder('Select start date').click();
		await userEvent.fill(page.getByPlaceholder('Select end date'), '03/20/2026');
		await page.getByRole('button', { name: 'Apply' }).click();

		const drawer = page.getByRole('dialog', { name: '4 Comments' });

		await expect.element(drawer.getByText('Date: ... to 2026-03-20')).toBeVisible();
	});

	it('should filter by the same day again after the filter is cleared', async () => {
		await page.viewport(DESKTOP_WIDTH, DESKTOP_HEIGHT);
		await page.render(<DsCommentsDrawer open onOpenChange={vi.fn()} comments={createMockComments()} />);

		const clearFilters = page.getByRole('button', { name: 'Clear all filters' });
		const start = page.getByPlaceholder('Select start date');

		const openDateRange = async () => {
			await page.getByRole('button', { name: 'Filter', exact: true }).click();
			await page.getByRole('tab', { name: 'Date range' }).click();
		};

		const pickDay = async () => {
			await page.getByRole('button', { name: 'Open calendar' }).first().click();
			await page.getByRole('button', { name: /^Choose \w+, \w+ 15, / }).click();
			await expect.element(start).not.toHaveValue('');
		};

		await openDateRange();
		await pickDay();
		await page.getByRole('button', { name: 'Clear date' }).click();
		await expect.element(start).toHaveValue('');
		await pickDay();
		await page.getByRole('button', { name: 'Apply' }).click();
		await expect.element(clearFilters).toBeInTheDocument();

		await clearFilters.click();
		await expect.element(clearFilters).not.toBeInTheDocument();

		await openDateRange();
		await pickDay();
		await page.getByRole('button', { name: 'Apply' }).click();
		await expect.element(clearFilters).toBeInTheDocument();
	});

	it('should forward data attributes to the drawer', async () => {
		await page.render(
			<DsCommentsDrawer
				open
				onOpenChange={vi.fn()}
				comments={createMockComments()}
				data-testid="comments"
				data-tour="step-1"
			/>,
		);

		const drawer = page.getByRole('dialog', { name: '4 Comments' });

		await expect.element(drawer).toHaveAttribute('data-testid', 'comments');
		await expect.element(drawer).toHaveAttribute('data-tour', 'step-1');
	});

	it('should fill a generic and a div ref with the drawer', async () => {
		const elementRef = createRef<HTMLElement>();
		const divRef = createRef<HTMLDivElement>();
		const props = { open: true, onOpenChange: vi.fn(), comments: createMockComments() };

		const { rerender } = await page.render(<DsCommentsDrawer {...props} ref={elementRef} />);
		const drawer = page.getByRole('dialog', { name: '4 Comments' });

		await expect.element(drawer).toBeVisible();
		expect(elementRef.current).toBe(drawer.element());

		await rerender(<DsCommentsDrawer {...props} ref={divRef} />);
		expect(divRef.current).toBe(drawer.element());
	});
});
