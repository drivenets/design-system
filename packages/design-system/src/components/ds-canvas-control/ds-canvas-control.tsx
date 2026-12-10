import type { KeyboardEvent } from 'react';
import classNames from 'classnames';

import styles from './ds-canvas-control.module.scss';
import type { DsCanvasControlProps } from './ds-canvas-control.types';

const ACTION_SELECTOR = 'button:not(:disabled)';

const getTargetIndex = (key: string, currentIndex: number, count: number) => {
	switch (key) {
		case 'ArrowDown':
			return (currentIndex + 1) % count;
		case 'ArrowUp':
			return (currentIndex - 1 + count) % count;
		case 'Home':
			return 0;
		case 'End':
			return count - 1;
		default:
			return undefined;
	}
};

/**
 * @summary Vertical toolbar of icon-only actions that floats over a canvas, diagram or map
 *
 * Use it for the zoom, fit-to-screen and mode toggles of a canvas view. Pass
 * icon-only tertiary small `DsButtonV3` children, each with an `aria-label`,
 * and a horizontal `DsDivider` between groups. Show a toggle as on with the
 * button's `selected` prop. ArrowUp, ArrowDown, Home and End move focus
 * between the actions. The parent positions it, usually in a canvas corner.
 */
const DsCanvasControl = ({ ref, className, style, children, ...ariaProps }: DsCanvasControlProps) => {
	const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
		const actions = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>(ACTION_SELECTOR));
		const currentIndex = actions.findIndex((action) => action === event.target);

		if (currentIndex === -1) {
			return;
		}

		const targetIndex = getTargetIndex(event.key, currentIndex, actions.length);

		if (targetIndex === undefined) {
			return;
		}

		event.preventDefault();
		actions[targetIndex]?.focus();
	};

	return (
		<div
			ref={ref}
			role="toolbar"
			aria-orientation="vertical"
			className={classNames(styles.root, className)}
			style={style}
			onKeyDown={handleKeyDown}
			{...ariaProps}
		>
			{children}
		</div>
	);
};

DsCanvasControl.displayName = 'DsCanvasControl';

export default DsCanvasControl;
