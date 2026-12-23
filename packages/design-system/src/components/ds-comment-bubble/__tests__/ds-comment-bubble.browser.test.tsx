// cspell:ignore gestern antworten senden unterhaltung speichern abbrechen nachricht bearbeiten
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { DsCommentBubble, DsCommentThread } from '../index';
import type { CommentData, CommentAuthor } from '../../ds-comment-card';

const currentUser: CommentAuthor = {
	id: 'user-1',
	name: 'Karen J.',
	avatarSrc: 'https://i.pravatar.cc/40?img=1',
};

const createMockComment = (overrides: Partial<CommentData> = {}): CommentData => ({
	id: 'comment-1',
	numericId: 63,
	author: currentUser,
	createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
	isResolved: false,
	messages: [
		{
			id: 'msg-1',
			author: currentUser,
			content: 'We need to review the resource allocation for this project.',
			createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
			isInitialMessage: true,
		},
		{
			id: 'msg-2',
			author: currentUser,
			content: 'I think we should consider adjusting the timeline.',
			createdAt: new Date(Date.now() - 20 * 60 * 60 * 1000),
		},
	],
	...overrides,
});

const createThread = (id: string) =>
	createMockComment({
		id,
		messages: createMockComment().messages.map((message) => ({
			...message,
			id: `${id}-${message.id}`,
		})),
	});

const MAX_HEIGHT = 300;

