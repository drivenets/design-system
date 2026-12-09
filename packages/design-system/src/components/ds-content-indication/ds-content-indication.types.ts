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
}
