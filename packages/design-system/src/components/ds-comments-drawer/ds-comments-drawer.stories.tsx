// cspell:ignore kommentare suchen filtern antwort antworten autor anwenden löschen kalender öffnen
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { fn } from 'storybook/test';
import { DsCommentsDrawer } from './index';
import styles from './ds-comments-drawer.stories.module.scss';
import { DsButtonV3 } from '../ds-button-v3';
import { DsCommentBubble } from '../ds-comment-bubble';
import { commentCardActionsVisibilities, type CommentData } from '../ds-comment-card';

const karen = { id: 'user-1', name: 'Karen J.', avatarSrc: 'https://i.pravatar.cc/40?img=1' };
const john = { id: 'user-2', name: 'John D.', avatarSrc: 'https://i.pravatar.cc/40?img=2' };
const jane = { id: 'user-3', name: 'Jane S.', avatarSrc: 'https://i.pravatar.cc/40?img=3' };

// Fixed timestamps keep the serialized docs snippets deterministic.
const createSampleComments = (): CommentData[] => [
	{
		id: 'comment-1',
		numericId: 63,
		author: karen,
		createdAt: new Date('2026-02-08T10:00:00Z'),
		isResolved: false,
		labels: ['Bug', 'High Priority'],
		messages: [
			{
				id: 'msg-1',
				author: karen,
				content: 'We need to review the resource allocation for this project before the next sprint.',
				createdAt: new Date('2026-02-08T10:00:00Z'),
				isInitialMessage: true,
			},
			{
				id: 'msg-2',
				author: john,
				content: 'Thanks for the feedback!',
				createdAt: new Date('2026-02-08T12:00:00Z'),
			},
		],
	},
	{
		id: 'comment-2',
		numericId: 64,
		author: john,
		createdAt: new Date('2026-02-07T10:00:00Z'),
		isResolved: false,
		labels: ['Feature Request'],
		messages: [
			{
				id: 'msg-3',
				author: john,
				content: 'Could we add a dark mode feature to improve usability in low-light environments?',
				createdAt: new Date('2026-02-07T10:00:00Z'),
				isInitialMessage: true,
			},
		],
	},
	{
		id: 'comment-3',
		numericId: 65,
		author: jane,
		createdAt: new Date('2026-02-06T10:00:00Z'),
		isResolved: true,
		labels: ['Documentation'],
		messages: [
			{
				id: 'msg-4',
				author: jane,
				content: 'The API documentation has been updated to reflect the new authentication flow.',
				createdAt: new Date('2026-02-06T10:00:00Z'),
				isInitialMessage: true,
			},
		],
	},
];

const meta: Meta<typeof DsCommentsDrawer> = {
	title: 'Components/Comments/CommentsDrawer',
	component: DsCommentsDrawer,
	parameters: {
		layout: 'fullscreen',
		// Args-only stories use dynamic Show code. Under CI load `auto` can race
		// and fall back to the raw CSF object, so pin dynamic for stable JSX.
		docs: { source: { type: 'dynamic' }, story: { height: '600px' } },
	},
	argTypes: {
		open: { control: 'boolean' },
		showResolved: { control: 'boolean' },
		searchQuery: { control: 'text' },
		actionsVisibility: { control: 'select', options: commentCardActionsVisibilities },
		comments: { table: { disable: true } },
		className: { table: { disable: true } },
		style: { table: { disable: true } },
	},
	args: {
		onOpenChange: fn(),
		onSearchChange: fn(),
		onShowResolvedChange: fn(),
		onCommentClick: fn(),
		onResolveComment: fn(),
		onUnresolveComment: fn(),
		onEdit: fn(),
		onDelete: fn(),
	},
};

export default meta;
type Story = StoryObj<typeof DsCommentsDrawer>;

/**
 * Open drawer listing comment cards. The header shows the count of currently visible
 * (unresolved) comments. Drive `searchQuery` and `showResolved` as controlled props.
 */
