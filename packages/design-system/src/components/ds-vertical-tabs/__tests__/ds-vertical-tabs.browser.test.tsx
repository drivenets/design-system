import { describe, expect, it, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import DsVerticalTabs from '../ds-vertical-tabs';
import { DsTooltip } from '../../ds-tooltip';
import { DsTypography } from '../../ds-typography';

interface TabItem {
	id: string;
	label: string;
	count?: number;
	disabled?: boolean;
}

const TabLabel = ({ item }: { item: TabItem }) => (
	<>
		<DsTypography variant="body-sm-md">{item.label}</DsTypography>
		{!!item.count && <DsTypography variant="body-sm-reg">{item.count}</DsTypography>}
	</>
);

const renderTabs = (items: TabItem[], onValueChange?: (value: string | null) => void) => (
	<DsVerticalTabs onValueChange={onValueChange}>
		<DsVerticalTabs.List>
			{items.map((item) => (
				<DsVerticalTabs.Tab key={item.id} value={item.id} disabled={item.disabled}>
					<TabLabel item={item} />
				</DsVerticalTabs.Tab>
			))}
		</DsVerticalTabs.List>
		{items.map((item) => (
			<DsVerticalTabs.Content key={item.id} value={item.id}>
				Selected tab content: {item.id}
			</DsVerticalTabs.Content>
		))}
	</DsVerticalTabs>
);

const sampleItems: TabItem[] = [
	{ id: 'status', label: 'Status', count: 2 },
	{ id: 'running', label: 'Running/Completed' },
	{ id: 'category', label: 'Category' },
	{ id: 'version', label: 'Version' },
];

const itemsWithDisabled: TabItem[] = [
	{ id: 'status', label: 'Status', count: 2, disabled: true },
	{ id: 'running', label: 'Running/Completed' },
	{ id: 'category', label: 'Category' },
];

const itemsWithLongLabels: TabItem[] = [
	{ id: '1', label: 'Very Long Navigation Item Label That Might Overflow', count: 99 },
	{ id: '2', label: 'Another Really Long Label For Testing Purposes' },
	{ id: '3', label: 'Short', count: 1 },
];

const itemsWithHighCounts: TabItem[] = [
	{ id: 'status', label: 'Status', count: 999 },
	{ id: 'category', label: 'Category', count: 1000 },
	{ id: 'version', label: 'Version', count: 12345 },
];

describe('DsVerticalTabs', () => {
	it('selects a tab, calls onValueChange, and shows its content panel', async () => {
		const onValueChange = vi.fn();
		await page.render(renderTabs(sampleItems, onValueChange));

		const categoryTab = page.getByRole('tab', { name: /^category$/i });
		await categoryTab.click();

		await expect.element(categoryTab).toHaveAttribute('data-selected');
		expect(onValueChange).toHaveBeenCalledWith('category');
		await expect.element(page.getByText(/selected tab content: category/i)).toBeVisible();

		const versionTab = page.getByRole('tab', { name: /^version$/i });
		await versionTab.click();

		await expect.element(versionTab).toHaveAttribute('data-selected');
		await expect.element(categoryTab).not.toHaveAttribute('data-selected');
		expect(onValueChange).toHaveBeenCalledWith('version');
		await expect.element(page.getByText(/selected tab content: version/i)).toBeVisible();
	});

	it('keeps a disabled tab inert and selects an enabled sibling instead', async () => {
		const onValueChange = vi.fn();
		await page.render(renderTabs(itemsWithDisabled, onValueChange));

		const disabledTab = page.getByRole('tab', { name: /status/i });
		await expect.element(disabledTab).toBeDisabled();

		await disabledTab.click({ force: true });
		expect(onValueChange).not.toHaveBeenCalled();

		const runningTab = page.getByRole('tab', { name: /running\/completed/i });
		await runningTab.click();

		expect(onValueChange).toHaveBeenCalledWith('running');
		await expect.element(runningTab).toHaveAttribute('data-selected');
		await expect.element(page.getByText(/selected tab content: running/i)).toBeVisible();
		await expect.element(disabledTab).toBeDisabled();
	});

	it('renders long labels and keeps them selectable', async () => {
		const onValueChange = vi.fn();
		await page.render(renderTabs(itemsWithLongLabels, onValueChange));

		const longLabel1 = page.getByRole('tab', {
			name: /very long navigation item label that might overflow/i,
		});
		const longLabel2 = page.getByRole('tab', { name: /another really long label for testing purposes/i });
		const shortLabel = page.getByRole('tab', { name: /^short/i });

		await expect.element(longLabel1).toBeVisible();
		await expect.element(longLabel2).toBeVisible();
		await expect.element(shortLabel).toBeVisible();

		await longLabel2.click();

		await expect.element(longLabel2).toHaveAttribute('data-selected');
		await expect.element(page.getByText(/selected tab content: 2/i)).toBeVisible();
		expect(onValueChange).toHaveBeenCalledWith('2');
	});

	it('renders high count badges and keeps tabs selectable', async () => {
		const onValueChange = vi.fn();
		await page.render(renderTabs(itemsWithHighCounts, onValueChange));

		await expect.element(page.getByText('999')).toBeVisible();
		await expect.element(page.getByText('1000')).toBeVisible();
		await expect.element(page.getByText('12345')).toBeVisible();

		const categoryTab = page.getByRole('tab', { name: /category/i });
		await categoryTab.click();

		await expect.element(categoryTab).toHaveAttribute('data-selected');
		await expect.element(page.getByText(/selected tab content: category/i)).toBeVisible();
		expect(onValueChange).toHaveBeenCalledWith('category');
	});

	it('marks the selected tab with a blue background and a blue right border', async () => {
		await page.render(
			<DsVerticalTabs value="status">
				<DsVerticalTabs.List>
					<DsVerticalTabs.Tab value="status">Status</DsVerticalTabs.Tab>
					<DsVerticalTabs.Tab value="category">Category</DsVerticalTabs.Tab>
				</DsVerticalTabs.List>
			</DsVerticalTabs>,
		);

		const statusTab = page.getByRole('tab', { name: /status/i });
		await expect.element(statusTab).toHaveAttribute('data-selected');

		const selected = getComputedStyle(statusTab.element());
		const unselected = getComputedStyle(page.getByRole('tab', { name: /category/i }).element());

		await expect.poll(() => selected.backgroundColor).toBe(resolveColor('--background-active-status'));
		await expect.poll(() => selected.borderRightColor).toBe(resolveColor('--border-action-primary'));
		expect(selected.borderRightWidth).toBe('2px');
		expect(unselected.borderRightWidth).toBe(selected.borderRightWidth);
		expect(unselected.borderRightColor).not.toBe(selected.borderRightColor);
	});
});

const REASON = 'Not available while Type is Scheduled';

const renderTabsWithReason = (onValueChange?: (value: string | null) => void) => (
	<DsVerticalTabs onValueChange={onValueChange}>
		<DsVerticalTabs.List>
			<DsVerticalTabs.Tab value="type">Type</DsVerticalTabs.Tab>
			<DsTooltip content={REASON}>
				<DsVerticalTabs.Tab value="recurrence" disabled>
					Recurrence
				</DsVerticalTabs.Tab>
			</DsTooltip>
			<DsVerticalTabs.Tab value="owner">Owner</DsVerticalTabs.Tab>
		</DsVerticalTabs.List>
		<DsVerticalTabs.Content value="type">Selected tab content: type</DsVerticalTabs.Content>
		<DsVerticalTabs.Content value="recurrence">Selected tab content: recurrence</DsVerticalTabs.Content>
		<DsVerticalTabs.Content value="owner">Selected tab content: owner</DsVerticalTabs.Content>
	</DsVerticalTabs>
);

describe('DsVerticalTabs disabled tab inside DsTooltip', () => {
	it('shows the reason on hover and cannot be selected by click', async () => {
		const onValueChange = vi.fn();
		await page.render(renderTabsWithReason(onValueChange));

		const recurrenceTab = page.getByRole('tab', { name: 'Recurrence', disabled: true });

		await expect.element(recurrenceTab).toHaveAttribute('aria-disabled', 'true');
		await expect.element(recurrenceTab).not.toHaveAttribute('disabled');
		await expect.element(recurrenceTab).toHaveAccessibleDescription(REASON);

		await recurrenceTab.hover();

		await expect.element(page.getByRole('tooltip', { name: REASON })).toBeVisible();

		await recurrenceTab.click({ force: true });

		await expect.element(recurrenceTab).not.toHaveAttribute('data-selected');
		await expect.element(page.getByText('Selected tab content: recurrence')).not.toBeVisible();
		expect(onValueChange).not.toHaveBeenCalled();
	});

	it('is reached with the arrow keys, shows the reason, and moves on without being selected', async () => {
		const onValueChange = vi.fn();
		await page.render(renderTabsWithReason(onValueChange));

		const typeTab = page.getByRole('tab', { name: 'Type' });
		const recurrenceTab = page.getByRole('tab', { name: 'Recurrence', disabled: true });
		const ownerTab = page.getByRole('tab', { name: 'Owner' });

		await typeTab.click();
		onValueChange.mockClear();

		await userEvent.keyboard('{ArrowDown}');

		await expect.element(recurrenceTab).toHaveFocus();
		await expect.element(page.getByRole('tooltip', { name: REASON })).toBeVisible();
		await expect.element(typeTab).toHaveAttribute('data-selected');
		expect(onValueChange).not.toHaveBeenCalled();

		await userEvent.keyboard('{Enter}');

		await expect.element(typeTab).toHaveAttribute('data-selected');

		await userEvent.keyboard('{ArrowDown}');

		await expect.element(ownerTab).toHaveFocus();
		await expect.element(ownerTab).toHaveAttribute('data-selected');
		expect(onValueChange).toHaveBeenCalledExactlyOnceWith('owner');
	});
});

const resolveColor = (token: string) => {
	const probe = document.createElement('div');
	probe.style.color = `var(${token})`;
	document.body.append(probe);
	const { color } = getComputedStyle(probe);
	probe.remove();
	return color;
};
