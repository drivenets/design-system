// cspell:ignore antworten senden schließen unterhaltung bearbeiten speichern abbrechen
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { fn } from 'storybook/test';
import { DsCommentBubble } from './index';
import { DsStack } from '../ds-stack';
import { DsTypography } from '../ds-typography';
import type { CommentData, CommentAuthor } from '../ds-comment-card';

const currentUser: CommentAuthor = {
	id: 'user-1',
	name: 'Karen J.',
	avatarSrc: 'https://i.pravatar.cc/40?img=1',
};

// Fixed timestamps keep the serialized docs snippets deterministic.
const createMockComment = (overrides: Partial<CommentData> = {}): CommentData => ({
	id: 'comment-1',
	numericId: 63,
	author: currentUser,
	createdAt: new Date('2026-02-09T09:00:00Z'),
	isResolved: false,
	messages: [
		{
			id: 'msg-1',
			author: currentUser,
			content: 'We need to review the resource allocation for this project.',
			createdAt: new Date('2026-02-09T09:00:00Z'),
			isInitialMessage: true,
		},
		{
			id: 'msg-2',
			author: { id: 'user-2', name: 'John D.', avatarSrc: 'https://i.pravatar.cc/40?img=2' },
			content: 'That makes sense. I can help coordinate with the team to identify blockers.',
			createdAt: new Date('2026-02-09T11:00:00Z'),
		},
	],
	...overrides,
});

const meta: Meta<typeof DsCommentBubble> = {
	title: 'Components/Comments/CommentBubble',
	component: DsCommentBubble,
	parameters: {
		layout: 'centered',
	},
	argTypes: {
		hideActionRequired: { control: 'boolean' },
		actionRequired: { control: 'boolean' },
		value: { control: 'text' },
		comment: { table: { disable: true } },
		currentUser: { table: { disable: true } },
		className: { table: { disable: true } },
		style: { table: { disable: true } },
	},
	args: {
		referenceTag: 'Resource allocation',
		onSend: fn(),
		onClose: fn(),
		onValueChange: fn(),
		onActionRequiredChange: fn(),
	},
};

export default meta;
type Story = StoryObj<typeof DsCommentBubble>;

/**
 * Empty bubble for composing a new comment. The send button stays disabled until
 * the viewer types.
 */
export const Initial: Story = {
	args: {
		value: '',
	},
};

/**
 * As the viewer types, the bubble expands and reveals the action-required checkbox
 * and an enabled send button.
 */
export const Typing: Story = {
	args: {
		value: 'This is a new comment...',
	},
};

/**
 * The composer with the action-required flag checked.
 */
export const TypingWithActionRequired: Story = {
	args: {
		value: 'This needs attention!',
		actionRequired: true,
	},
};

/**
 * Hide the action-required affordance entirely with `hideActionRequired` when the
 * flow does not use it.
 */
export const HiddenActionRequired: Story = {
	args: {
		value: 'This is a new comment...',
		hideActionRequired: true,
	},
};

/**
 * Existing thread view. Pass a `comment` and the `currentUser` to render messages
 * with a reply composer.
 */
export const Thread: Story = {
	args: {
		onResolve: fn(),
		onEdit: fn(),
		onDelete: fn(),
		currentUser: { id: 'user-1', name: 'Karen J.', avatarSrc: 'https://i.pravatar.cc/40?img=1' },
		comment: {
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
					content: 'That makes sense. I can help coordinate with the team to identify blockers.',
					createdAt: new Date('2026-02-09T11:00:00Z'),
				},
			],
		},
	},
};

/**
 * A thread flagged as requiring action shows the action-required treatment in the
 * header.
 */
export const ThreadWithActionRequired: Story = {
	args: {
		onResolve: fn(),
		onEdit: fn(),
		onDelete: fn(),
		actionRequired: true,
		currentUser: { id: 'user-1', name: 'Karen J.', avatarSrc: 'https://i.pravatar.cc/40?img=1' },
		comment: {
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
			],
		},
	},
};

/**
 * With `maxHeight` the bubble fits a short thread and scrolls a long one as a whole, e.g. inside a popover.
 */
