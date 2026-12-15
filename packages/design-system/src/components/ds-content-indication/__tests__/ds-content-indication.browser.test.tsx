import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { page } from 'vitest/browser';

import { contentIndicationStatuses } from '../ds-content-indication.types';
import DsContentIndication from '../ds-content-indication';

const getDot = (parent: Element | null) => {
	const dot = parent?.firstElementChild;

	if (!(dot instanceof HTMLElement)) {
		throw new Error('The dot was not rendered');
	}

	return dot;
};

const resolveColor = (token: string) => {
	const probe = document.createElement('span');

	probe.style.backgroundColor = `var(${token})`;
	document.body.append(probe);

	const color = getComputedStyle(probe).backgroundColor;

	probe.remove();

	return color;
};

const statusTokens = {
	empty: '--background-disable',
	success: '--background-success-strong',
	error: '--background-error',
	active: '--background-primary',
} as const;

describe('DsContentIndication', () => {
	it('shows the empty status by default', async () => {
		const { container } = await page.render(<DsContentIndication />);

		expect(getComputedStyle(getDot(container)).backgroundColor).toBe(resolveColor(statusTokens.empty));
	});

	it.each(contentIndicationStatuses)('colors the %s dot with its token', async (status) => {
		const { container } = await page.render(<DsContentIndication status={status} />);

		expect(getComputedStyle(getDot(container)).backgroundColor).toBe(resolveColor(statusTokens[status]));
	});

	it('gives every status a different color', async () => {
		const { container } = await page.render(
			<>
				{contentIndicationStatuses.map((status) => (
					<DsContentIndication key={status} status={status} />
				))}
			</>,
		);

		const colors = [...container.children].map((dot) => getComputedStyle(dot).backgroundColor);

		expect(new Set(colors).size).toBe(contentIndicationStatuses.length);
	});

	it('is a round 8 by 8 dot that does not shrink in a tight flex row', async () => {
		const { container } = await page.render(
			<div style={{ display: 'flex', width: 4 }}>
				<DsContentIndication status="success" />
			</div>,
		);

		const dot = getDot(container.firstElementChild);
		const { width, height } = dot.getBoundingClientRect();

		expect({ width, height }).toEqual({ width: 8, height: 8 });
		expect(getComputedStyle(dot).borderRadius).toBe('50%');
	});

	it('does not pulse by default', async () => {
		const { container } = await page.render(<DsContentIndication status="success" />);

		expect(getComputedStyle(getDot(container), '::after').content).toBe('none');
	});

	it('pulses a ring in the color of its status without changing its size', async () => {
		const { container } = await page.render(<DsContentIndication status="error" pulse />);

		const dot = getDot(container);
		const ring = getComputedStyle(dot, '::after');
		const { width, height } = dot.getBoundingClientRect();

		expect(ring.animationName).not.toBe('none');
		expect(ring.animationIterationCount).toBe('infinite');
		expect(ring.backgroundColor).toBe(resolveColor(statusTokens.error));
		expect({ width, height }).toEqual({ width: 8, height: 8 });
	});

	it('is hidden from assistive technology', async () => {
		const { container } = await page.render(<DsContentIndication status="error" />);

		expect(getDot(container)).toHaveAttribute('aria-hidden', 'true');
	});

	it('forwards ref, className and style to the dot', async () => {
		const ref = createRef<HTMLSpanElement>();
		const { container } = await page.render(
			<DsContentIndication ref={ref} className="custom-dot" style={{ marginInlineStart: 4 }} />,
		);

		const dot = getDot(container);

		expect(ref.current).toBe(dot);
		expect(dot).toHaveClass('custom-dot');
		expect(dot).toHaveStyle({ marginInlineStart: '4px' });
	});
});
