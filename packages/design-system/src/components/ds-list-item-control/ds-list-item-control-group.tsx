import { useEffect, useRef, useState } from 'react';
import {
	closestCenter,
	DndContext,
	DragOverlay,
	PointerSensor,
	useSensor,
	useSensors,
	type Announcements,
	type DragEndEvent,
	type DragMoveEvent,
	type DragStartEvent,
} from '@dnd-kit/core';
import { Portal } from '@ark-ui/react/portal';
import classNames from 'classnames';

import {
	DsListItemControlGroupContext,
	type DropTarget,
	type DsListItemControlGroupContextValue,
} from './ds-list-item-control.context';
import styles from './ds-list-item-control.module.scss';
import type {
	DsListItemControlGroupLocale,
	DsListItemControlGroupProps,
	DsListItemControlMoveDetails,
} from './ds-list-item-control.types';

const ACTIVATION_DISTANCE = 4;
const PREVIEW_STRIPPED_ATTRIBUTES = ['id', 'tabindex', 'role', 'aria-keyshortcuts'];

// dnd-kit's default announcements would read raw row values; the group announces the move itself
const SILENT_ANNOUNCEMENTS: Announcements = {
	onDragStart: () => undefined,
	onDragOver: () => undefined,
	onDragEnd: () => undefined,
	onDragCancel: () => undefined,
};

const defaultLocale: Required<DsListItemControlGroupLocale> = Object.freeze({
	moved: (label: string, position: number, total: number) =>
		`${label} moved to position ${String(position)} of ${String(total)}`,
});

const moveItem = (items: string[], fromIndex: number, toIndex: number) => {
	const next = [...items];
	const [moved] = next.splice(fromIndex, 1);

	next.splice(toIndex, 0, moved as string);

	return next;
};

const copyPreview = (control: HTMLElement) => {
	const copy = control.cloneNode(true) as HTMLElement;

	PREVIEW_STRIPPED_ATTRIBUTES.forEach((name) => copy.removeAttribute(name));
	copy.setAttribute('data-dragged', '');

	return copy;
};

const resolveDrop = (value: string[], { active, over }: DragMoveEvent | DragEndEvent): DropTarget | null => {
	const dragged = active.rect.current.translated;

	if (!over || !dragged || over.id === active.id) {
		return null;
	}

	const fromIndex = value.indexOf(String(active.id));
	const overIndex = value.indexOf(String(over.id));

	if (fromIndex === -1 || overIndex === -1) {
		return null;
	}

	const isAboveCenter = dragged.top + dragged.height / 2 < over.rect.top + over.rect.height / 2;
	const slot = isAboveCenter ? overIndex : overIndex + 1;
	const toIndex = fromIndex < slot ? slot - 1 : slot;

	if (toIndex === fromIndex) {
		return null;
	}

	return { value: String(over.id), position: isAboveCenter ? 'before' : 'after', fromIndex, toIndex };
};

/**
 * @summary List of `DsListItemControl` rows that can be reordered
 *
 * Rows are dragged by the handle that shows on hover, with a dashed line
 * marking where the row will land, or moved with Alt+ArrowUp / Alt+ArrowDown.
 * Each move is announced to screen readers. The group is controlled: render
 * the rows in the order of `value` and update it in `onValueChange`.
 */
