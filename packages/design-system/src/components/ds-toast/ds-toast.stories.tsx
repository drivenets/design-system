import { useEffect, useRef } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { DsToast } from './ds-toast';
import { DsToastProvider, useToaster } from './ds-toast-context';
import { type DsToastProps, toastVariants } from './ds-toast.types';
import { DsButton } from '../ds-button';
import { DsButtonV3 } from '../ds-button-v3';
import { DsStack } from '../ds-stack';

const meta: Meta<typeof DsToast> = {
	title: 'Components/Toast',
	component: DsToast,
	parameters: {
		layout: 'centered',
		a11y: { test: 'error' },
		docs: {
			description: {
				component:
					'Temporary, non-blocking messages surfaced through `DsToastProvider` and the `useToaster` hook. ' +
					'Toasts are created imperatively from an event handler, so every example wraps a trigger in the provider.',
			},
		},
	},
	argTypes: {
		variant: {
			control: { type: 'select' },
			options: toastVariants,
		},
	},
};

export default meta;
type Story = StoryObj<typeof DsToast>;

/**
 * Confirms an action completed. Auto-dismisses after the default duration.
 */
export const Success: Story = {
	parameters: { docs: { source: { type: 'code' } } },
	render: () => {
		const ToastTrigger = () => {
			const { createToast } = useToaster();

			return (
				<DsButton
					design="v1.2"
					variant="filled"
					onClick={() =>
						createToast({
							variant: 'success',
							title: 'Success!',
							description: 'Your action was completed successfully.',
						})
					}
				>
					Show success toast
				</DsButton>
			);
		};

		return (
			<DsToastProvider>
				<ToastTrigger />
			</DsToastProvider>
		);
	},
};

/**
 * Neutral, informational message.
 */
export const Info: Story = {
	parameters: { docs: { source: { type: 'code' } } },
	render: () => {
		const ToastTrigger = () => {
			const { createToast } = useToaster();

			return (
				<DsButton
					design="v1.2"
					variant="filled"
					onClick={() =>
						createToast({
							variant: 'info',
							title: 'Information',
							description: 'Here is some helpful information for you.',
						})
					}
				>
					Show info toast
				</DsButton>
			);
		};

		return (
			<DsToastProvider>
				<ToastTrigger />
			</DsToastProvider>
		);
	},
};

/**
 * Draws attention to something that may need action but is not an error.
 */
export const Warning: Story = {
	parameters: { docs: { source: { type: 'code' } } },
	render: () => {
		const ToastTrigger = () => {
			const { createToast } = useToaster();

			return (
				<DsButton
					design="v1.2"
					variant="filled"
					onClick={() =>
						createToast({
							variant: 'warning',
							title: 'Warning',
							description: 'Please be aware of this important notice.',
						})
					}
				>
					Show warning toast
				</DsButton>
			);
		};

		return (
			<DsToastProvider>
				<ToastTrigger />
			</DsToastProvider>
		);
	},
};

/**
 * Reports a failure. Errors are usually persistent so the user can read and act on them.
 */
export const Error: Story = {
	parameters: { docs: { source: { type: 'code' } } },
	render: () => {
		const ToastTrigger = () => {
			const { createToast } = useToaster();

			return (
				<DsButton
					design="v1.2"
					variant="filled"
					onClick={() =>
						createToast({
							variant: 'error',
							title: 'Error',
							description: 'Something went wrong. Please try again.',
							persistent: true,
						})
					}
				>
					Show error toast
				</DsButton>
			);
		};

		return (
			<DsToastProvider>
				<ToastTrigger />
			</DsToastProvider>
		);
	},
};

/**
 * Omit `title` for the minimal layout: a single line with the icon, the message and the close button.
 */
export const NoTitle: Story = {
	parameters: { docs: { source: { type: 'code' } } },
	render: () => {
		const ToastTrigger = () => {
			const { createToast } = useToaster();

			return (
				<DsButton
					design="v1.2"
					variant="filled"
					onClick={() =>
						createToast({
							variant: 'warning',
							description: 'Something went wrong. Please try again.',
						})
					}
				>
					Show toast without title
				</DsButton>
			);
		};

		return (
			<DsToastProvider>
				<ToastTrigger />
			</DsToastProvider>
		);
	},
};

/**
 * Without a title, pass a single small secondary action. It sits inline, before the close button.
 */
export const MinimalWithAction: Story = {
	parameters: { docs: { source: { type: 'code' } } },
	render: () => {
		const ToastTrigger = () => {
			const { createToast, dismissToast } = useToaster();

			const showToast = () => {
				const id = createToast({
					variant: 'success',
					description: 'Item deleted.',
					persistent: true,
					actions: (
						<DsButtonV3 variant="secondary" color="light" size="small" onClick={() => dismissToast(id)}>
							Undo
						</DsButtonV3>
					),
				});
			};

			return (
				<DsButton design="v1.2" variant="filled" onClick={showToast}>
					Show toast with inline action
				</DsButton>
			);
		};

		return (
			<DsToastProvider>
				<ToastTrigger />
			</DsToastProvider>
		);
	},
};

/**
 * With a title, pass up to two small `color="light"` `DsButtonV3` actions: tertiary first, secondary last.
 * They sit right-aligned below the message. Handlers usually call `dismissToast(id)`; pair actions with
 * `persistent` so the toast waits.
 */
