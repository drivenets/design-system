import type { CSSProperties, ReactNode, Ref } from 'react';

export interface DsAccordionProps {
	ref?: Ref<HTMLDivElement>;
	className?: string;
	style?: CSSProperties;
	/**
	 * Header text, kept on one line and truncated with an ellipsis.
	 */
	title: string;
	/**
	 * Status or short meta shown before the chevron, such as a status dot, an
	 * icon or a version label. It is part of the header button, so it must not
	 * contain interactive elements.
	 */
	endAdornment?: ReactNode;
	/**
	 * Content shown under the header while the accordion is open. It is not
	 * rendered while the accordion is closed.
	 */
	children?: ReactNode;
	/**
	 * Whether the content is shown (controlled). Pair with `onOpenChange`.
	 */
	open?: boolean;
	/**
	 * Whether the content is shown on first render (uncontrolled).
	 * @default false
	 */
	defaultOpen?: boolean;
	/**
	 * Keeps the accordion in its current state: the header cannot be toggled.
	 * @default false
	 */
	disabled?: boolean;
	/**
	 * Called when the user opens or closes the accordion.
	 */
	onOpenChange?: (open: boolean) => void;
}
