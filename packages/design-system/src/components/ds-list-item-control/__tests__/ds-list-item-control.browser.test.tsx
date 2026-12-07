import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { DsListItemControl, DsListItemControlGroup } from '../index';
import type { DsListItemControlGroupProps } from '../ds-list-item-control.types';
import styles from '../ds-list-item-control.module.scss';

const ITEMS = [
	{ id: 'trigger', label: 'Trigger', description: 'Starts on an incoming HTTP request' },
	{ id: 'branch', label: 'Branch', description: 'Starts multiple branches' },
	{ id: 'finish', label: 'Finish', description: 'Ends the workflow' },
];

// The handle is hidden from assistive tech while drag is pointer-only, so it has no role to query
const DRAG_HANDLE_SELECTOR = '[data-part="drag-handle"]';
const DRAG_START_DISTANCE_PX = 6;

// dnd-kit swallows clicks for 50ms after a drop, faster than a person can click or drag again
const CLICK_GUARD_MS = 60;

interface HarnessProps {
	disabledIds?: string[];
	locale?: DsListItemControlGroupProps['locale'];
	onValueChange?: DsListItemControlGroupProps['onValueChange'];
}

function Harness({ disabledIds = [], locale, onValueChange }: HarnessProps) {
	const [order, setOrder] = useState(ITEMS.map((item) => item.id));

	return (
		<DsListItemControlGroup
			aria-label="Building blocks"
			value={order}
			locale={locale}
			onValueChange={(next, details) => {
				onValueChange?.(next, details);
				setOrder(next);
			}}
		>
			{order.map((id) => {
				const item = ITEMS.find((candidate) => candidate.id === id) as (typeof ITEMS)[number];

				return (
					<DsListItemControl
						key={id}
						value={id}
						label={item.label}
						description={item.description}
						disabled={disabledIds.includes(id)}
					/>
				);
			})}
		</DsListItemControlGroup>
	);
}

const rows = () => page.getByRole('listitem').elements();

const byClass = (className: string | undefined) => `.${String(className)}`;

const labelOf = (row: Element) => row.querySelector(byClass(styles.label))?.textContent;

const rowLabels = () => rows().map(labelOf);

const rowOf = (label: string) => {
	const row = rows().find((candidate) => labelOf(candidate) === label);

	if (!row) {
		throw new Error(`Expected a row labelled "${label}"`);
	}

	return row;
};

const controlOf = (label: string) => rowOf(label).firstElementChild as HTMLElement;

const dragPreview = () => document.querySelector<HTMLElement>(byClass(styles.dragPreview));

const announcement = (text: string) => page.getByRole('status').filter({ hasText: text });

const nextFrame = () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));

const pointer = { x: 0, y: 0 };

const firePointer = (type: string, target: EventTarget, clientX: number, clientY: number) => {
	pointer.x = clientX;
	pointer.y = clientY;
	target.dispatchEvent(
		new PointerEvent(type, { clientX, clientY, bubbles: true, isPrimary: true, button: 0, pointerId: 1 }),
	);
};

const startDrag = async (label: string) => {
	const handle = rowOf(label).querySelector(DRAG_HANDLE_SELECTOR);

	if (!handle) {
		throw new Error(`Expected a drag handle on "${label}"`);
	}

	const rect = handle.getBoundingClientRect();
	const x = rect.left + rect.width / 2;
	const y = rect.top + rect.height / 2;

	firePointer('pointerdown', handle, x, y);
	firePointer('pointermove', document, x, y + DRAG_START_DISTANCE_PX);
	await nextFrame();
};

/** Moves the dragged row so its center sits in the upper or lower half of `target`. */
const moveOver = async (dragged: string, target: string, half: 'upper' | 'lower') => {
	const from = rowOf(dragged).getBoundingClientRect();
	const to = rowOf(target).getBoundingClientRect();
	const targetCenter = to.top + to.height * (half === 'upper' ? 0.25 : 0.75);
	const handle = rowOf(dragged).querySelector(DRAG_HANDLE_SELECTOR)?.getBoundingClientRect() as DOMRect;
	const startY = handle.top + handle.height / 2;

	firePointer('pointermove', document, pointer.x, startY + targetCenter - (from.top + from.height / 2));
	await nextFrame();
};

