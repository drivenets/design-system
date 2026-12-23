import { describe, expect, it } from 'vitest';
import { page } from 'vitest/browser';

import { DsFilterStatusIcon } from '../index';
import { filterStatuses } from '../ds-filter-status-icon.types';

const resolveToken = (token: string) => {
	const probe = document.createElement('span');
	probe.style.color = `var(${token})`;
	document.body.append(probe);
	const color = getComputedStyle(probe).color;
	probe.remove();

	return color;
};

const statusColorTokens = {
	running: '--primary-700-default',
	warning: '--warning-400',
	failed: '--negative-400-default',
	paused: '--icon-paused',
	success: '--icon-success',
	info: '--icon-main',
} as const;

const iconColor = (label: string) => getComputedStyle(page.getByLabelText(label).element()).color;

describe('DsFilterStatusIcon', () => {
	it('renders an active small icon by default', async () => {
		await page.render(<DsFilterStatusIcon status="running" />);

		const icon = page.getByLabelText('running status');

		await expect.element(icon).toBeInTheDocument();
		expect(iconColor('running status')).toBe(resolveToken('--primary-700-default'));
		await expect.element(icon).toHaveStyle({ width: '20px', height: '20px' });
	});

	it.each(filterStatuses)(
		'names an active %s icon "<status> status" and draws it in the status color',
		async (status) => {
			await page.render(<DsFilterStatusIcon status={status} state="active" />);

			await expect.element(page.getByLabelText(`${status} status`)).toBeInTheDocument();
			expect(iconColor(`${status} status`)).toBe(resolveToken(statusColorTokens[status]));
		},
	);

	it.each(filterStatuses)(
		'names an inactive %s icon "<status> status (inactive)" and mutes it',
		async (status) => {
			await page.render(<DsFilterStatusIcon status={status} state="inactive" />);

			await expect.element(page.getByLabelText(`${status} status (inactive)`)).toBeInTheDocument();
			expect(iconColor(`${status} status (inactive)`)).toBe(resolveToken('--font-disabled'));
		},
	);

	it.each(filterStatuses)('draws an inverse %s icon in the inverse color', async (status) => {
		await page.render(<DsFilterStatusIcon status={status} state="inverse" />);

		await expect.element(page.getByLabelText(`${status} status`)).toBeInTheDocument();
		expect(iconColor(`${status} status`)).toBe(resolveToken('--icon-inverse'));
	});

	it.each(filterStatuses)(
		'draws an outline %s icon with a different glyph in the status color',
		async (status) => {
			const { rerender } = await page.render(<DsFilterStatusIcon status={status} state="active" />);
			const solidPath = page
				.getByLabelText(`${status} status`)
				.element()
				.querySelector('path')
				?.getAttribute('d');

			await rerender(<DsFilterStatusIcon status={status} state="outline" />);

			const outline = page.getByLabelText(`${status} status`);
			const outlinePath = outline.element().querySelector('path')?.getAttribute('d');

			expect(outlinePath).toBeTruthy();
			expect(outlinePath).not.toBe(solidPath);
			expect(iconColor(`${status} status`)).toBe(resolveToken(statusColorTokens[status]));
		},
	);

	it('draws the paused icon in the data purple color', async () => {
		await page.render(<DsFilterStatusIcon status="paused" />);

		expect(iconColor('paused status')).toBe(resolveToken('--color-dap-data-purple'));
	});

	it('keeps supporting the deprecated active prop', async () => {
		const { rerender } = await page.render(<DsFilterStatusIcon status="success" active={false} />);

		await expect.element(page.getByLabelText('success status (inactive)')).toBeInTheDocument();

		await rerender(<DsFilterStatusIcon status="success" active />);

		await expect.element(page.getByLabelText('success status')).toBeInTheDocument();
	});

	it('lets state take precedence over active', async () => {
		await page.render(<DsFilterStatusIcon status="info" active={false} state="outline" />);

		await expect.element(page.getByLabelText('info status')).toBeInTheDocument();
	});

	it.each([
		['tiny', '16px'],
		['medium', '24px'],
	] as const)('renders at the %s size', async (size, px) => {
		await page.render(<DsFilterStatusIcon status="warning" size={size} />);

		await expect.element(page.getByLabelText('warning status')).toHaveStyle({ width: px, height: px });
	});

	it('forwards className and style', async () => {
		await page.render(
			<DsFilterStatusIcon status="failed" className="custom" style={{ marginLeft: '4px' }} />,
		);

		const icon = page.getByLabelText('failed status');

		await expect.element(icon).toHaveClass('custom');
		await expect.element(icon).toHaveStyle({ marginLeft: '4px' });
	});

	it('is not focusable', async () => {
		await page.render(<DsFilterStatusIcon status="running" />);

		expect(page.getByLabelText('running status').element().tabIndex).toBe(-1);
	});
});
