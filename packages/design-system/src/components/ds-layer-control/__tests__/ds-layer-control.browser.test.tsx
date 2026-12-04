import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import DsLayerControl from '../ds-layer-control';
import type { LayerControlItem } from '../ds-layer-control.types';

const sites: LayerControlItem[] = [
	{ id: 'tier-1', label: 'Tier-1' },
	{ id: 'tier-2', label: 'Tier-2' },
];

describe('DsLayerControl', () => {
	it('names the header after the layer, announces the count and fires onOpen', async () => {
		const onOpen = vi.fn();
		await page.render(<DsLayerControl label="Sites" items={sites} onOpen={onOpen} />);

		const header = page.getByRole('button', { name: 'Open Sites' });

		await expect.element(header).toHaveAccessibleDescription('2 selected');

		await header.click();

		expect(onOpen).toHaveBeenCalledOnce();
	});

	it('is reachable with Tab and opened with Enter and Space', async () => {
		const onOpen = vi.fn();
		await page.render(<DsLayerControl label="Sites" onOpen={onOpen} />);

		await userEvent.tab();
		await expect.element(page.getByRole('button', { name: 'Open Sites' })).toHaveFocus();

		await userEvent.keyboard('{Enter}');
		expect(onOpen).toHaveBeenCalledTimes(1);

		await userEvent.keyboard(' ');
		expect(onOpen).toHaveBeenCalledTimes(2);
	});

	it('shows only the header and a zero count when nothing is selected', async () => {
		await page.render(<DsLayerControl label="Markets" />);

		await expect
			.element(page.getByRole('button', { name: 'Open Markets' }))
			.toHaveAccessibleDescription('0 selected');
		await expect.element(page.getByRole('list')).not.toBeInTheDocument();
	});

	it('does not announce a count when showCount is false', async () => {
		await page.render(<DsLayerControl label="Sites" items={sites} showCount={false} />);

		await expect.element(page.getByRole('button', { name: 'Open Sites' })).not.toHaveAccessibleDescription();
		await expect.element(page.getByText('2', { exact: true })).not.toBeInTheDocument();
	});

	it('calls onItemRemove with the item whose remove button was clicked', async () => {
		const onItemRemove = vi.fn();
		const onOpen = vi.fn();
		await page.render(
			<DsLayerControl label="Sites" items={sites} onOpen={onOpen} onItemRemove={onItemRemove} />,
		);

		await page.getByRole('button', { name: 'Remove Tier-2' }).click();

		expect(onItemRemove).toHaveBeenCalledExactlyOnceWith(sites[1]);
		expect(onOpen).not.toHaveBeenCalled();
	});

	it('drops the tag and lowers the count as items are removed, down to the bare header', async () => {
		const Controlled = () => {
			const [items, setItems] = useState(sites);

			return (
				<DsLayerControl
					label="Sites"
					items={items}
					onItemRemove={(removed) => {
						setItems((current) => current.filter((item) => item.id !== removed.id));
					}}
				/>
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
	});

	it('shows tags without remove buttons when onItemRemove is not set', async () => {
		await page.render(<DsLayerControl label="Sites" items={sites} />);

		await expect.element(page.getByRole('listitem')).toHaveLength(2);
		await expect.element(page.getByRole('button', { name: /Remove/ })).not.toBeInTheDocument();
	});

	it('cannot be opened or changed when disabled, and hides the count', async () => {
		const onOpen = vi.fn();
		const onItemRemove = vi.fn();
		await page.render(
			<DsLayerControl label="Sites" items={sites} disabled onOpen={onOpen} onItemRemove={onItemRemove} />,
		);

		const header = page.getByRole('button', { name: 'Open Sites' });

		await expect.element(header).toHaveAttribute('aria-disabled', 'true');
		await expect.element(header).not.toHaveAccessibleDescription();

		await header.click({ force: true });
		await userEvent.keyboard('{Enter}');

		expect(onOpen).not.toHaveBeenCalled();
		await expect.element(page.getByText('Tier-1')).toBeVisible();
		await expect.element(page.getByRole('button', { name: /Remove/ })).not.toBeInTheDocument();
	});

	it('uses the locale functions for every announced string', async () => {
		await page.render(
			<DsLayerControl
				label="Sites"
				items={[{ id: 'tier-1', label: 'Tier-1' }]}
				locale={{
					openLabel: (label) => `Show ${label} values`,
					selectedCount: (count) => `${String(count)} chosen`,
					removeItemLabel: (itemLabel) => `Clear ${itemLabel}`,
				}}
				onItemRemove={vi.fn()}
			/>,
		);

		await expect
			.element(page.getByRole('button', { name: 'Show Sites values' }))
			.toHaveAccessibleDescription('1 chosen');
		await expect.element(page.getByRole('button', { name: 'Clear Tier-1' })).toBeVisible();
	});

	it('renders the icon of an item inside its tag', async () => {
		await page.render(
			<DsLayerControl
				label="Sites"
				items={[{ id: 'tier-1', label: 'Tier-1', icon: <span role="img" aria-label="Blue site" /> }]}
			/>,
		);

		await expect
			.element(page.getByRole('listitem').getByRole('img', { name: 'Blue site' }))
			.toBeInTheDocument();
	});
});