const release = async () => {
	firePointer('pointerup', document, pointer.x, pointer.y);
	await nextFrame();
	await new Promise((resolve) => setTimeout(resolve, CLICK_GUARD_MS));
};

describe('DsListItemControl', () => {
	it('should act as a button on click, Enter and Space when onClick is set', async () => {
		const onClick = vi.fn();

		await page.render(<DsListItemControl label="Trigger" description="Starts a flow" onClick={onClick} />);

		const button = page.getByRole('button', { name: /trigger/i });

		await button.click();
		expect(onClick).toHaveBeenCalledTimes(1);

		await userEvent.keyboard('{Enter}');
		expect(onClick).toHaveBeenCalledTimes(2);

		await userEvent.keyboard(' ');
		expect(onClick).toHaveBeenCalledTimes(3);
	});

	it('should stay out of the tab order without onClick', async () => {
		await page.render(<DsListItemControl label="Trigger" description="Starts a flow" />);

		await expect.element(page.getByText('Trigger')).toBeVisible();
		expect(page.getByRole('button').elements()).toHaveLength(0);

		await userEvent.tab();
		expect(document.activeElement).toBe(document.body);
	});

	it('should not be focusable or clickable when disabled', async () => {
		const onClick = vi.fn();

		await page.render(
			<DsListItemControl label="Trigger" description="Starts a flow" disabled onClick={onClick} />,
		);

		const button = page.getByRole('button', { name: /trigger/i });

		await expect.element(button).toHaveAttribute('aria-disabled', 'true');

		await button.click({ force: true });
		await userEvent.tab();

		expect(onClick).not.toHaveBeenCalled();
		expect(document.activeElement).toBe(document.body);
	});

	it('should show the lifted look only when dragged is set', async () => {
		const { rerender } = await page.render(<DsListItemControl label="Trigger" />);
		const control = () => page.getByText('Trigger').element().closest('[data-part="control"]');

		expect(control()).not.toHaveAttribute('data-dragged');

		await rerender(<DsListItemControl label="Trigger" dragged />);

		expect(control()).toHaveAttribute('data-dragged');
	});
});

