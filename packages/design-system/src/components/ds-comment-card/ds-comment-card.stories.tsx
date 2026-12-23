// cspell:ignore weitere aktionen bearbeiten löschen erledigen kommentar antwort antworten
import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { DsCommentCard } from './index';
import { DsButtonV3 } from '../ds-button-v3';
import { DsStack } from '../ds-stack';
import { DsTypography } from '../ds-typography';
import { commentCardActionsVisibilities, type CommentData } from './ds-comment-card.types';

const author = {
	id: 'user-1',
	name: 'Karen J.',
	avatarSrc: 'https://i.pravatar.cc/40?img=1',
};

// Shared builder for the visual-only showcase (excluded from docs snippets). Manifest
// stories inline their comment literal instead so the snippets stay ready to copy.
const createMockComment = (overrides: Partial<CommentData> = {}): CommentData => ({
	id: 'comment-1',
	numericId: 63,
	author,
	createdAt: new Date('2026-02-09T10:00:00Z'),
	isResolved: false,
	messages: [
		{
			id: 'msg-1',
			author,
			content: 'We need to review the resource allocation for this project before the next sprint.',
			createdAt: new Date('2026-02-09T10:00:00Z'),
			isInitialMessage: true,
		},
		{
			id: 'msg-2',
			author: { id: 'user-2', name: 'John D.', avatarSrc: 'https://i.pravatar.cc/40?img=2' },
			content: 'Thanks for the feedback!',
			createdAt: new Date('2026-02-09T12:00:00Z'),
		},
	],
	...overrides,
});

const meta: Meta<typeof DsCommentCard> = {
	title: 'Components/Comments/CommentCard',
	component: DsCommentCard,
	parameters: {
		layout: 'centered',
	},
	decorators: [
		(Story) => (
			<DsStack width="484px">
				<Story />
			</DsStack>
		),
	],
	argTypes: {
		overflow: {
			control: 'select',
			options: ['hidden', 'displayed'],
		},
		actionsVisibility: { control: 'select', options: commentCardActionsVisibilities },
		comment: { table: { disable: true } },
		className: { table: { disable: true } },
		style: { table: { disable: true } },
	},
	args: {
		onClick: fn(),
		onResolve: fn(),
		onUnresolve: fn(),
		onEdit: fn(),
		onDelete: fn(),
	},
};

export default meta;
type Story = StoryObj<typeof DsCommentCard>;

/**
 * Standard card summarizing a thread: author, relative timestamp, message preview,
 * and reply count. Long previews truncate by default.
 */
export const Default: Story = {
	args: {
		comment: {
			id: 'comment-1',
			numericId: 63,
			author: { id: 'user-1', name: 'Karen J.', avatarSrc: 'https://i.pravatar.cc/40?img=1' },
			createdAt: new Date('2026-02-09T10:00:00Z'),
			isResolved: false,
			messages: [
				{
					id: 'msg-1',
					author: { id: 'user-1', name: 'Karen J.', avatarSrc: 'https://i.pravatar.cc/40?img=1' },
					content: 'We need to review the resource allocation for this project before the next sprint.',
					createdAt: new Date('2026-02-09T10:00:00Z'),
					isInitialMessage: true,
				},
				{
					id: 'msg-2',
					author: { id: 'user-2', name: 'John D.', avatarSrc: 'https://i.pravatar.cc/40?img=2' },
					content: 'Thanks for the feedback!',
					createdAt: new Date('2026-02-09T12:00:00Z'),
				},
			],
		},
	},
};

/**
 * Flagged card. Set `isActionRequired` on the comment to surface the action-required
 * treatment so it stands out in a list.
 */
export const ActionRequired: Story = {
	args: {
		comment: {
			id: 'comment-1',
			numericId: 63,
			author: { id: 'user-1', name: 'Karen J.', avatarSrc: 'https://i.pravatar.cc/40?img=1' },
			createdAt: new Date('2026-02-09T10:00:00Z'),
			isResolved: false,
			isActionRequired: true,
			messages: [
				{
					id: 'msg-1',
					author: { id: 'user-1', name: 'Karen J.', avatarSrc: 'https://i.pravatar.cc/40?img=1' },
					content: 'We need to review the resource allocation for this project before the next sprint.',
					createdAt: new Date('2026-02-09T10:00:00Z'),
					isInitialMessage: true,
				},
			],
		},
	},
};

