import { describe, expect, it, vi } from 'vitest';
import { page } from 'vitest/browser';
import DsTable from '../ds-table';
import { columns, defaultData, type Person } from '../stories/common/story-data';
import { SKELETON_ROW_COUNT } from '../utils/constants';
import { type DsColumnDef } from '../ds-table-features';

const getDataRows = () => page.getByRole('row').all().slice(1);

const getSkeletons = () => document.querySelectorAll('tbody [aria-hidden="true"]');

describe('DsTable loading', () => {
	it('renders skeleton placeholder rows instead of data while loading', async () => {
		await page.render(<DsTable columns={columns} data={defaultData} loading />);

		expect(getDataRows()).toHaveLength(SKELETON_ROW_COUNT);
		expect(getSkeletons().length).toBeGreaterThan(0);

		await expect.element(page.getByText('First Name')).toBeVisible();
		await expect.element(page.getByText('Tanner')).not.toBeInTheDocument();
	});

	it('renders real data when not loading', async () => {
		await page.render(<DsTable columns={columns} data={defaultData} loading={false} />);

		expect(getDataRows()).toHaveLength(defaultData.length);
		expect(getSkeletons().length).toBe(0);
	});

	it.each([false, true])(
		'marks the body as busy only while loading (virtualized: %s)',
		async (virtualized) => {
			const renderTable = (loading: boolean) => (
				<div style={{ height: '600px' }}>
					<DsTable columns={columns} data={defaultData} virtualized={virtualized} loading={loading} />
				</div>
			);

			const { rerender } = await page.render(renderTable(true));
			await expect.poll(() => document.querySelector('tbody')?.getAttribute('aria-busy')).toBe('true');

			await rerender(renderTable(false));
			await expect.poll(() => document.querySelector('tbody')?.hasAttribute('aria-busy')).toBe(false);
		},
	);

	it('does not fire onRowClick while loading', async () => {
		const onRowClick = vi.fn();

		await page.render(<DsTable columns={columns} data={defaultData} loading onRowClick={onRowClick} />);

		await page.getByRole('row').nth(1).click();

		expect(onRowClick).not.toHaveBeenCalled();
	});

	it('renders a column-defined custom loadingCell while loading', async () => {
		const customColumns: DsColumnDef<Person>[] = columns.map((column, index) =>
			index === 0
				? Object.assign({}, column, { loadingCell: () => <span data-testid="custom-loading-cell" /> })
				: column,
		);

		await page.render(<DsTable columns={customColumns} data={defaultData} loading />);

		const customCells = document.querySelectorAll('[data-testid="custom-loading-cell"]');
		expect(customCells).toHaveLength(SKELETON_ROW_COUNT);

		// Columns without a custom loadingCell still render the default skeleton.
		expect(getSkeletons().length).toBeGreaterThan(0);
	});

	it('does not render row actions or run their callbacks on skeleton rows', async () => {
		const label = vi.fn(() => 'Edit');
		const hidden = vi.fn(() => false);

		await page.render(
			<DsTable
				columns={columns}
				data={defaultData}
				loading
				primaryRowActions={[{ icon: 'edit', label, hidden, onClick: vi.fn() }]}
				secondaryRowActions={[{ label: 'Delete', onClick: vi.fn() }]}
			/>,
		);

		expect(getDataRows()).toHaveLength(SKELETON_ROW_COUNT);
		await expect.element(page.getByRole('button', { name: /more actions/i })).not.toBeInTheDocument();
		expect(label).not.toHaveBeenCalled();
		expect(hidden).not.toHaveBeenCalled();
	});
});