export const Default: Story = {
	args: {
		open: true,
		comments: [
			{
				id: 'comment-1',
				numericId: 63,
				author: { id: 'user-1', name: 'Karen J.', avatarSrc: 'https://i.pravatar.cc/40?img=1' },
				createdAt: new Date('2026-02-08T10:00:00Z'),
				isResolved: false,
				labels: ['Bug', 'High Priority'],
				messages: [
					{
						id: 'msg-1',
						author: { id: 'user-1', name: 'Karen J.', avatarSrc: 'https://i.pravatar.cc/40?img=1' },
						content: 'We need to review the resource allocation for this project before the next sprint.',
						createdAt: new Date('2026-02-08T10:00:00Z'),
						isInitialMessage: true,
					},
				],
			},
			{
				id: 'comment-2',
				numericId: 64,
				author: { id: 'user-2', name: 'John D.', avatarSrc: 'https://i.pravatar.cc/40?img=2' },
				createdAt: new Date('2026-02-07T10:00:00Z'),
				isResolved: false,
				labels: ['Feature Request'],
				messages: [
					{
						id: 'msg-2',
						author: { id: 'user-2', name: 'John D.', avatarSrc: 'https://i.pravatar.cc/40?img=2' },
						content: 'Could we add a dark mode feature to improve usability in low-light environments?',
						createdAt: new Date('2026-02-07T10:00:00Z'),
						isInitialMessage: true,
					},
				],
			},
		],
	},
};

/**
 * Empty state shown when there are no comments to display.
 */
export const Empty: Story = {
	args: {
		open: true,
		comments: [],
	},
};

/**
 * Replace the built-in empty state with your own copy via `noCommentsMessage`.
 */
export const CustomEmptyMessage: Story = {
	args: {
		open: true,
		comments: [],
		noCommentsMessage: 'Nothing to see here!',
	},
};

/**
 * Fill a narrow container with `width="100%"`, shorten messages with `overflow="hidden"`, and add
 * your own card actions with `renderCardActions`.
 */
export const Customized: Story = {
	parameters: {
		docs: { source: { type: 'code' } },
	},
	args: {
		open: true,
	},
	render: (args) => (
		<DsCommentsDrawer
			actionsVisibility="always"
			{...args}
			title="Notes (1)"
			width="100%"
			overflow="hidden"
			renderCardActions={() => (
				<DsButtonV3 variant="tertiary" size="tiny" icon="keep" aria-label="Pin comment" />
			)}
			comments={[
				{
					id: 'comment-1',
					numericId: 63,
					author: { id: 'user-1', name: 'Karen J.', avatarSrc: 'https://i.pravatar.cc/40?img=1' },
					createdAt: new Date('2026-02-09T09:00:00Z'),
					isResolved: false,
					title: 'Core router replacement',
					subtitle: 'Migration workflow, step 4',
					messages: [
						{
							id: 'msg-1',
							author: { id: 'user-1', name: 'Karen J.', avatarSrc: 'https://i.pravatar.cc/40?img=1' },
							content: 'We need to review the resource allocation for this project.',
							createdAt: new Date('2026-02-09T09:00:00Z'),
							isInitialMessage: true,
						},
						{
							id: 'msg-2',
							author: { id: 'user-2', name: 'John D.', avatarSrc: 'https://i.pravatar.cc/40?img=2' },
							content: 'That makes sense. I can help coordinate with the team.',
							createdAt: new Date('2026-02-09T11:00:00Z'),
						},
					],
				},
			]}
		/>
	),
};

/**
 * Translate the drawer with `locale`, its cards with `locale.card` and the filters dialog with
 * `locale.filters`.
 */
export const Localized: Story = {
	parameters: {
		docs: { source: { type: 'code' } },
	},
	args: {
		open: true,
	},
	render: (args) => (
		<DsCommentsDrawer
			{...args}
			formatTimestamp={(date) => date.toLocaleDateString('de-DE')}
			locale={{
				title: (count) => `${String(count)} Kommentare`,
				search: 'Suchen',
				filter: 'Filtern',
				card: { replyCount: (count) => (count === 1 ? '1 Antwort' : `${String(count)} Antworten`) },
				filters: {
					title: 'Filter',
					author: 'Autor',
					apply: 'Anwenden',
					clearAll: 'Alle löschen',
					datePicker: { language: 'de-DE', openCalendarLabel: 'Kalender öffnen' },
				},
			}}
			comments={[
				{
					id: 'comment-1',
					numericId: 63,
					author: { id: 'user-1', name: 'Karen J.', avatarSrc: 'https://i.pravatar.cc/40?img=1' },
					createdAt: new Date('2026-02-09T09:00:00Z'),
					isResolved: false,
					messages: [
						{
							id: 'msg-1',
							author: { id: 'user-1', name: 'Karen J.', avatarSrc: 'https://i.pravatar.cc/40?img=1' },
							content: 'We need to review the resource allocation for this project.',
							createdAt: new Date('2026-02-09T09:00:00Z'),
							isInitialMessage: true,
						},
						{
							id: 'msg-2',
							author: { id: 'user-2', name: 'John D.', avatarSrc: 'https://i.pravatar.cc/40?img=2' },
							content: 'That makes sense. I can help coordinate with the team.',
							createdAt: new Date('2026-02-09T11:00:00Z'),
						},
					],
				},
			]}
		/>
	),
};

