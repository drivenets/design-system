import classNames from 'classnames';

import styles from './ds-content-indication.module.scss';
import type { DsContentIndicationProps } from './ds-content-indication.types';

/**
 * @summary 8 px status dot that shows whether a content area is empty, valid or has an error
 *
 * Use it to mark a tab, section, row or list item so users see its state
 * without opening it. Show one dot per item. To hide the dot while an area is
 * empty, do not render it, and do the same for every sibling item.
 *
 * The dot is hidden from assistive technology, and color alone must not carry
 * the meaning: put the status in text on the parent, for example visually
 * hidden text or an `aria-label` such as "Details, error".
 *
 * For a labelled entity state use `DsStatusBadge`, and for a removable label
 * use `DsTag`.
 */
const DsContentIndication = ({ ref, className, style, status = 'empty' }: DsContentIndicationProps) => (
	<span
		ref={ref}
		className={classNames(styles.root, styles[status], className)}
		style={style}
		data-status={status}
		aria-hidden="true"
	/>
);

DsContentIndication.displayName = 'DsContentIndication';

export default DsContentIndication;