/**
 * Resolved thread. The card is muted and its resolve button switches to unresolve,
 * calling `onUnresolve`.
 */
export const Resolved: Story = {
	args: {
		comment: {
			id: 'comment-1',
			numericId: 63,
			author: { id: 'user-1', name: 'Karen J.', avatarSrc: 'https://i.pravatar.cc/40?img=1' },
			createdAt: new Date('2026-02-09T10:00:00Z'),
			isResolved: true,
			messages: [
				{
					id: 'msg-1',
					author: { id: 'user-1', name: 'Karen J.', avatarSrc: 'https://i.pravatar.cc/40?img=1' },
					content: 'We need to review the resource allocation for this project before the next sprint.',
					createdAt: new Date('2026-02-09T10:00:00Z'),
					isInitialMessage: true,
				},
			],
		},
	},
};

/**
 * Selected card. Use `selected` to highlight the thread currently open elsewhere,
 * e.g. in a comment bubble.
 */
export const Selected: Story = {
	args: {
		selected: true,
		comment: {
			id: 'comment-1',
			numericId: 63,
			author: { id: 'user-1', name: 'Karen J.', avatarSrc: 'https://i.pravatar.cc/40?img=1' },
			createdAt: new Date('2026-02-09T10:00:00Z'),
			isResolved: false,
			messages: [
				{
					id: 'msg-1',
					author: { id: 'user-1', name: 'Karen J.', avatarSrc: 'https://i.pravatar.cc/40?img=1' },
					content: 'We need to review the resource allocation for this project before the next sprint.',
					createdAt: new Date('2026-02-09T10:00:00Z'),
					isInitialMessage: true,
				},
			],
		},
	},
};

/**
 * Non-interactive card. Use while an operation is in flight or when the thread is
 * read-only.
 */
export const Disabled: Story = {
	args: {
		disabled: true,
		comment: {
			id: 'comment-1',
			numericId: 63,
			author: { id: 'user-1', name: 'Karen J.', avatarSrc: 'https://i.pravatar.cc/40?img=1' },
			createdAt: new Date('2026-02-09T10:00:00Z'),
			isResolved: false,
			messages: [
				{
					id: 'msg-1',
					author: { id: 'user-1', name: 'Karen J.', avatarSrc: 'https://i.pravatar.cc/40?img=1' },
					content: 'We need to review the resource allocation for this project before the next sprint.',
					createdAt: new Date('2026-02-09T10:00:00Z'),
					isInitialMessage: true,
				},
			],
		},
	},
};

/**
 * Show the full message body instead of a truncated preview with `overflow="displayed"`.
 */
export const FullMessage: Story = {
	args: {
		overflow: 'displayed',
		comment: {
			id: 'comment-1',
			numericId: 63,
			author: { id: 'user-1', name: 'Karen J.', avatarSrc: 'https://i.pravatar.cc/40?img=1' },
			createdAt: new Date('2026-02-09T10:00:00Z'),
			isResolved: false,
			messages: [
				{
					id: 'msg-1',
					author: { id: 'user-1', name: 'Karen J.', avatarSrc: 'https://i.pravatar.cc/40?img=1' },
					content:
						'We need to review the resource allocation for this project. Adjusting the timeline will ensure we have enough resources for the development phase and keep quality high.',
					createdAt: new Date('2026-02-09T10:00:00Z'),
					isInitialMessage: true,
				},
			],
		},
	},
};

/**
 * A reference chip in the header links the thread back to the entity it annotates.
 */
export const WithReferenceTag: Story = {
	args: {
		comment: {
			id: 'comment-1',
			numericId: 63,
			author: { id: 'user-1', name: 'Karen J.', avatarSrc: 'https://i.pravatar.cc/40?img=1' },
			createdAt: new Date('2026-02-09T10:00:00Z'),
			isResolved: false,
			referenceTag: 'Resource allocation',
			messages: [
				{
					id: 'msg-1',
					author: { id: 'user-1', name: 'Karen J.', avatarSrc: 'https://i.pravatar.cc/40?img=1' },
					content: 'We need to review the resource allocation for this project before the next sprint.',
					createdAt: new Date('2026-02-09T10:00:00Z'),
					isInitialMessage: true,
				},
			],
		},
	},
};

