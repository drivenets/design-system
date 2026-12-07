import { use, type KeyboardEvent, type ReactNode, type Ref } from 'react';
import { useDraggable, useDroppable } from '@dnd-kit/core';
import classNames from 'classnames';

import { mergeRefs } from '../../utils/merge-refs';
import { DsIcon } from '../ds-icon';
import {
	DsListItemControlGroupContext,
	type DsListItemControlGroupContextValue,
} from './ds-list-item-control.context';
import styles from './ds-list-item-control.module.scss';
import type { DsListItemControlProps } from './ds-list-item-control.types';

const MOVE_SHORTCUTS = 'Alt+ArrowUp Alt+ArrowDown';
const MOVE_DELTA_BY_KEY: Partial<Record<string, number>> = Object.freeze({ ArrowUp: -1, ArrowDown: 1 });
const ACTIVATION_KEYS = ['Enter', ' '];

interface RowProps extends DsListItemControlProps {
	rootRef?: Ref<HTMLDivElement>;
	controlRef?: Ref<HTMLDivElement>;
	role?: 'listitem';
	dragHandle?: ReactNode;
	dropPosition?: string;
	isSource?: boolean;
	onMove?: (delta: number) => void;
}

const Row = ({
	rootRef,
	controlRef,
	className,
	style,
	role,
	label,
	description,
	icon,
	disabled = false,
	dragged = false,
	dragHandle,
	dropPosition,
	isSource = false,
	onMove,
	onClick,
}: RowProps) => {
	const isReorderable = Boolean(onMove) && !disabled;
	const isClickable = Boolean(onClick) && !disabled;
	const isInteractive = isReorderable || isClickable;

	const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
		if (event.target !== event.currentTarget) {
			return;
		}

		const delta = event.altKey ? MOVE_DELTA_BY_KEY[event.key] : undefined;

		if (delta && onMove) {
			event.preventDefault();
			onMove(delta);

			return;
		}

		if (onClick && ACTIVATION_KEYS.includes(event.key)) {
			event.preventDefault();
			onClick(event);
		}
	};

	return (
		<div
			ref={rootRef}
			role={role}
			className={classNames(styles.root, className)}
			style={style}
			data-drop={dropPosition}
			data-source={isSource ? '' : undefined}
		>
			<div
				ref={controlRef}
				role={onClick ? 'button' : undefined}
				tabIndex={isInteractive ? 0 : undefined}
				className={classNames(styles.control, { [styles.singleLine]: !description })}
				aria-disabled={disabled || undefined}
				aria-keyshortcuts={isReorderable ? MOVE_SHORTCUTS : undefined}
				data-part="control"
				data-interactive={isInteractive ? '' : undefined}
				data-disabled={disabled ? '' : undefined}
				data-dragged={dragged ? '' : undefined}
				onClick={isClickable ? onClick : undefined}
				onKeyDown={isInteractive ? handleKeyDown : undefined}
			>
				<span className={styles.dragArea}>
					{dragHandle ??
						(dragged && (
							<span className={styles.dragHandle} aria-hidden="true">
								<DsIcon icon="drag_indicator" size="tiny" />
							</span>
						))}
				</span>
				{icon && <span className={styles.icon}>{icon}</span>}
				<span className={styles.text}>
					<span className={styles.label}>{label}</span>
					{description && <span className={styles.description}>{description}</span>}
				</span>
			</div>
		</div>
	);
};

interface SortableRowProps extends DsListItemControlProps {
	value: string;
	group: DsListItemControlGroupContextValue;
}

const SortableRow = ({ ref, value, group, ...props }: SortableRowProps) => {
	const { label, disabled = false } = props;
	const draggable = useDraggable({ id: value, disabled, data: { label } });
	const { setNodeRef: setDroppableRef } = useDroppable({ id: value });

	// Drag is pointer-only (Alt+Arrow is the keyboard flow), so the handle stays out of focus and out of the row's name
	const dragHandle = disabled ? undefined : (
		<span
			ref={draggable.setActivatorNodeRef}
			className={styles.dragHandle}
			aria-hidden="true"
			data-part="drag-handle"
			{...draggable.listeners}
			onClick={(event) => event.stopPropagation()}
		>
			<DsIcon icon="drag_indicator" size="tiny" />
		</span>
	);

	return (
		<Row
			{...props}
			rootRef={mergeRefs<HTMLDivElement>(ref, draggable.setNodeRef, setDroppableRef)}
			controlRef={(element) => group.registerControl(value, element)}
			role="listitem"
			dragHandle={dragHandle}
			dropPosition={group.drop?.value === value ? group.drop.position : undefined}
			isSource={group.activeValue === value}
			onMove={(delta) => group.moveBy(value, label, delta)}
		/>
	);
};

/**
 * @summary One list row with a leading icon, a title and a one-line description
 *
 * Use it for lists where every item needs an icon, a title and supporting
 * text. With `onClick` the row is a button. Inside `DsListItemControlGroup`
 * rows can be reordered by dragging the handle that shows on hover, or with
 * Alt+ArrowUp / Alt+ArrowDown.
 */
const DsListItemControl = ({ ref, value, ...props }: DsListItemControlProps) => {
	const group = use(DsListItemControlGroupContext);

	if (group && value !== undefined) {
		return <SortableRow ref={ref} value={value} group={group} {...props} />;
	}

	return <Row {...props} rootRef={ref} role={group ? 'listitem' : undefined} />;
};

DsListItemControl.displayName = 'DsListItemControl';

export default DsListItemControl;
