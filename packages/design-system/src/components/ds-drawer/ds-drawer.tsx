import { type CSSProperties, type ReactNode, Fragment } from 'react';
import { Dialog, type DialogRootProps } from '@ark-ui/react/dialog';
import { Portal } from '@ark-ui/react/portal';
import classNames from 'classnames';
import type { DsDrawerCloseTriggerProps, DsDrawerProps } from './ds-drawer.types';
import styles from './ds-drawer.module.scss';
import { DsButtonV3 } from '../ds-button-v3';
import { DsTypography } from '../ds-typography';
import { useArkDialogBodyLockCleanup } from '../../utils/use-ark-dialog-body-lock-cleanup';
import { useResponsiveValue } from '../../utils/responsive';

const DEFAULT_CLOSE_TRIGGER_LOCALE = Object.freeze({ close: 'Close' });

const DsDrawerRoot = ({
	open,
	onOpenChange,
	onOpenAutoFocus,
	columns = 4,
	position = 'end',
	backdrop = false,
	closeOnEscape = true,
	closeOnInteractOutside = false,
	portal = false,
	style,
	className,
	children,
	...rest
}: DsDrawerProps) => {
	const resolvedColumns = useResponsiveValue(columns);
	useArkDialogBodyLockCleanup(open, backdrop);

	const handleOpenChange = (details: { open: boolean }) => {
		onOpenChange(details.open);
	};

	// Mirrors Radix's `onOpenAutoFocus`. Ark reads `initialFocusEl` when the drawer
	// opens to decide what to focus. To honor `preventDefault()`, we point initial
	// focus back at the element that was focused when the drawer opened (e.g. the
	// input that triggered it), so the caret stays put. Returning `undefined` keeps
	// Ark's default of focusing the first element inside the drawer. The cast covers
	// the `undefined` branch, which sits outside Ark's `MaybeElement` return type.
	const initialFocusEl = (
		onOpenAutoFocus
			? () => {
					const event = new Event('openAutoFocus', { cancelable: true });
					onOpenAutoFocus(event);

					return event.defaultPrevented ? (document.activeElement as HTMLElement | null) : undefined;
				}
			: undefined
	) as DialogRootProps['initialFocusEl'];

	const Wrapper = portal ? Portal : Fragment;

	return (
		<Dialog.Root
			open={open}
			onOpenChange={handleOpenChange}
			modal={backdrop}
			closeOnEscape={closeOnEscape}
			closeOnInteractOutside={closeOnInteractOutside}
			preventScroll={backdrop}
			initialFocusEl={initialFocusEl}
		>
			<Wrapper>
				{backdrop && <Dialog.Backdrop className={styles.backdrop} />}
				<Dialog.Positioner className={styles.positioner}>
					<Dialog.Content
						{...rest}
						style={style}
						className={classNames(
							styles.drawer,
							styles[`position-${position}`],
							className,
							// eslint-disable-next-line @typescript-eslint/restrict-template-expressions
							styles[`cols-${resolvedColumns}`],
						)}
					>
						<div className={styles.content}>{children}</div>
					</Dialog.Content>
				</Dialog.Positioner>
			</Wrapper>
		</Dialog.Root>
	);
};

const Header = ({
	style,
	className,
	children,
}: {
	style?: CSSProperties;
	className?: string;
	children: ReactNode;
}) => (
	<div style={style} className={classNames(styles.header, className)}>
		{children}
	</div>
);

const Title = ({
	style,
	className,
	children,
}: {
	style?: CSSProperties;
	className?: string;
	children: ReactNode;
}) => (
	<Dialog.Title className={classNames(styles.title, className)} style={style} asChild>
		<DsTypography variant="heading3">{children}</DsTypography>
	</Dialog.Title>
);

const CloseTrigger = ({ style, className, locale }: DsDrawerCloseTriggerProps) => (
	<Dialog.CloseTrigger asChild>
		<DsButtonV3
			variant="tertiary"
			size="small"
			icon="close"
			style={style}
			className={className}
			aria-label={locale?.close ?? DEFAULT_CLOSE_TRIGGER_LOCALE.close}
		/>
	</Dialog.CloseTrigger>
);

const Toolbar = ({
	style,
	className,
	children,
}: {
	style?: CSSProperties;
	className?: string;
	children: ReactNode;
}) => (
	<div style={style} className={classNames(styles.toolbar, className)}>
		{children}
	</div>
);

const Body = ({
	style,
	className,
	children,
}: {
	style?: CSSProperties;
	className?: string;
	children: ReactNode;
}) => (
	<div style={style} className={classNames(styles.body, className)}>
		{children}
	</div>
);

const Footer = ({
	style,
	className,
	children,
}: {
	style?: CSSProperties;
	className?: string;
	children: ReactNode;
}) => (
	<div style={style} className={classNames(styles.footer, className)}>
		{children}
	</div>
);

const Actions = ({
	style,
	className,
	children,
}: {
	style?: CSSProperties;
	className?: string;
	children: ReactNode;
}) => (
	<div style={style} className={classNames(styles.actions, className)}>
		{children}
	</div>
);

Header.displayName = 'DsDrawer.Header';
Title.displayName = 'DsDrawer.Title';
CloseTrigger.displayName = 'DsDrawer.CloseTrigger';
Toolbar.displayName = 'DsDrawer.Toolbar';
Body.displayName = 'DsDrawer.Body';
Footer.displayName = 'DsDrawer.Footer';
Actions.displayName = 'DsDrawer.Actions';

const DsDrawer = Object.assign(DsDrawerRoot, {
	displayName: 'DsDrawer',
	Header,
	Title,
	CloseTrigger,
	Toolbar,
	Body,
	Footer,
	Actions,
});

export default DsDrawer;