describe('DsListItemControlGroup', () => {
	it('should expose the rows as a named list in the order of value', async () => {
		await page.render(<Harness />);

		await expect.element(page.getByRole('list', { name: 'Building blocks' })).toBeVisible();
		expect(rowLabels()).toEqual(['Trigger', 'Branch', 'Finish']);
	});

	it('should move a row with Alt+Arrow keys, keep it focused and announce the new position', async () => {
		const onValueChange = vi.fn();

		await page.render(<Harness onValueChange={onValueChange} />);

		controlOf('Trigger').focus();
		await userEvent.keyboard('{Alt>}{ArrowDown}{/Alt}');

		expect(onValueChange).toHaveBeenCalledWith(['branch', 'trigger', 'finish'], {
			value: 'trigger',
			fromIndex: 0,
			toIndex: 1,
		});
		await expect.poll(rowLabels).toEqual(['Branch', 'Trigger', 'Finish']);
		await expect.poll(() => document.activeElement).toBe(controlOf('Trigger'));
		await expect.element(announcement('Trigger moved to position 2 of 3')).toBeInTheDocument();

		await userEvent.keyboard('{Alt>}{ArrowUp}{/Alt}');

		await expect.poll(rowLabels).toEqual(['Trigger', 'Branch', 'Finish']);
		await expect.element(announcement('Trigger moved to position 1 of 3')).toBeInTheDocument();
	});

	it('should not move a row past either end of the list', async () => {
		const onValueChange = vi.fn();

		await page.render(<Harness onValueChange={onValueChange} />);

		controlOf('Trigger').focus();
		await userEvent.keyboard('{Alt>}{ArrowUp}{/Alt}');

		controlOf('Finish').focus();
		await userEvent.keyboard('{Alt>}{ArrowDown}{/Alt}');

		expect(onValueChange).not.toHaveBeenCalled();
	});

	it('should ignore plain arrow keys', async () => {
		const onValueChange = vi.fn();

		await page.render(<Harness onValueChange={onValueChange} />);

		controlOf('Trigger').focus();
		await userEvent.keyboard('{ArrowDown}');

		expect(onValueChange).not.toHaveBeenCalled();
	});

	it('should announce moves with the localized message', async () => {
		await page.render(
			<Harness
				locale={{ moved: (label, position, total) => `${label}: ${String(position)}/${String(total)}` }}
			/>,
		);

		controlOf('Trigger').focus();
		await userEvent.keyboard('{Alt>}{ArrowDown}{/Alt}');

		await expect.element(announcement('Trigger: 2/3')).toBeInTheDocument();
	});

	it('should reorder by dragging a row by its handle and mark where it will land', async () => {
		const onValueChange = vi.fn();

		await page.render(<Harness onValueChange={onValueChange} />);

		await startDrag('Trigger');

		expect(dragPreview()).not.toBeNull();
		expect(rowOf('Trigger')).toHaveAttribute('data-source');

		await moveOver('Trigger', 'Finish', 'lower');
		await expect.poll(() => rowOf('Finish').getAttribute('data-drop')).toBe('after');

		await moveOver('Trigger', 'Finish', 'upper');
		await expect.poll(() => rowOf('Finish').getAttribute('data-drop')).toBe('before');

		await release();

		expect(onValueChange).toHaveBeenCalledExactlyOnceWith(['branch', 'trigger', 'finish'], {
			value: 'trigger',
			fromIndex: 0,
			toIndex: 1,
		});
		await expect.poll(rowLabels).toEqual(['Branch', 'Trigger', 'Finish']);
		expect(dragPreview()).toBeNull();
		await expect.element(announcement('Trigger moved to position 2 of 3')).toBeInTheDocument();
	});

	it('should show no drop line and keep the order when the row is released where it started', async () => {
		const onValueChange = vi.fn();

		await page.render(<Harness onValueChange={onValueChange} />);

		await startDrag('Trigger');
		await moveOver('Trigger', 'Branch', 'upper');

		expect(document.querySelector('[data-drop]')).toBeNull();

		await release();

		expect(onValueChange).not.toHaveBeenCalled();
		expect(rowLabels()).toEqual(['Trigger', 'Branch', 'Finish']);
	});

	it('should cancel the drag on Escape', async () => {
		const onValueChange = vi.fn();

		await page.render(<Harness onValueChange={onValueChange} />);

		await startDrag('Trigger');
		await moveOver('Trigger', 'Finish', 'lower');
		await userEvent.keyboard('{Escape}');
		await nextFrame();

		expect(dragPreview()).toBeNull();
		expect(document.querySelector('[data-drop]')).toBeNull();

		await release();

		expect(onValueChange).not.toHaveBeenCalled();
	});

	it('should keep a disabled row in place while other rows move around it', async () => {
		const onValueChange = vi.fn();

		await page.render(<Harness disabledIds={['branch']} onValueChange={onValueChange} />);

		expect(rowOf('Branch').querySelector(DRAG_HANDLE_SELECTOR)).toBeNull();
		expect(controlOf('Branch')).not.toHaveAttribute('tabindex');

		await startDrag('Trigger');
		await moveOver('Trigger', 'Branch', 'lower');
		await expect.poll(() => rowOf('Branch').getAttribute('data-drop')).toBe('after');
		await release();

		await expect.poll(rowLabels).toEqual(['Branch', 'Trigger', 'Finish']);
	});
});
