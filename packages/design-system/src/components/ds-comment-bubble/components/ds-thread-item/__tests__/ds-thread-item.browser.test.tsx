import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { DsThreadItem, type DsThreadItemProps } from '../index';
import { DsButton } from '../../../../ds-button';

const mockAuthor = {
	id: 'user-1',
	name: 'Karen J.',
	avatarSrc: 'https://i.pravatar.cc/150?img=1',
};

const INITIAL_CONTENT = 'Initial message content.';
const UPDATED_CONTENT = 'Content updated from outside.';

const AVATAR_NAME_GAP = 8;

const authorWithInitials = { id: 'user-1', name: 'Karen J.' };

const getLayout = (content: string) => {
	const avatar = page.getByText('KJ').element().getBoundingClientRect();
	const name = page.getByText(authorWithInitials.name).element().getBoundingClientRect();
	const message = page.getByText(content).element().getBoundingClientRect();

	return { avatar, name, message };
};

const verticalCenter = (rect: DOMRect) => rect.top + rect.height / 2;

const getDefaultArgs = (overrides: Partial<DsThreadItemProps> = {}): DsThreadItemProps => ({
	id: 'msg-1',
	author: mockAuthor,
	content: 'This is a sample message in the comment thread.',
	createdAt: new Date(Date.now() - 3600000),
	isCommentAuthorMessage: true,
	canModify: true,
	onEdit: vi.fn(),
	onDelete: vi.fn(),
	onMarkUnread: vi.fn(),
	onResolved: vi.fn(),
	...overrides,
});

