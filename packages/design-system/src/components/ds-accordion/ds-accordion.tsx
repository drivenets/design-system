import { useId } from 'react';
import { Collapsible } from '@ark-ui/react/collapsible';
import classNames from 'classnames';

import { DsIcon } from '../ds-icon';
import styles from './ds-accordion.module.scss';
import type { DsAccordionProps } from './ds-accordion.types';

/**
 * @summary A header row that shows or hides the content below it
 *
 * Use it to reveal secondary content on demand, or to group related items
 * under a titled row. Each accordion opens and closes on its own: stack
 * several to build a list of sections, and place one inside another to nest them.
 */
const DsAccordion = ({
	ref,
	className,
	style,
	title,
	endAdornment,
	children,
	open,
	defaultOpen = false,
	disabled = false,
	onOpenChange,
}: DsAccordionProps) => {
	const triggerId = useId();

	return (
		<Collapsible.Root
			ref={ref}
			className={classNames(styles.root, className)}
			style={style}
			ids={{ trigger: triggerId }}
			open={open}
			defaultOpen={defaultOpen}
			disabled={disabled}
			lazyMount
			unmountOnExit
			onOpenChange={(details) => onOpenChange?.(details.open)}
		>
			<Collapsible.Trigger className={styles.header} aria-disabled={disabled || undefined}>
				<span className={styles.title}>{title}</span>
				{endAdornment && <span className={styles.endAdornment}>{endAdornment}</span>}
				<DsIcon className={styles.chevron} icon="keyboard_arrow_right" size="small" aria-hidden="true" />
			</Collapsible.Trigger>
			<Collapsible.Content className={styles.content} role="region" aria-labelledby={triggerId}>
				{children}
			</Collapsible.Content>
		</Collapsible.Root>
	);
};

DsAccordion.displayName = 'DsAccordion';

export default DsAccordion;
