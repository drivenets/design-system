import classNames from 'classnames';

import styles from './ds-content-indication.module.scss';
import type { DsContentIndicationProps } from './ds-content-indication.types';

/**
 * @summary Status dot that marks whether a content area is empty, valid or has an error
 *
 * Decorative (hidden from assistive tech): put the status in text on the parent. For a labelled status use `DsStatusBadge`.
 */
const DsContentIndication = ({
	ref,
	className,
	style,
	status = 'empty',
	pulse = false,
}: DsContentIndicationProps) => (
	<span
		ref={ref}
		className={classNames(styles.root, styles[status], { [styles.pulse]: pulse }, className)}
		style={style}
		aria-hidden="true"
	/>
);

DsContentIndication.displayName = 'DsContentIndication';

export default DsContentIndication;