describe('DsThreadItem', () => {
	it('should render author name, content, and timestamp', async () => {
		await page.render(<DsThreadItem {...getDefaultArgs()} />);

		await expect.element(page.getByText('Karen J.')).toBeInTheDocument();
		await expect
			.element(page.getByText('This is a sample message in the comment thread.'))
			.toBeInTheDocument();
		await expect.element(page.getByText(/ago/i)).toBeInTheDocument();
	});

	it('should expose its message id and forward a test id', async () => {
		await page.render(<DsThreadItem {...getDefaultArgs({ id: 'msg-7' })} data-testid="message" />);

		await expect.element(page.getByTestId('message')).toHaveAttribute('data-message-id', 'msg-7');
	});

	it('should render content for a current user message', async () => {
		await page.render(
			<DsThreadItem
				{...getDefaultArgs({
					id: 'msg-2',
					isCommentAuthorMessage: false,
					canModify: false,
					content: 'This is my message, so it appears aligned to the right.',
				})}
			/>,
		);

		await expect
			.element(page.getByText('This is my message, so it appears aligned to the right.'))
			.toBeInTheDocument();
	});

	it('should render a long message', async () => {
		await page.render(
			<DsThreadItem
				{...getDefaultArgs({
					id: 'msg-3',
					content:
						'I think we should consider adjusting the timeline to ensure we have enough resources for the development phase. This will help us maintain quality standards and meet all the project requirements.',
				})}
			/>,
		);

		await expect.element(page.getByText(/adjusting the timeline/i)).toBeInTheDocument();
	});

	it('should show initials and name when author has no avatar', async () => {
		await page.render(
			<DsThreadItem
				{...getDefaultArgs({
					id: 'msg-4',
					author: { id: 'user-2', name: 'John Doe', avatarSrc: undefined },
					content: 'Message from a user without an avatar.',
				})}
			/>,
		);

		await expect.element(page.getByText('JD')).toBeInTheDocument();
		await expect.element(page.getByText('John Doe')).toBeInTheDocument();
	});

	it('should show a recent timestamp for a message posted seconds ago', async () => {
		await page.render(
			<DsThreadItem
				{...getDefaultArgs({
					id: 'msg-5',
					createdAt: new Date(Date.now() - 30000),
					content: 'Just posted this message.',
				})}
			/>,
		);

		await expect.element(page.getByText(/just now|ago/i)).toBeInTheDocument();
	});

	it('should show a day-based timestamp for an old message', async () => {
		await page.render(
			<DsThreadItem
				{...getDefaultArgs({
					id: 'msg-6',
					createdAt: new Date(Date.now() - 86400000 * 3),
					content: 'This message was posted a few days ago.',
				})}
			/>,
		);

		await expect.element(page.getByText(/\d+d ago/i)).toBeInTheDocument();
	});

	it('should render a multiline message', async () => {
		await page.render(
			<DsThreadItem
				{...getDefaultArgs({
					id: 'msg-7',
					content: `Line 1: First line of the message
Line 2: Second line with more details
Line 3: Final line with conclusion`,
				})}
			/>,
		);

		await expect.element(page.getByText(/Line 1: First line/i)).toBeInTheDocument();
	});

	it('should call onEdit with the message id and new content when saving an edit', async () => {
		const onEdit = vi.fn();

		await page.render(<DsThreadItem {...getDefaultArgs({ onEdit })} />);

		await userEvent.click(page.getByRole('button', { name: /more actions/i }));
		await userEvent.click(page.getByRole('menuitem', { name: /edit/i }));

		const textarea = page.getByRole('textbox');
		await expect.element(textarea).toHaveValue('This is a sample message in the comment thread.');

		await userEvent.clear(textarea);
		await userEvent.type(textarea, 'Updated message content');

		await userEvent.click(page.getByRole('button', { name: /save/i }));

		expect(onEdit).toHaveBeenCalledWith('msg-1', 'Updated message content');
	});

	it('should disable the save button when the edited content is empty', async () => {
		await page.render(<DsThreadItem {...getDefaultArgs()} />);

		await userEvent.click(page.getByRole('button', { name: /more actions/i }));
		await userEvent.click(page.getByRole('menuitem', { name: /edit/i }));

		const textarea = page.getByRole('textbox');
		await userEvent.clear(textarea);

		await expect.element(page.getByRole('button', { name: /save/i })).toBeDisabled();
	});

	it('should disable the save button when the content is unchanged', async () => {
		await page.render(<DsThreadItem {...getDefaultArgs()} />);

		await userEvent.click(page.getByRole('button', { name: /more actions/i }));
		await userEvent.click(page.getByRole('menuitem', { name: /edit/i }));

		await expect.element(page.getByRole('button', { name: /save/i })).toBeDisabled();
	});

	it('should call onDelete with the message id when the delete action is clicked', async () => {
		const onDelete = vi.fn();

		await page.render(<DsThreadItem {...getDefaultArgs({ onDelete })} />);

		await userEvent.click(page.getByRole('button', { name: /more actions/i }));
		await userEvent.click(page.getByRole('menuitem', { name: /delete/i }));

		expect(onDelete).toHaveBeenCalledWith('msg-1');
	});

	it('should call onMarkUnread with the message id when the mark as action is clicked', async () => {
		const onMarkUnread = vi.fn();

		await page.render(<DsThreadItem {...getDefaultArgs({ onMarkUnread })} />);

		await userEvent.click(page.getByRole('button', { name: /more actions/i }));
		await userEvent.click(page.getByRole('menuitem', { name: /mark as/i }));

		expect(onMarkUnread).toHaveBeenCalledWith('msg-1');
	});

	it('should call onResolved with the message id when the resolve button is clicked', async () => {
		const onResolved = vi.fn();

		await page.render(<DsThreadItem {...getDefaultArgs({ onResolved })} />);

		await userEvent.click(page.getByRole('button', { name: /mark message as resolved/i }));

		expect(onResolved).toHaveBeenCalledWith('msg-1');
	});

	it('should not render action buttons when the viewer cannot modify', async () => {
		await page.render(
			<DsThreadItem
				{...getDefaultArgs({
					canModify: false,
					onEdit: undefined,
					onDelete: undefined,
					onMarkUnread: undefined,
					onResolved: undefined,
				})}
			/>,
		);

		await expect.element(page.getByText('Karen J.')).toBeInTheDocument();
		await expect.element(page.getByRole('button', { name: /more actions/i })).not.toBeInTheDocument();
		await expect
			.element(page.getByRole('button', { name: /mark message as resolved/i }))
			.not.toBeInTheDocument();
	});

	it('should reflect external content changes while not editing', async () => {
		function Wrapper() {
			const [content, setContent] = useState(INITIAL_CONTENT);

			return (
				<>
					<DsThreadItem
						id="msg-ext-1"
						author={mockAuthor}
						content={content}
						createdAt={new Date(Date.now() - 3600000)}
						isCommentAuthorMessage
						canModify
						onEdit={vi.fn()}
						onDelete={vi.fn()}
					/>

					<DsButton design="v1.2" size="small" onClick={() => setContent(UPDATED_CONTENT)}>
						Simulate external update
					</DsButton>
				</>
			);
		}

		await page.render(<Wrapper />);

		await expect.element(page.getByText(INITIAL_CONTENT)).toBeInTheDocument();

		await userEvent.click(page.getByRole('button', { name: /simulate external update/i }));

		await expect.element(page.getByText(UPDATED_CONTENT)).toBeInTheDocument();
		await expect.element(page.getByText(INITIAL_CONTENT)).not.toBeInTheDocument();

		await userEvent.click(page.getByRole('button', { name: /more actions/i }));
		await userEvent.click(page.getByRole('menuitem', { name: /edit/i }));

		await expect.element(page.getByRole('textbox')).toHaveValue(UPDATED_CONTENT);
	});

	it('should keep the in-progress edit when content changes while editing', async () => {
		function Wrapper() {
			const [content, setContent] = useState(INITIAL_CONTENT);

			return (
				<>
					<DsThreadItem
						id="msg-ext-2"
						author={mockAuthor}
						content={content}
						createdAt={new Date(Date.now() - 3600000)}
						isCommentAuthorMessage
						canModify
						onEdit={vi.fn()}
						onDelete={vi.fn()}
					/>

					<DsButton design="v1.2" size="small" onClick={() => setContent(UPDATED_CONTENT)}>
						Simulate external update
					</DsButton>
				</>
			);
		}

		await page.render(<Wrapper />);

		await expect.element(page.getByText(INITIAL_CONTENT)).toBeInTheDocument();

		await userEvent.click(page.getByRole('button', { name: /more actions/i }));
		await userEvent.click(page.getByRole('menuitem', { name: /edit/i }));

		const textarea = page.getByRole('textbox');
		await expect.element(textarea).toHaveValue(INITIAL_CONTENT);

		await userEvent.clear(textarea);
		await userEvent.type(textarea, 'My custom edit');

		await expect.element(textarea).toHaveValue('My custom edit');

		await userEvent.click(page.getByRole('button', { name: /simulate external update/i }));

		await expect.element(textarea).toHaveValue('My custom edit');
	});

	it('should revert to the updated content after cancelling an edit that overlapped an external change', async () => {
		function Wrapper() {
			const [content, setContent] = useState(INITIAL_CONTENT);

			return (
				<>
					<DsThreadItem
						id="msg-ext-3"
						author={mockAuthor}
						content={content}
						createdAt={new Date(Date.now() - 3600000)}
						isCommentAuthorMessage
						canModify
						onEdit={vi.fn()}
						onDelete={vi.fn()}
					/>

					<DsButton design="v1.2" size="small" onClick={() => setContent(UPDATED_CONTENT)}>
						Simulate external update
					</DsButton>
				</>
			);
		}

		await page.render(<Wrapper />);

		await userEvent.click(page.getByRole('button', { name: /more actions/i }));
		await userEvent.click(page.getByRole('menuitem', { name: /edit/i }));

		const textarea = page.getByRole('textbox');
		await userEvent.clear(textarea);
		await userEvent.type(textarea, 'My custom edit');

		await userEvent.click(page.getByRole('button', { name: /simulate external update/i }));

		await expect.element(textarea).toHaveValue('My custom edit');

		await userEvent.click(page.getByRole('button', { name: /cancel/i }));

		await expect.element(page.getByText(UPDATED_CONTENT)).toBeInTheDocument();
		await expect.element(page.getByText(INITIAL_CONTENT)).not.toBeInTheDocument();
	});

	it('should open the editor from the editing prop', async () => {
		const onEditingChange = vi.fn();

		await page.render(<DsThreadItem {...getDefaultArgs({ editing: true, onEditingChange })} />);

		await expect
			.element(page.getByRole('textbox'))
			.toHaveValue('This is a sample message in the comment thread.');

		await page.getByRole('button', { name: 'Cancel' }).click();

		expect(onEditingChange).toHaveBeenCalledWith(false);
	});

	it('should not open the editor from the editing prop when the viewer cannot modify', async () => {
		await page.render(<DsThreadItem {...getDefaultArgs({ editing: true, canModify: false })} />);

		await expect.element(page.getByRole('textbox')).not.toBeInTheDocument();
	});

	it('should lock the editor until the promise from onEdit resolves, then close it', async () => {
		let settle: () => void = () => undefined;
		const onEdit = vi.fn(
			() =>
				new Promise<void>((resolve) => {
					settle = resolve;
				}),
		);

		await page.render(
			<DsThreadItem
				{...getDefaultArgs({
					onEdit,
					editing: true,
					onEditingChange: undefined,
				})}
			/>,
		);

		const textarea = page.getByRole('textbox');

		await userEvent.fill(textarea, 'Saved content');
		await page.getByRole('button', { name: 'Save' }).click();

		await expect.element(textarea).toBeDisabled();
		await expect.element(page.getByRole('button', { name: 'Save' })).toBeDisabled();
		await expect.element(page.getByRole('button', { name: 'Cancel' })).toBeDisabled();

		settle();

		await expect.element(page.getByRole('textbox')).not.toBeInTheDocument();
	});

	it('should keep the edited text and show an error when onEdit rejects', async () => {
		const onEdit = vi.fn(() => Promise.reject(new Error('Network')));

		await page.render(<DsThreadItem {...getDefaultArgs({ onEdit })} />);

		await userEvent.click(page.getByRole('button', { name: /more actions/i }));
		await userEvent.click(page.getByRole('menuitem', { name: /edit/i }));

		const textarea = page.getByRole('textbox');

		await userEvent.fill(textarea, 'Unsaved content');
		await page.getByRole('button', { name: 'Save' }).click();

		await expect
			.element(page.getByText('Could not save your changes. Try again.'))
			.toHaveAttribute('role', 'alert');
		await expect.element(textarea).toHaveValue('Unsaved content');
		await expect.element(textarea).toBeEnabled();
	});

	it('should call onUnresolved from the resolve button of a resolved message', async () => {
		const onResolved = vi.fn();
		const onUnresolved = vi.fn();

		await page.render(<DsThreadItem {...getDefaultArgs({ isResolved: true, onResolved, onUnresolved })} />);

		await page.getByRole('button', { name: 'Mark message as unresolved' }).click();

		expect(onUnresolved).toHaveBeenCalledWith('msg-1');
		expect(onResolved).not.toHaveBeenCalled();
	});

	it('should offer mark as unread to a viewer who cannot modify the message', async () => {
		const onMarkUnread = vi.fn();

		await page.render(<DsThreadItem {...getDefaultArgs({ canModify: false, onMarkUnread })} />);

		await userEvent.click(page.getByRole('button', { name: /more actions/i }));

		await expect.element(page.getByRole('menuitem', { name: /edit/i })).not.toBeInTheDocument();
		await expect.element(page.getByRole('menuitem', { name: /delete/i })).not.toBeInTheDocument();

		await userEvent.click(page.getByRole('menuitem', { name: /mark as/i }));

		expect(onMarkUnread).toHaveBeenCalledWith('msg-1');
	});

	it('should call onEditingChange when the editor opens without the editing prop', async () => {
		const onEditingChange = vi.fn();

		await page.render(<DsThreadItem {...getDefaultArgs({ onEditingChange })} />);

		await userEvent.click(page.getByRole('button', { name: /more actions/i }));
		await userEvent.click(page.getByRole('menuitem', { name: /edit/i }));

		expect(onEditingChange).toHaveBeenCalledWith(true);
		await expect.element(page.getByRole('textbox')).toBeInTheDocument();
	});

	it('should focus the editor after a rejected save', async () => {
		const onEdit = vi.fn(() => Promise.reject(new Error('Network')));

		await page.render(
			<DsThreadItem {...getDefaultArgs({ onEdit, editing: true, onEditingChange: vi.fn() })} />,
		);

		await userEvent.fill(page.getByRole('textbox'), 'Unsaved content');
		await page.getByRole('button', { name: 'Save' }).click();

		await expect.element(page.getByRole('textbox')).toHaveFocus();
	});

	describe('layout', () => {
		it('should show the avatar in the header row, 8px before the author name, with the message below', async () => {
			const content = 'This is a sample message in the comment thread.';

			await page.render(<DsThreadItem {...getDefaultArgs({ author: authorWithInitials, content })} />);
			await expect.element(page.getByText(content)).toBeVisible();

			const { avatar, name, message } = getLayout(content);

			expect(verticalCenter(name)).toBeCloseTo(verticalCenter(avatar), 0);
			expect(name.left - avatar.right).toBeCloseTo(AVATAR_NAME_GAP, 0);
			expect(message.top).toBeGreaterThanOrEqual(avatar.bottom);
			expect(message.left).toBeCloseTo(avatar.left, 0);
		});

		it('should mirror the header row for a message from another author', async () => {
			const content = 'A reply from another participant.';

			await page.render(
				<DsThreadItem
					{...getDefaultArgs({ author: authorWithInitials, content, isCommentAuthorMessage: false })}
				/>,
			);
			await expect.element(page.getByText(content)).toBeVisible();

			const { avatar, name, message } = getLayout(content);

			expect(verticalCenter(name)).toBeCloseTo(verticalCenter(avatar), 0);
			expect(avatar.left).toBeGreaterThan(name.right);
			expect(message.top).toBeGreaterThanOrEqual(avatar.bottom);
			expect(message.right).toBeCloseTo(avatar.right, 0);
		});

		it('should highlight the row background on hover', async () => {
			const { container } = await page.render(<DsThreadItem {...getDefaultArgs()} />);
			const row = container.firstElementChild as HTMLElement;
			const restingBackground = getComputedStyle(row).backgroundColor;

			await page.getByText(mockAuthor.name).hover();

			await expect.poll(() => getComputedStyle(row).backgroundColor).not.toBe(restingBackground);
		});
	});
});