/**
 * Fully controlled drawer opened from a trigger button, with live search, selection,
 * resolve and unresolve, action-required, delete, and show-resolved state. A clicked comment opens
 * in a bubble with a reply field, and Edit opens the editor of its first message.
 */
export const Interactive: Story = {
	tags: ['!manifest'],
	parameters: {
		docs: { canvas: { sourceState: 'none' } },
	},
	render: function InteractiveStory() {
		const [open, setOpen] = useState(false);
		const [searchQuery, setSearchQuery] = useState('');
		const [showResolved, setShowResolved] = useState(false);
		const [comments, setComments] = useState(createSampleComments());

		const [selectedCommentId, setSelectedCommentId] = useState<string | null>(null);

		const [editingMessageId, setEditingMessageId] = useState<string | null>(null);

		const [reply, setReply] = useState('');

		const selectedComment = comments.find((comment) => comment.id === selectedCommentId);

		const openComment = (commentId: string, messageId: string | null = null) => {
			setSelectedCommentId(commentId);
			setEditingMessageId(messageId);
			setReply('');
		};

		const saveMessage = (messageId: string, content: string) => {
			setComments((prev) =>
				prev.map((comment) => ({
					...comment,
					messages: comment.messages.map((message) =>
						message.id === messageId ? { ...message, content } : message,
					),
				})),
			);
		};

		const sendReply = (commentId: string, content: string) => {
			const message = {
				id: `msg-${String(Date.now())}`,
				author: karen,
				content,
				createdAt: new Date(),
			};

			setComments((prev) =>
				prev.map((c) => (c.id === commentId ? { ...c, messages: [...c.messages, message] } : c)),
			);
			setReply('');
		};

		const setResolved = (commentId: string, isResolved: boolean) => {
			setComments((prev) => prev.map((c) => (c.id === commentId ? { ...c, isResolved } : c)));
		};

		const toggleActionRequired = (commentId: string) => {
			setComments((prev) =>
				prev.map((c) => (c.id === commentId ? { ...c, isActionRequired: !c.isActionRequired } : c)),
			);
		};

		const deleteComment = (commentId: string) => {
			setComments((prev) => prev.filter((c) => c.id !== commentId));
		};

		return (
			<>
				<DsButtonV3 onClick={() => setOpen(true)}>Open comments drawer</DsButtonV3>
				<DsCommentsDrawer
					open={open}
					onOpenChange={setOpen}
					comments={comments}
					searchQuery={searchQuery}
					onSearchChange={setSearchQuery}
					showResolved={showResolved}
					onShowResolvedChange={setShowResolved}
					selectedCommentId={selectedCommentId}
					onCommentClick={(comment) => openComment(comment.id)}
					onResolveComment={(commentId) => setResolved(commentId, true)}
					onUnresolveComment={(commentId) => setResolved(commentId, false)}
					onEdit={(commentId) =>
						openComment(commentId, comments.find((comment) => comment.id === commentId)?.messages[0]?.id)
					}
					onToggleActionRequired={toggleActionRequired}
					onForward={fn().mockName('onForward')}
					onMarkUnread={fn().mockName('onMarkUnread')}
					onCopyLink={fn().mockName('onCopyLink')}
					onDelete={deleteComment}
				/>
				{open && selectedComment && (
					<DsCommentBubble
						className={styles.bubble}
						comment={selectedComment}
						currentUser={karen}
						actionRequired={selectedComment.isActionRequired}
						value={reply}
						onValueChange={setReply}
						onSend={(content) => sendReply(selectedComment.id, content)}
						canModifyMessage={() => true}
						maxHeight={480}
						editingMessageId={editingMessageId}
						onEditingMessageIdChange={setEditingMessageId}
						onEditMessage={saveMessage}
						onResolve={() => setResolved(selectedComment.id, true)}
						onUnresolve={() => setResolved(selectedComment.id, false)}
						onClose={() => setSelectedCommentId(null)}
					/>
				)}
			</>
		);
	},
};