/**
 * Override the default relative time via `formatTimestamp` — here an absolute date.
 */
export const CustomFormatter: Story = {
	parameters: {
		docs: { source: { type: 'code' } },
	},
	render: (args) => (
		<DsCommentCard
			{...args}
			comment={{
				id: 'comment-1',
				numericId: 63,
				author: { id: 'user-1', name: 'Karen J.', avatarSrc: 'https://i.pravatar.cc/40?img=1' },
				createdAt: new Date('2026-02-09T10:00:00Z'),
				isResolved: false,
				messages: [
					{
						id: 'msg-1',
						author: { id: 'user-1', name: 'Karen J.', avatarSrc: 'https://i.pravatar.cc/40?img=1' },
						content: 'We need to review the resource allocation for this project.',
						createdAt: new Date('2026-02-09T10:00:00Z'),
						isInitialMessage: true,
					},
				],
			}}
			formatTimestamp={(date) =>
				date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
			}
		/>
	),
};

/**
 * Name the commented item with `title` and `subtitle`. Long text is cut off after one line.
 */
export const WithTitle: Story = {
	args: {
		comment: {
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
	},
};

/**
 * Add your own actions with `slots.actions`. With `actionsVisibility="always"` they do not
 * depend on hover, which touch and keyboard users do not have.
 */
export const WithCustomActions: Story = {
	args: {
		actionsVisibility: 'always',
		slots: {
			actions: <DsButtonV3 variant="tertiary" size="tiny" icon="keep" aria-label="Pin comment" />,
		},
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
 * Translate every text and accessible name with `locale`, and times with `formatTimestamp`.
 */
export const Localized: Story = {
	parameters: {
		docs: { source: { type: 'code' } },
	},
	render: (args) => (
		<DsCommentCard
			actionsVisibility="always"
			{...args}
			formatTimestamp={(date) => date.toLocaleDateString('de-DE')}
			locale={{
				moreActions: 'Weitere Aktionen',
				edit: 'Bearbeiten',
				delete: 'Löschen',
				resolve: 'Erledigen',
				resolveComment: 'Kommentar erledigen',
				replyCount: (count) => (count === 1 ? '1 Antwort' : `${String(count)} Antworten`),
				cardLabel: (comment) => `Kommentar ${String(comment.numericId)} von ${comment.author.name}`,
			}}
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
 * The main states side by side for visual comparison.
 */
export const AllStates: Story = {
	tags: ['!manifest'],
	parameters: {
		docs: { canvas: { sourceState: 'none' } },
	},
	render: () => (
		<DsStack direction="column" gap="var(--lg)" width="484px">
			<DsStack direction="column" gap="var(--xs)">
				<DsTypography variant="body-sm-md" color="secondary">
					Default
				</DsTypography>
				<DsCommentCard comment={createMockComment()} />
			</DsStack>
			<DsStack direction="column" gap="var(--xs)">
				<DsTypography variant="body-sm-md" color="secondary">
					Action required
				</DsTypography>
				<DsCommentCard comment={createMockComment({ isActionRequired: true })} />
			</DsStack>
			<DsStack direction="column" gap="var(--xs)">
				<DsTypography variant="body-sm-md" color="secondary">
					Disabled
				</DsTypography>
				<DsCommentCard comment={createMockComment()} disabled />
			</DsStack>
			<DsStack direction="column" gap="var(--xs)">
				<DsTypography variant="body-sm-md" color="secondary">
					Resolved
				</DsTypography>
				<DsCommentCard comment={createMockComment({ isResolved: true })} />
			</DsStack>
			<DsStack direction="column" gap="var(--xs)">
				<DsTypography variant="body-sm-md" color="secondary">
					Selected
				</DsTypography>
				<DsCommentCard comment={createMockComment()} selected />
			</DsStack>
			<DsStack direction="column" gap="var(--xs)">
				<DsTypography variant="body-sm-md" color="secondary">
					Full message
				</DsTypography>
				<DsCommentCard comment={createMockComment()} overflow="displayed" />
			</DsStack>
		</DsStack>
	),
};
