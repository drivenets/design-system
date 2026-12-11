import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { DsTag } from '../../ds-tag';
import DsSelectionSummary from '../ds-selection-summary';

const sites = ['Tier-1', 'Tier-2'];

describe('DsSelectionSummary', () => {
	it('names the header after the label, announces the count and fires onOpen', async () => {
		const onOpen = vi.fn();
		await page.render(<DsSelectionSummary label="Sites" count={2} onOpen={onOpen} />);

		const header = page.getByRole('button', { name: 'Open Sites' });

		await expect.element(header).toHaveAccessibleDescription('2 selected');

		await header.click();

		expect(onOpen).toHaveBeenCalledOnce();
	});

	it('is reachable with Tab and opened with Enter and Space', async () => {
		const onOpen = vi.fn();
		await page.render(<DsSelectionSummary label="Sites" onOpen={onOpen} />);

		await userEvent.tab();
		await expect.element(page.getByRole('button', { name: 'Open Sites' })).toHaveFocus();

		await userEvent.keyboard('{Enter}');
		expect(onOpen).toHaveBeenCalledTimes(1);

		await userEvent.keyboard(' ');
		expect(onOpen).toHaveBeenCalledTimes(2);
	});

	it('shows no count when count is not set', async () => {
		await page.render(
			<DsSelectionSummary label="Sites">
				<DsTag label="Tier-1" />
			</DsSelectionSummary>,
		);

		await expect.element(page.getByRole('button', { name: 'Open Sites' })).not.toHaveAccessibleDescription();
	});

	it('shows a zero count and only the header when nothing is selected', async () => {
		const selected: string[] = [];

		await page.render(
			<DsSelectionSummary label="Markets" count={selected.length}>
				{selected.map((value) => (
					<DsTag key={value} label={value} />
				))}
				{selected.length > 0 && <DsTag label="More" />}
			</DsSelectionSummary>,
		);

		await expect
			.element(page.getByRole('button', { name: 'Open Markets' }))
			.toHaveAccessibleDescription('0 selected');
		await expect.element(page.getByRole('list')).not.toBeInTheDocument();
	});

	it('puts every child tag in its own list item', async () => {
		await page.render(
			<DsSelectionSummary label="Sites" count={sites.length}>
				{sites.map((site) => (
					<DsTag key={site} label={site} />
				))}
			</DsSelectionSummary>,
		);

		await expect.element(page.getByRole('listitem')).toHaveLength(2);
		await expect.element(page.getByRole('listitem').first()).toHaveTextContent('Tier-1');
		await expect.element(page.getByRole('listitem').last()).toHaveTextContent('Tier-2');
	});

	it('drops the tag as values are removed, down to the bare header', async () => {
		const onOpen = vi.fn();

		const Controlled = () => {
			const [selected, setSelected] = useState(sites);

			return (
				<DsSelectionSummary label="Sites" count={selected.length} onOpen={onOpen}>
					{selected.map((site) => (
						<DsTag
							key={site}
							label={site}
							locale={{ deleteAriaLabel: `Remove ${site}` }}
							onDelete={() => {
								setSelected((current) => current.filter((value) => value !== site));
							}}
						/>
					))}
				</DsSelectionSummary>
			);
		};

		await page.render(<Controlled />);

		const header = page.getByRole('button', { name: 'Open Sites' });

		await page.getByRole('button', { name: 'Remove Tier-1' }).click();

		await expect.element(page.getByText('Tier-1')).not.toBeInTheDocument();
		await expect.element(page.getByText('Tier-2')).toBeVisible();
		await expect.element(header).toHaveAccessibleDescription('1 selected');

		await page.getByRole('button', { name: 'Remove Tier-2' }).click();

		await expect.element(page.getByRole('list')).not.toBeInTheDocument();
		await expect.element(header).toHaveAccessibleDescription('0 selected');
		expect(onOpen).not.toHaveBeenCalled();
	});

	it('cannot be opened when disabled, hides the count and keeps the tags', async () => {
		const onOpen = vi.fn();
		await page.render(
			<DsSelectionSummary label="Sites" count={1} disabled onOpen={onOpen}>
				<DsTag label="Tier-1" disabled />
			</DsSelectionSummary>,
		);

		const header = page.getByRole('button', { name: 'Open Sites' });

		await expect.element(header).toHaveAttribute('aria-disabled', 'true');
		await expect.element(header).not.toHaveAccessibleDescription();

		await header.click({ force: true });
		await userEvent.keyboard('{Enter}');

		expect(onOpen).not.toHaveBeenCalled();
		await expect.element(page.getByText('Tier-1')).toBeVisible();
	});

	it('uses the locale functions for every announced string', async () => {
		await page.render(
			<DsSelectionSummary
				label="Sites"
				count={1}
				locale={{
					openLabel: (label) => `Show ${label} values`,
					selectedCount: (count) => `${String(count)} chosen`,
				}}
			/>,
		);

		await expect
			.element(page.getByRole('button', { name: 'Show Sites values' }))
			.toHaveAccessibleDescription('1 chosen');
	});
});