const DsListItemControlGroup = ({
	ref,
	className,
	style,
	children,
	value,
	locale,
	'aria-label': ariaLabel,
	'aria-labelledby': ariaLabelledBy,
	onValueChange,
}: DsListItemControlGroupProps) => {
	const [activeValue, setActiveValue] = useState<string | null>(null);
	const [drop, setDrop] = useState<DropTarget | null>(null);
	const [preview, setPreview] = useState<HTMLElement | null>(null);
	const [announcement, setAnnouncement] = useState('');

	const controlsRef = useRef(new Map<string, HTMLElement>());
	const pendingFocusRef = useRef<string | null>(null);
	const stopEscapeGuardRef = useRef<(() => void) | null>(null);

	const sensors = useSensors(
		useSensor(PointerSensor, { activationConstraint: { distance: ACTIVATION_DISTANCE } }),
	);

	const stopEscapeGuard = () => {
		stopEscapeGuardRef.current?.();
		stopEscapeGuardRef.current = null;
	};

	useEffect(() => () => stopEscapeGuardRef.current?.(), []);

	useEffect(() => {
		const pending = pendingFocusRef.current;

		pendingFocusRef.current = null;

		if (pending) {
			controlsRef.current.get(pending)?.focus();
		}
	}, [value]);

	const applyMove = (details: DsListItemControlMoveDetails, label: string) => {
		const { moved } = { ...defaultLocale, ...locale };

		setAnnouncement(moved(label, details.toIndex + 1, value.length));
		onValueChange(moveItem(value, details.fromIndex, details.toIndex), details);
	};

	const reset = () => {
		stopEscapeGuard();
		setActiveValue(null);
		setDrop(null);
		setPreview(null);
	};

	const handleDragStart = ({ active }: DragStartEvent) => {
		const id = String(active.id);
		const control = controlsRef.current.get(id);

		// Escape should only cancel the drag, and an outer drawer or dialog skips an Escape that is already prevented
		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === 'Escape') {
				event.preventDefault();
			}
		};

		window.addEventListener('keydown', onKeyDown, { capture: true });
		stopEscapeGuardRef.current = () => window.removeEventListener('keydown', onKeyDown, { capture: true });

		setActiveValue(id);
		setPreview(control ? copyPreview(control) : null);
	};

	const handleDragMove = (event: DragMoveEvent) => {
		const next = resolveDrop(value, event);

		if (next?.value !== drop?.value || next?.position !== drop?.position) {
			setDrop(next);
		}
	};

	const handleDragEnd = (event: DragEndEvent) => {
		const target = resolveDrop(value, event);
		const label = (event.active.data.current as { label: string } | undefined)?.label ?? '';

		reset();

		if (target) {
			applyMove(
				{ value: String(event.active.id), fromIndex: target.fromIndex, toIndex: target.toIndex },
				label,
			);
		}
	};

	const contextValue: DsListItemControlGroupContextValue = {
		activeValue,
		drop,
		registerControl: (rowValue, element) => {
			if (element) {
				controlsRef.current.set(rowValue, element);
			} else {
				controlsRef.current.delete(rowValue);
			}
		},
		moveBy: (rowValue, label, delta) => {
			const fromIndex = value.indexOf(rowValue);
			const toIndex = fromIndex + delta;

			if (fromIndex === -1 || toIndex < 0 || toIndex >= value.length) {
				return;
			}

			pendingFocusRef.current = rowValue;
			applyMove({ value: rowValue, fromIndex, toIndex }, label);
		},
	};

	return (
		<DsListItemControlGroupContext value={contextValue}>
			<DndContext
				sensors={sensors}
				collisionDetection={closestCenter}
				accessibility={{ announcements: SILENT_ANNOUNCEMENTS }}
				onDragStart={handleDragStart}
				onDragMove={handleDragMove}
				onDragOver={handleDragMove}
				onDragEnd={handleDragEnd}
				onDragCancel={reset}
			>
				<div
					ref={ref}
					role="list"
					className={classNames(styles.group, className)}
					style={style}
					aria-label={ariaLabel}
					aria-labelledby={ariaLabelledBy}
				>
					{children}
				</div>
				{/* Portaled so a transformed ancestor (drawer, dialog) can't offset the fixed-position overlay */}
				<Portal>
					<div className={styles.dragLayer}>
						<DragOverlay dropAnimation={null}>
							{preview && (
								<div className={styles.dragPreview} aria-hidden="true">
									{/* Inert here, not on the preview, so the preview still takes the pointer and shows its cursor */}
									<div ref={(host) => host?.replaceChildren(preview)} inert />
								</div>
							)}
						</DragOverlay>
					</div>
					<div className={styles.liveRegion} role="status" aria-live="polite">
						{announcement}
					</div>
				</Portal>
			</DndContext>
		</DsListItemControlGroupContext>
	);
};

DsListItemControlGroup.displayName = 'DsListItemControlGroup';

export default DsListItemControlGroup;