export const WithActions: Story = {
	parameters: { docs: { source: { type: 'code' } } },
	render: () => {
		const ToastTrigger = () => {
			const { createToast, dismissToast } = useToaster();

			const showToast = () => {
				const id = createToast({
					variant: 'warning',
					title: 'File upload failed',
					description: 'Your file could not be uploaded.',
					persistent: true,
					actions: (
						<>
							<DsButtonV3 variant="tertiary" color="light" size="small" onClick={() => dismissToast(id)}>
								Cancel
							</DsButtonV3>
							<DsButtonV3 variant="secondary" color="light" size="small" onClick={() => dismissToast(id)}>
								Retry
							</DsButtonV3>
						</>
					),
				});
			};

			return (
				<DsButton design="v1.2" variant="filled" onClick={showToast}>
					Show toast with actions
				</DsButton>
			);
		};

		return (
			<DsToastProvider>
				<ToastTrigger />
			</DsToastProvider>
		);
	},
};

/**
 * Long descriptions scroll once the toast reaches its 400px max height.
 */
export const LongContent: Story = {
	parameters: { docs: { source: { type: 'code' } } },
	render: () => {
		const ToastTrigger = () => {
			const { createToast } = useToaster();

			return (
				<DsButton
					design="v1.2"
					variant="filled"
					onClick={() =>
						createToast({
							variant: 'warning',
							title: 'Important notice',
							description:
								'This is a longer message that demonstrates how the toast handles extended content. '.repeat(
									30,
								),
							persistent: true,
						})
					}
				>
					Show long content toast
				</DsButton>
			);
		};

		return (
			<DsToastProvider>
				<ToastTrigger />
			</DsToastProvider>
		);
	},
};

/**
 * Set `persistent` to keep a toast open until the user dismisses it. Persistent toasts never
 * auto-dismiss, so they cannot also set `duration`.
 */
export const Persistent: Story = {
	parameters: { docs: { source: { type: 'code' } } },
	render: () => {
		const ToastTrigger = () => {
			const { createToast } = useToaster();

			return (
				<DsButton
					design="v1.2"
					variant="filled"
					onClick={() =>
						createToast({
							variant: 'info',
							title: 'Sync in progress',
							description: 'This toast stays until you close it.',
							persistent: true,
						})
					}
				>
					Show persistent toast
				</DsButton>
			);
		};

		return (
			<DsToastProvider>
				<ToastTrigger />
			</DsToastProvider>
		);
	},
};

/**
 * Toasts stack up to the provider's `max` (default 3). `dismissAllToasts` clears them at once.
 */
export const MultipleToasts: Story = {
	parameters: { docs: { source: { type: 'code' } } },
	render: () => {
		const ToastTrigger = () => {
			const { createToast, dismissAllToasts } = useToaster();

			const showToasts = () => {
				createToast({ variant: 'success', title: 'First toast', description: 'This is the first message.' });
				createToast({ variant: 'info', title: 'Second toast', description: 'This is the second message.' });
				createToast({ variant: 'warning', title: 'Third toast', description: 'This is the third message.' });
			};

			return (
				<DsStack direction="row" gap="var(--xs)">
					<DsButton design="v1.2" variant="filled" onClick={showToasts}>
						Show multiple toasts
					</DsButton>
					<DsButton design="v1.2" variant="ghost" onClick={() => dismissAllToasts()}>
						Dismiss all
					</DsButton>
				</DsStack>
			);
		};

		return (
			<DsToastProvider>
				<ToastTrigger />
			</DsToastProvider>
		);
	},
};

const variantTitles = {
	info: 'Information',
	success: 'Success',
	warning: 'Warning',
	error: 'Error',
} as const;

const tertiaryAction = (
	<DsButtonV3 variant="tertiary" color="light" size="small">
		Undo
	</DsButtonV3>
);

const secondaryAction = (
	<DsButtonV3 variant="secondary" color="light" size="small">
		Retry
	</DsButtonV3>
);

const ToastsOnMount = ({ toasts }: { toasts: DsToastProps[] }) => {
	const { createToast } = useToaster();
	const created = useRef(false);

	useEffect(() => {
		if (created.current) {
			return;
		}

		created.current = true;
		toasts.forEach((toast) => createToast(toast));
	}, [createToast, toasts]);

	return null;
};

const renderMatrix = (toasts: DsToastProps[]) => (
	<DsToastProvider max={toasts.length}>
		<ToastsOnMount toasts={toasts} />
	</DsToastProvider>
);

const extendedToasts = (withActions: boolean): DsToastProps[] =>
	toastVariants.map((variant) => ({
		variant,
		title: variantTitles[variant],
		persistent: true,
		description: 'The configuration was applied to all selected devices. Review the change log for details.',
		actions: withActions ? (
			<>
				{tertiaryAction}
				{secondaryAction}
			</>
		) : undefined,
	}));

/**
 * Every type in the extended layout with a tertiary and a secondary action.
 */
export const ExtendedWithActionsMatrix: Story = {
	tags: ['!autodocs', '!manifest', 'visual'],
	render: () => renderMatrix(extendedToasts(true)),
};

/**
 * Every type in the extended layout without actions.
 */
export const ExtendedMatrix: Story = {
	tags: ['!autodocs', '!manifest', 'visual'],
	render: () => renderMatrix(extendedToasts(false)),
};

/**
 * Every type in the minimal layout, with and without an inline secondary action.
 */
export const MinimalMatrix: Story = {
	tags: ['!autodocs', '!manifest', 'visual'],
	render: () =>
		renderMatrix(
			toastVariants.flatMap((variant) => [
				{ variant, persistent: true, description: 'Changes saved to the draft.' },
				{ variant, persistent: true, description: 'Changes saved to the draft.', actions: secondaryAction },
			]),
		),
};