describe('DsCommentBubble', () => {
	it('should render initial state with placeholder', async () => {
		await page.render(<DsCommentBubble />);

		const textarea = page.getByRole('textbox', { name: /add a comment/i });

		await expect.element(textarea).toBeInTheDocument();
		await expect.element(textarea).toHaveAttribute('placeholder', 'Add a comment');
	});

	it('should show action required checkbox and enabled send button when typing', async () => {
		await page.render(<DsCommentBubble value="This is a new comment..." />);

		const checkbox = page.getByRole('checkbox', { name: /action required/i });
		const sendButton = page.getByRole('button', { name: /send/i });

		await expect.element(checkbox).toBeInTheDocument();
		await expect.element(sendButton).toBeEnabled();
	});

	it('should show checked action required checkbox', async () => {
		await page.render(<DsCommentBubble value="This needs attention!" actionRequired />);

		const checkbox = page.getByRole('checkbox', { name: /action required/i });
		const sendButton = page.getByRole('button', { name: /send/i });

		await expect.element(checkbox).toBeChecked();
		await expect.element(sendButton).toBeEnabled();
	});

	it('should hide action required checkbox when hideActionRequired is set', async () => {
		await page.render(<DsCommentBubble value="This is a new comment..." hideActionRequired />);

		const checkbox = page.getByRole('checkbox', { name: /action required/i });
		const sendButton = page.getByRole('button', { name: /send/i });

		await expect.element(checkbox).not.toBeInTheDocument();
		await expect.element(sendButton).toBeEnabled();
	});

	it('should render thread dialog', async () => {
		await page.render(<DsCommentBubble comment={createMockComment()} currentUser={currentUser} />);

		const dialog = page.getByRole('dialog', { name: /comment thread #63/i });

		await expect.element(dialog).toBeInTheDocument();
	});

	it('should render thread with action required badge', async () => {
		await page.render(
			<DsCommentBubble comment={createMockComment()} currentUser={currentUser} actionRequired />,
		);

		const dialog = page.getByRole('dialog', { name: /comment thread #63/i });

		await expect.element(dialog).toBeInTheDocument();
	});

	it('should hide action required badge in thread when hideActionRequired is set', async () => {
		await page.render(
			<DsCommentBubble
				comment={createMockComment()}
				currentUser={currentUser}
				hideActionRequired
				actionRequired
			/>,
		);

		const dialog = page.getByRole('dialog', { name: /comment thread #63/i });
		const badge = page.getByText('Action required');

		await expect.element(dialog).toBeInTheDocument();
		await expect.element(badge).not.toBeInTheDocument();
	});

	it('should call onSend when send button is clicked', async () => {
		const onSend = vi.fn();

		await page.render(<DsCommentBubble value="Test message to send" onSend={onSend} />);

		await page.getByRole('button', { name: /send/i }).click();

		expect(onSend).toHaveBeenCalledWith('Test message to send', false);
	});

	it('should call onSend when Enter key is pressed', async () => {
		const onSend = vi.fn();

		await page.render(<DsCommentBubble value="Enter key message" onSend={onSend} />);

		const textarea = page.getByRole('textbox');

		await textarea.click();
		await userEvent.keyboard('{Enter}');

		expect(onSend).toHaveBeenCalledWith('Enter key message', false);
	});

	it('should disable send button when value is empty', async () => {
		await page.render(<DsCommentBubble value="" />);

		const sendButton = page.getByRole('button', { name: /send/i });

		await expect.element(sendButton).toBeDisabled();
	});

	it('should disable send button in thread when value is empty', async () => {
		await page.render(<DsCommentBubble comment={createMockComment()} currentUser={currentUser} value="" />);

		const sendButton = page.getByRole('button', { name: /send/i });

		await expect.element(sendButton).toBeDisabled();
	});

	it('should enable send button in thread and call onSend on click', async () => {
		const onSend = vi.fn();

		await page.render(
			<DsCommentBubble
				comment={createMockComment()}
				currentUser={currentUser}
				value="A reply"
				onSend={onSend}
			/>,
		);

		const sendButton = page.getByRole('button', { name: /send/i });

		await expect.element(sendButton).toBeEnabled();

		await sendButton.click();

		expect(onSend).toHaveBeenCalledWith('A reply', false);
	});

	it('should call onClose when close button is clicked in thread', async () => {
		const onClose = vi.fn();

		await page.render(
			<DsCommentBubble comment={createMockComment()} currentUser={currentUser} onClose={onClose} />,
		);

		await page.getByRole('button', { name: /close/i }).click();

		expect(onClose).toHaveBeenCalledOnce();
	});

	it('should call onResolve when resolve button is clicked in thread', async () => {
		const onResolve = vi.fn();

		await page.render(
			<DsCommentBubble comment={createMockComment()} currentUser={currentUser} onResolve={onResolve} />,
		);

		await page.getByRole('button', { name: 'Resolve' }).click();

		expect(onResolve).toHaveBeenCalledOnce();
	});

	it('should call onValueChange when typing in textarea', async () => {
		const onValueChange = vi.fn();

		await page.render(
			<DsCommentBubble
				comment={createMockComment()}
				currentUser={currentUser}
				value=""
				onValueChange={onValueChange}
			/>,
		);

		const textarea = page.getByRole('textbox', { name: /reply/i });

		await textarea.fill('new text');

		expect(onValueChange).toHaveBeenCalled();
	});

	it('should render initial state as dialog with correct label', async () => {
		await page.render(<DsCommentBubble referenceTag="My tag" />);

		const dialog = page.getByRole('dialog', { name: /add new comment/i });

		await expect.element(dialog).toBeInTheDocument();
	});

	it('should show reference tag and comment id in thread', async () => {
		await page.render(
			<DsCommentBubble
				comment={createMockComment()}
				currentUser={currentUser}
				referenceTag="Resource allocation"
			/>,
		);

		await expect.element(page.getByText('Resource allocation', { exact: true })).toBeInTheDocument();
		await expect.element(page.getByText('#63')).toBeInTheDocument();
	});

	it('should not render the header menu when no menu callback is passed', async () => {
		await page.render(
			<DsCommentBubble comment={createMockComment()} currentUser={currentUser} onClose={vi.fn()} />,
		);

		await expect.element(page.getByRole('button', { name: 'Close' })).toBeInTheDocument();
		await expect.element(page.getByRole('button', { name: 'More actions' }).first()).not.toBeInTheDocument();
	});

	it('should render only the header menu items whose callbacks are passed', async () => {
		const onEdit = vi.fn();

		await page.render(
			<DsCommentBubble
				comment={createMockComment()}
				currentUser={currentUser}
				onEdit={onEdit}
				onCopyLink={vi.fn()}
			/>,
		);

		await page.getByRole('button', { name: 'More actions' }).first().click();

		await expect.element(page.getByRole('menuitem', { name: 'Copy link' })).toBeInTheDocument();
		await expect.element(page.getByRole('menuitem', { name: 'Forward' })).not.toBeInTheDocument();
		await expect.element(page.getByRole('menuitem', { name: 'Delete' })).not.toBeInTheDocument();
		await expect.element(page.getByRole('menuitem', { name: /require action/i })).not.toBeInTheDocument();

		await page.getByRole('menuitem', { name: 'Edit' }).click();

		expect(onEdit).toHaveBeenCalledOnce();
	});

	it('should call onUnresolve from the resolve button of a resolved thread', async () => {
		const onUnresolve = vi.fn();

		await page.render(
			<DsCommentBubble
				comment={createMockComment({ isResolved: true })}
				currentUser={currentUser}
				onResolve={vi.fn()}
				onUnresolve={onUnresolve}
			/>,
		);

		await page.getByRole('button', { name: 'Unresolve' }).click();

		expect(onUnresolve).toHaveBeenCalledOnce();
	});

	it('should open and close the message editor from editingMessageId', async () => {
		const onEditingMessageIdChange = vi.fn();

		const { rerender } = await page.render(
			<DsCommentBubble
				comment={createMockComment()}
				currentUser={currentUser}
				editingMessageId={null}
				onEditingMessageIdChange={onEditingMessageIdChange}
				onEditMessage={vi.fn()}
			/>,
		);

		await expect.element(page.getByRole('button', { name: 'Save' })).not.toBeInTheDocument();

		await rerender(
			<DsCommentBubble
				comment={createMockComment()}
				currentUser={currentUser}
				editingMessageId="msg-2"
				onEditingMessageIdChange={onEditingMessageIdChange}
				onEditMessage={vi.fn()}
			/>,
		);

		await expect.element(page.getByRole('textbox')).toHaveLength(2);
		await expect
			.element(page.getByRole('textbox').first())
			.toHaveValue('I think we should consider adjusting the timeline.');

		await page.getByRole('button', { name: 'Cancel' }).click();

		expect(onEditingMessageIdChange).toHaveBeenCalledWith(null);
	});

	it('should keep the editor open with an error when onEditMessage rejects', async () => {
		const onEditMessage = vi.fn(() => Promise.reject(new Error('Network')));

		await page.render(
			<DsCommentBubble
				comment={createMockComment()}
				currentUser={currentUser}
				onEditMessage={onEditMessage}
			/>,
		);

		await page.getByRole('button', { name: 'More actions' }).first().click();
		await page.getByRole('menuitem', { name: 'Edit' }).click();

		const editor = page.getByRole('textbox').nth(0);

		await userEvent.fill(editor, 'Edited text');
		await page.getByRole('button', { name: 'Save' }).click();

		expect(onEditMessage).toHaveBeenCalledWith('msg-1', 'Edited text');
		await expect
			.element(page.getByText('Could not save your changes. Try again.'))
			.toHaveAttribute('role', 'alert');
		await expect.element(editor).toHaveValue('Edited text');
	});

	it('should keep a newly opened editor open when an earlier save settles', async () => {
		let settle: () => void = () => undefined;
		const onEditMessage = vi.fn(
			() =>
				new Promise<void>((resolve) => {
					settle = resolve;
				}),
		);

		await page.render(
			<DsCommentBubble
				comment={createMockComment()}
				currentUser={currentUser}
				onEditMessage={onEditMessage}
			/>,
		);

		await page.getByRole('button', { name: 'More actions' }).first().click();
		await page.getByRole('menuitem', { name: 'Edit' }).click();
		await userEvent.fill(page.getByRole('textbox').first(), 'Edited first message');
		await page.getByRole('button', { name: 'Save' }).click();

		await page.getByRole('button', { name: 'More actions' }).first().click();
		await page.getByRole('menuitem', { name: 'Edit' }).click();

		settle();

		await expect.element(page.getByRole('button', { name: 'Save' })).toBeInTheDocument();
		await expect
			.element(page.getByRole('textbox').first())
			.toHaveValue('I think we should consider adjusting the timeline.');
	});

	it('should keep an earlier editor and its text when its save rejects after another editor opens', async () => {
		let fail: () => void = () => undefined;
		const onEditMessage = vi.fn(
			() =>
				new Promise<void>((_, reject) => {
					fail = () => reject(new Error('Network'));
				}),
		);

		await page.render(
			<DsCommentBubble
				comment={createMockComment()}
				currentUser={currentUser}
				onEditMessage={onEditMessage}
			/>,
		);

		await page.getByRole('button', { name: 'More actions' }).first().click();
		await page.getByRole('menuitem', { name: 'Edit' }).click();
		await userEvent.fill(page.getByRole('textbox').first(), 'Edited first message');
		await page.getByRole('button', { name: 'Save' }).click();

		await page.getByRole('button', { name: 'More actions' }).first().click();
		await page.getByRole('menuitem', { name: 'Edit' }).click();

		fail();

		await expect
			.element(page.getByRole('alert'))
			.toHaveTextContent('Could not save your changes. Try again.');
		await expect.element(page.getByRole('textbox').first()).toHaveValue('Edited first message');
		await expect
			.element(page.getByRole('textbox').nth(1))
			.toHaveValue('I think we should consider adjusting the timeline.');

		await page.getByRole('button', { name: 'Cancel' }).first().click();

		await expect.element(page.getByRole('button', { name: 'Cancel' })).toHaveLength(1);
		await expect
			.element(page.getByRole('textbox').first())
			.toHaveValue('I think we should consider adjusting the timeline.');
	});

	it('should fit a short thread and scroll a long one as a whole when maxHeight is set', async () => {
		const messages = Array.from({ length: 20 }, (_, index) => ({
			id: `msg-${String(index)}`,
			author: currentUser,
			content: `Message ${String(index)}`,
			createdAt: new Date(),
		}));

		const { rerender } = await page.render(
			<DsCommentBubble
				comment={createMockComment({ messages: messages.slice(0, 1) })}
				maxHeight={MAX_HEIGHT}
				value="Reply"
			/>,
		);

		const bubble = page.getByRole('dialog');

		expect(bubble.element().getBoundingClientRect().height).toBeLessThan(MAX_HEIGHT);

		await rerender(
			<DsCommentBubble
				comment={createMockComment({ messages })}
				maxHeight={MAX_HEIGHT}
				value={'Long reply\n'.repeat(60)}
			/>,
		);

		const bubbleRect = bubble.element().getBoundingClientRect();
		const sendRect = page.getByRole('button', { name: 'Send' }).element().getBoundingClientRect();

		expect(bubbleRect.height).toBeLessThanOrEqual(MAX_HEIGHT);
		expect(sendRect.bottom).toBeLessThanOrEqual(bubbleRect.bottom);

		await expect.element(page.getByText('Message 19')).toBeInViewport();
		await expect.element(page.getByText('Message 0', { exact: true })).not.toBeInViewport();
	});

	it('should block a second send while sending', async () => {
		const onSend = vi.fn();

		await page.render(
			<DsCommentBubble comment={createMockComment()} value="A reply" sending onSend={onSend} />,
		);

		const send = page.getByRole('button', { name: 'Send' });

		await expect.element(send).toBeDisabled();
		await expect.element(send).toHaveAttribute('aria-busy', 'true');

		await page.getByRole('textbox', { name: 'Reply' }).click();
		await userEvent.keyboard('{Enter}');

		expect(onSend).not.toHaveBeenCalled();
	});

	it('should hide the reply field of a read-only thread', async () => {
		await page.render(<DsCommentBubble comment={createMockComment()} readOnly />);

		await expect.element(page.getByText(/resource allocation/)).toBeInTheDocument();
		await expect.element(page.getByRole('textbox')).not.toBeInTheDocument();
		await expect.element(page.getByRole('button', { name: 'Send' })).not.toBeInTheDocument();
	});

	it('should let canModifyMessage decide which messages can be edited', async () => {
		await page.render(
			<DsCommentBubble
				comment={createMockComment()}
				currentUser={{ id: 'admin', name: 'Admin' }}
				canModifyMessage={(message) => message.id === 'msg-2'}
				onEditMessage={vi.fn()}
			/>,
		);

		await page.getByRole('button', { name: 'More actions' }).click();
		await page.getByRole('menuitem', { name: 'Edit' }).click();

		await expect
			.element(page.getByRole('textbox').first())
			.toHaveValue('I think we should consider adjusting the timeline.');
	});

	it('should pass the click to onClose', async () => {
		const onClose = vi.fn<(event: MouseEvent) => void>();

		const { rerender } = await page.render(
			<>
				<button type="button">Outside</button>
				<DsCommentBubble onClose={onClose} />
			</>,
		);

		await page.getByRole('button', { name: 'Outside' }).click();

		expect(onClose.mock.lastCall?.[0].target).toBe(page.getByRole('button', { name: 'Outside' }).element());

		await rerender(<DsCommentBubble comment={createMockComment()} onClose={onClose} />);
		await page.getByRole('button', { name: 'Close' }).click();

		expect(onClose.mock.lastCall?.[0]).toBeInstanceOf(MouseEvent);
	});

	it('should not reopen a message editor after switching threads and back', async () => {
		const renderBubble = (id: string) => (
			<DsCommentBubble comment={createThread(id)} currentUser={currentUser} onEditMessage={vi.fn()} />
		);

		const { rerender } = await page.render(renderBubble('first'));

		await page.getByRole('button', { name: 'More actions' }).first().click();
		await page.getByRole('menuitem', { name: 'Edit' }).click();
		await expect.element(page.getByRole('button', { name: 'Save' })).toBeInTheDocument();

		await rerender(renderBubble('second'));
		await rerender(renderBubble('first'));

		await expect.element(page.getByRole('button', { name: 'Save' })).not.toBeInTheDocument();
	});

	it('should enable the resolve button of the next thread while the previous one is still resolving', async () => {
		const renderBubble = (id: string) => (
			<DsCommentBubble comment={createThread(id)} onResolve={() => new Promise(() => undefined)} />
		);
		const resolveButton = page.getByRole('button', { name: 'Resolve' });

		const { rerender } = await page.render(renderBubble('first'));

		await resolveButton.click();
		await expect.element(resolveButton).toBeDisabled();

		await rerender(renderBubble('second'));

		await expect.element(resolveButton).toBeEnabled();
	});

	it('should translate the bubble and its messages', async () => {
		await page.render(
			<DsCommentBubble
				comment={createMockComment()}
				currentUser={currentUser}
				editingMessageId="msg-1"
				onEditMessage={vi.fn()}
				formatTimestamp={() => 'gestern'}
				locale={{
					reply: 'Antworten',
					send: 'Senden',
					threadLabel: (numericId) => `Unterhaltung ${String(numericId)}`,
					message: { save: 'Speichern', cancel: 'Abbrechen' },
				}}
			/>,
		);

		await expect.element(page.getByRole('dialog', { name: 'Unterhaltung 63' })).toBeInTheDocument();
		await expect.element(page.getByRole('textbox', { name: 'Antworten' })).toBeInTheDocument();
		await expect.element(page.getByRole('button', { name: 'Senden' })).toBeInTheDocument();
		await expect.element(page.getByRole('button', { name: 'Speichern' })).toBeInTheDocument();
		await expect.element(page.getByText('gestern').first()).toBeInTheDocument();
	});

	it('should expose comment and message ids and a test id', async () => {
		const comment = createMockComment();

		await page.render(<DsCommentBubble comment={comment} data-testid="bubble" />);

		const bubble = page.getByTestId('bubble');

		await expect.element(bubble).toHaveAttribute('data-comment-id', 'comment-1');

		const messageIds = Array.from(bubble.element().querySelectorAll<HTMLElement>('[data-message-id]')).map(
			(message) => message.dataset.messageId,
		);

		expect(messageIds).toEqual(comment.messages.map(({ id }) => id));
	});

	it('should forward data attributes to the thread root', async () => {
		const { messages, author } = createMockComment();

		await page.render(<DsCommentThread messages={messages} commentAuthor={author} data-testid="thread" />);

		await expect.element(page.getByTestId('thread').getByText(/We need to review/)).toBeInTheDocument();
	});

	it('should keep the editor of the current thread when a save from the previous thread settles', async () => {
		let settle: () => void = () => undefined;
		const save = new Promise<void>((resolve) => {
			settle = resolve;
		});
		const onEditMessage = vi.fn(() => save);
		const onEditingMessageIdChange = vi.fn<(messageId: string | null) => void>();

		const Controlled = ({ threadId }: { threadId: string }) => {
			const [editingMessageId, setEditingMessageId] = useState<string | null>(null);

			return (
				<DsCommentBubble
					comment={createThread(threadId)}
					currentUser={currentUser}
					editingMessageId={editingMessageId}
					onEditingMessageIdChange={(messageId) => {
						onEditingMessageIdChange(messageId);
						setEditingMessageId(messageId);
					}}
					onEditMessage={onEditMessage}
				/>
			);
		};

		const openFirstEditor = async () => {
			await page.getByRole('button', { name: 'More actions' }).first().click();
			await page.getByRole('menuitem', { name: 'Edit' }).click();
		};

		const { rerender } = await page.render(<Controlled threadId="first" />);

		await openFirstEditor();
		await userEvent.fill(page.getByRole('textbox').first(), 'Edited in the first thread');
		await page.getByRole('button', { name: 'Save' }).click();

		await rerender(<Controlled threadId="second" />);
		await openFirstEditor();
		await userEvent.fill(page.getByRole('textbox').first(), 'Draft in the second thread');

		expect(onEditMessage).toHaveBeenCalledOnce();
		onEditingMessageIdChange.mockClear();
		settle();
		await save;
		await new Promise((resolve) => setTimeout(resolve));

		expect(onEditingMessageIdChange).not.toHaveBeenCalled();
		await expect.element(page.getByRole('textbox').first()).toHaveValue('Draft in the second thread');
	});

	it('should close a controlled editor when switching threads and not reopen it', async () => {
		const Controlled = ({ threadId }: { threadId: string }) => {
			const [editingMessageId, setEditingMessageId] = useState<string | null>('first-msg-1');

			return (
				<DsCommentBubble
					comment={createThread(threadId)}
					currentUser={currentUser}
					editingMessageId={editingMessageId}
					onEditingMessageIdChange={setEditingMessageId}
					onEditMessage={vi.fn()}
				/>
			);
		};

		const { rerender } = await page.render(<Controlled threadId="first" />);

		await expect.element(page.getByRole('button', { name: 'Save' })).toBeInTheDocument();

		await rerender(<Controlled threadId="second" />);
		await rerender(<Controlled threadId="first" />);

		await expect.element(page.getByRole('button', { name: 'Save' })).not.toBeInTheDocument();
	});

	it('should report a closed editor when switching threads without editingMessageId', async () => {
		const onEditingMessageIdChange = vi.fn();
		const renderBubble = (threadId: string) => (
			<DsCommentBubble
				comment={createThread(threadId)}
				currentUser={currentUser}
				onEditingMessageIdChange={onEditingMessageIdChange}
				onEditMessage={vi.fn()}
			/>
		);

		const { rerender } = await page.render(renderBubble('first'));

		await page.getByRole('button', { name: 'More actions' }).first().click();
		await page.getByRole('menuitem', { name: 'Edit' }).click();
		expect(onEditingMessageIdChange).toHaveBeenLastCalledWith('first-msg-1');

		await rerender(renderBubble('second'));

		expect(onEditingMessageIdChange).toHaveBeenLastCalledWith(null);
	});

	it('should keep an editor that the app opens together with the new thread', async () => {
		const onEditingMessageIdChange = vi.fn();
		const renderBubble = (threadId: string) => (
			<DsCommentBubble
				comment={createThread(threadId)}
				currentUser={currentUser}
				editingMessageId={`${threadId}-msg-1`}
				onEditingMessageIdChange={onEditingMessageIdChange}
				onEditMessage={vi.fn()}
			/>
		);

		const { rerender } = await page.render(renderBubble('first'));

		await rerender(renderBubble('second'));

		await expect.element(page.getByRole('button', { name: 'Save' })).toBeInTheDocument();
		expect(onEditingMessageIdChange).not.toHaveBeenCalled();
	});

	it('should keep the size of the send and resolve buttons while they are pending', async () => {
		const renderBubble = (sending: boolean) => (
			<DsCommentBubble
				comment={createMockComment()}
				value="A reply"
				sending={sending}
				onResolve={() => new Promise(() => undefined)}
			/>
		);
		const getSize = (name: string) => {
			const { width, height } = page.getByRole('button', { name }).element().getBoundingClientRect();

			return { width, height };
		};

		const { rerender } = await page.render(renderBubble(false));

		const sendSize = getSize('Send');
		const resolveSize = getSize('Resolve');

		await rerender(renderBubble(true));
		await page.getByRole('button', { name: 'Resolve' }).click();
		await expect.element(page.getByRole('button', { name: 'Resolve' })).toHaveAttribute('aria-busy', 'true');

		expect(getSize('Send')).toEqual(sendSize);
		expect(getSize('Resolve')).toEqual(resolveSize);
	});

	it('should show the sending spinner in the main icon color', async () => {
		await page.render(<DsCommentBubble comment={createMockComment()} value="A reply" sending />);

		const arc = page.getByRole('button', { name: 'Send' }).element().querySelector('circle');
		const probe = document.createElement('span');

		probe.style.color = 'var(--icon-main)';
		document.body.append(probe);

		expect(arc && getComputedStyle(arc).stroke).toBe(getComputedStyle(probe).color);

		probe.remove();
	});

	it('should fit a multi-line draft again after read-only is turned off', async () => {
		const renderBubble = (readOnly: boolean) => (
			<DsCommentBubble comment={createMockComment()} value={'Line\n'.repeat(5)} readOnly={readOnly} />
		);
		const getHeight = () =>
			page.getByRole('textbox', { name: 'Reply' }).element().getBoundingClientRect().height;

		const { rerender } = await page.render(renderBubble(false));
		const height = getHeight();

		await rerender(renderBubble(true));
		await rerender(renderBubble(false));

		expect(getHeight()).toBe(height);
	});

	it('should name the message editor', async () => {
		const renderBubble = (editMessage?: string) => (
			<DsCommentBubble
				comment={createMockComment()}
				currentUser={currentUser}
				editingMessageId="msg-1"
				onEditMessage={vi.fn()}
				locale={editMessage ? { message: { editMessage } } : undefined}
			/>
		);

		const { rerender } = await page.render(renderBubble());

		await expect.element(page.getByRole('textbox', { name: 'Edit message' })).toBeInTheDocument();

		await rerender(renderBubble('Nachricht bearbeiten'));

		await expect.element(page.getByRole('textbox', { name: 'Nachricht bearbeiten' })).toBeInTheDocument();
	});
});
