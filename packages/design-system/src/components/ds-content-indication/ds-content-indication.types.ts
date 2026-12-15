import type { CSSProperties, Ref } from 'react';

export const contentIndicationStatuses = ['empty', 'success', 'error', 'active'] as const;

export type ContentIndicationStatus = (typeof contentIndicationStatuses)[number];

export interface DsContentIndicationProps {
	ref?: Ref<HTMLSpanElement>;
	className?: string;
	style?: CSSProperties;
	/**
	 * State of the content area the dot marks: `empty` has no content yet,
	 * `success` has valid content, `error` has invalid or incomplete content,
	 * `active` is highlighted.
	 * @default 'empty'
	 */
	status?: ContentIndicationStatus;
	/**
	 * Animates a ring that pulses out of the dot, to draw attention to something
	 * that is happening right now. The ring does not move when the user prefers reduced motion.
	 * @default false
	 */
	pulse?: boolean;
}