export const MaxHeight: Story = {
	args: {
		maxHeight: 240,
		currentUser: { id: 'user-1', name: 'Karen J.', avatarSrc: 'https://i.pravatar.cc/40?img=1' },
		comment: {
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
	},
};

/**
 * Set `sending` while the reply is saved: Send shows a spinner and cannot be used again.
 */
export const Sending: Story = {
	args: {
		sending: true,
		value: 'I will update the plan.',
		currentUser: { id: 'user-1', name: 'Karen J.', avatarSrc: 'https://i.pravatar.cc/40?img=1' },
		comment: {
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
	},
};

/**
 * Hide the reply field with `readOnly`, e.g. for a resolved thread or a viewer who cannot reply.
 */
export const ReadOnly: Story = {
	args: {
		readOnly: true,
		maxHeight: 320,
		currentUser: { id: 'user-1', name: 'Karen J.', avatarSrc: 'https://i.pravatar.cc/40?img=1' },
		comment: {
			id: 'comment-1',
			numericId: 63,
			author: { id: 'user-1', name: 'Karen J.', avatarSrc: 'https://i.pravatar.cc/40?img=1' },
			createdAt: new Date('2026-02-09T09:00:00Z'),
			isResolved: true,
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
	},
};

/**
 * Translate the bubble with `locale` and its messages with `locale.message`.
 */
export const Localized: Story = {
	parameters: {
		docs: { source: { type: 'code' } },
	},
	render: (args) => (
		<DsCommentBubble
			{...args}
			formatTimestamp={(date) => date.toLocaleDateString('de-DE')}
			locale={{
				reply: 'Antworten',
				send: 'Senden',
				close: 'Schließen',
				threadLabel: (numericId) => `Unterhaltung ${String(numericId)}`,
				message: { edit: 'Bearbeiten', save: 'Speichern', cancel: 'Abbrechen' },
			}}
			currentUser={{ id: 'user-1', name: 'Karen J.', avatarSrc: 'https://i.pravatar.cc/40?img=1' }}
			comment={{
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
			}}
		/>
	),
};

/**
 * The main bubble states side by side for visual comparison.
 */
export const AllStates: Story = {
	tags: ['!manifest'],
	parameters: {
		docs: { canvas: { sourceState: 'none' } },
	},
	render: () => (
		<DsStack gap="var(--xl)" alignItems="flex-start">
			<DsStack direction="column" gap="var(--sm)">
				<DsTypography variant="body-sm-md" color="secondary">
					Initial
				</DsTypography>
				<DsCommentBubble value="" />
			</DsStack>
			<DsStack direction="column" gap="var(--sm)">
				<DsTypography variant="body-sm-md" color="secondary">
					Typing
				</DsTypography>
				<DsCommentBubble value="This is a comment..." />
			</DsStack>
			<DsStack direction="column" gap="var(--sm)">
				<DsTypography variant="body-sm-md" color="secondary">
					Thread
				</DsTypography>
				<DsCommentBubble comment={createMockComment()} currentUser={currentUser} />
			</DsStack>
		</DsStack>
	),
};

const SIMULATED_SAVE_MS = 800;

/**
 * Fully interactive flow: type to compose, send to create a thread, then add replies,
 * edit (saving takes a moment) or delete messages, and resolve, unresolve or delete the thread.
 */
export const Interactive: Story = {
	tags: ['!manifest'],
	parameters: {
		docs: { canvas: { sourceState: 'none' } },
	},
	render: function InteractiveStory() {
		const [value, setValue] = useState('');
		const [actionRequired, setActionRequired] = useState(false);
		const [comment, setComment] = useState<CommentData | undefined>(undefined);
		const [editingMessageId, setEditingMessageId] = useState<string | null>(null);

		const handleSend = (content: string, isActionRequired: boolean) => {
			setComment((prev) => {
				const message = {
					id: `msg-${String(Date.now())}`,
					author: currentUser,
					content,
					createdAt: new Date(),
				};

				if (!prev) {
					setActionRequired(isActionRequired);
					return {
						id: 'comment-1',
						numericId: 63,
						author: currentUser,
						createdAt: new Date(),
						isResolved: false,
						messages: [{ ...message, isInitialMessage: true }],
					};
				}

				return { ...prev, messages: [...prev.messages, message] };
			});
			setValue('');
		};

		const handleEditMessage = async (messageId: string, newContent: string) => {
			await new Promise((resolve) => setTimeout(resolve, SIMULATED_SAVE_MS));

			setComment((prev) =>
				prev
					? {
							...prev,
							messages: prev.messages.map((msg) =>
								msg.id === messageId ? { ...msg, content: newContent } : msg,
							),
						}
					: prev,
			);
		};

		const handleDeleteMessage = (messageId: string) => {
			setComment((prev) =>
				prev ? { ...prev, messages: prev.messages.filter((msg) => msg.id !== messageId) } : prev,
			);
		};

		const handleMessageResolvedChange = (messageId: string, isResolved: boolean) => {
			setComment((prev) =>
				prev
					? {
							...prev,
							messages: prev.messages.map((msg) => (msg.id === messageId ? { ...msg, isResolved } : msg)),
						}
					: prev,
			);
		};

		const handleResolvedChange = (isResolved: boolean) => {
			setComment((prev) => (prev ? { ...prev, isResolved } : prev));
		};

		const handleClose = () => {
			setComment(undefined);
			setValue('');
			setActionRequired(false);
			setEditingMessageId(null);
		};

		return (
			<DsCommentBubble
				comment={comment}
				currentUser={currentUser}
				referenceTag="Resource allocation"
				value={value}
				onValueChange={setValue}
				actionRequired={actionRequired}
				onActionRequiredChange={setActionRequired}
				onSend={handleSend}
				onEditMessage={handleEditMessage}
				onDeleteMessage={handleDeleteMessage}
				onMessageMarkUnread={fn().mockName('onMessageMarkUnread')}
				onMessageResolved={(messageId) => handleMessageResolvedChange(messageId, true)}
				onMessageUnresolved={(messageId) => handleMessageResolvedChange(messageId, false)}
				editingMessageId={editingMessageId}
				onEditingMessageIdChange={setEditingMessageId}
				onClose={handleClose}
				onResolve={() => handleResolvedChange(true)}
				onUnresolve={() => handleResolvedChange(false)}
				onEdit={() => setEditingMessageId(comment?.messages[0]?.id ?? null)}
				onToggleActionRequired={() => setActionRequired((prev) => !prev)}
				onForward={fn().mockName('onForward')}
				onMarkUnread={fn().mockName('onMarkUnread')}
				onCopyLink={fn().mockName('onCopyLink')}
				onDelete={handleClose}
			/>
		);
	},
};
