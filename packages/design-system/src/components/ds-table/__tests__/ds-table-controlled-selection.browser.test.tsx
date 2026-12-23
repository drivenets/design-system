import { useLayoutEffect, useRef, useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { page } from 'vitest/browser';
import DsTable from '../ds-table';
import type { DsTableApi } from '../ds-table.types';
import { columns, defaultData, type Person } from '../stories/common/story-data';

const data = defaultData.slice(0, 4);

const selectAllCheckbox = () => page.getByRole('checkbox', { name: 'Select all rows' });
const selectAllRoot = () =>
	page.elementLocator(selectAllCheckbox().element().closest('label') as HTMLElement);
const rowCheckbox = (rowNumber: number) => page.getByRole('row').nth(rowNumber).getByRole('checkbox');
const countSelectedRows = () => document.querySelectorAll('tbody tr[data-state="selected"]').length;
const clickRowCheckbox = (rowNumber: number) => rowCheckbox(rowNumber).click();
const clickSelectAll = () => selectAllCheckbox().click();
const selectedIds = (selection: Record<string, boolean>) =>
	Object.keys(selection)
		.filter((id) => selection[id])
		.sort()
		.join(', ') || 'none';

describe('DsTable controlled and initial selection', () => {
	describe('defaultRowSelection', () => {
		it('should show the default rows as selected on the first render', async () => {
			const selectedOnFirstCommit = vi.fn();

			function Probe() {
				useLayoutEffect(() => {
					selectedOnFirstCommit(countSelectedRows());
				}, []);

				return (
					<DsTable columns={columns} data={data} selectable defaultRowSelection={{ '1': true, '3': true }} />
				);
			}

			await page.render(<Probe />);

			expect(selectedOnFirstCommit).toHaveBeenCalledExactlyOnceWith(2);
			await expect.element(rowCheckbox(1)).toBeChecked();
			await expect.element(rowCheckbox(2)).not.toBeChecked();
			await expect.element(rowCheckbox(3)).toBeChecked();
			await expect.element(selectAllRoot()).toHaveAttribute('data-state', 'indeterminate');
		});

		it('should not report the default selection on mount and report later changes in full', async () => {
			const onSelectionChange = vi.fn();

			await page.render(
				<DsTable
					columns={columns}
					data={data}
					selectable
					defaultRowSelection={{ '1': true }}
					onSelectionChange={onSelectionChange}
				/>,
			);

			expect(onSelectionChange).not.toHaveBeenCalled();

			await clickRowCheckbox(2);
			expect(onSelectionChange).toHaveBeenCalledExactlyOnceWith({ '1': true, '2': true });
			await expect.element(rowCheckbox(2)).toBeChecked();

			await clickRowCheckbox(1);
			expect(onSelectionChange).toHaveBeenLastCalledWith({ '2': true });
			await expect.element(rowCheckbox(1)).not.toBeChecked();
		});

		it('should ignore rows marked false', async () => {
			await page.render(
				<DsTable columns={columns} data={data} selectable defaultRowSelection={{ '1': true, '2': false }} />,
			);

			await expect.element(rowCheckbox(1)).toBeChecked();
			await expect.element(rowCheckbox(2)).not.toBeChecked();
			expect(countSelectedRows()).toBe(1);
		});

		it('should ignore changes to defaultRowSelection after mount', async () => {
			const { rerender } = await page.render(
				<DsTable columns={columns} data={data} selectable defaultRowSelection={{ '1': true }} />,
			);

			await rerender(
				<DsTable columns={columns} data={data} selectable defaultRowSelection={{ '2': true }} />,
			);

			await expect.element(rowCheckbox(1)).toBeChecked();
			await expect.element(rowCheckbox(2)).not.toBeChecked();
		});

		it('should show bulk actions for the default rows and clears to an empty selection', async () => {
			const onSelectionChange = vi.fn();
			const onAction = vi.fn();

			await page.render(
				<DsTable
					columns={columns}
					data={data}
					selectable
					defaultRowSelection={{ '1': true, '2': true }}
					onSelectionChange={onSelectionChange}
					actions={[{ icon: 'delete', label: 'Delete', onClick: onAction }]}
				/>,
			);

			const toolbar = page.getByRole('toolbar', { name: 'Items selected' });
			await expect.element(toolbar).toBeVisible();
			await expect.element(toolbar.getByText('2', { exact: true })).toBeVisible();

			await toolbar.getByRole('button', { name: 'Delete' }).click();
			expect(onAction).toHaveBeenCalledExactlyOnceWith([data[0], data[1]]);

			await toolbar.getByRole('button', { name: 'Clear selection' }).click();
			expect(onSelectionChange).toHaveBeenLastCalledWith({});
			await expect.element(rowCheckbox(1)).not.toBeChecked();
			await expect.element(rowCheckbox(2)).not.toBeChecked();
		});

		it('should be ignored when rowSelection is set', async () => {
			await page.render(
				<DsTable
					columns={columns}
					data={data}
					selectable
					rowSelection={{ '2': true }}
					defaultRowSelection={{ '1': true }}
				/>,
			);

			await expect.element(rowCheckbox(1)).not.toBeChecked();
			await expect.element(rowCheckbox(2)).toBeChecked();
		});
	});

	describe('rowSelection', () => {
		it('should report a change without applying it until the prop changes', async () => {
			const onSelectionChange = vi.fn();

			await page.render(
				<DsTable
					columns={columns}
					data={data}
					selectable
					rowSelection={{ '1': true }}
					onSelectionChange={onSelectionChange}
				/>,
			);

			await expect.element(rowCheckbox(1)).toBeChecked();

			await clickRowCheckbox(2);
			expect(onSelectionChange).toHaveBeenCalledExactlyOnceWith({ '1': true, '2': true });
			await expect.element(rowCheckbox(2)).not.toBeChecked();

			await clickRowCheckbox(1);
			expect(onSelectionChange).toHaveBeenLastCalledWith({});
			await expect.element(rowCheckbox(1)).toBeChecked();
		});

		it('should follow the prop and not report prop changes', async () => {
			const onSelectionChange = vi.fn();

			const { rerender } = await page.render(
				<DsTable
					columns={columns}
					data={data}
					selectable
					rowSelection={{ '1': true }}
					onSelectionChange={onSelectionChange}
				/>,
			);

			await rerender(
				<DsTable
					columns={columns}
					data={data}
					selectable
					rowSelection={{ '3': true, '4': true }}
					onSelectionChange={onSelectionChange}
				/>,
			);

			await expect.element(rowCheckbox(1)).not.toBeChecked();
			await expect.element(rowCheckbox(3)).toBeChecked();
			await expect.element(rowCheckbox(4)).toBeChecked();

			await rerender(
				<DsTable
					columns={columns}
					data={data}
					selectable
					rowSelection={{}}
					onSelectionChange={onSelectionChange}
				/>,
			);

			await expect.element(rowCheckbox(3)).not.toBeChecked();
			expect(onSelectionChange).not.toHaveBeenCalled();
		});

		it('should keep the selection in parent state through checkboxes, the header checkbox and bulk actions', async () => {
			const onAction = vi.fn();

			function Controlled() {
				const [rowSelection, setRowSelection] = useState<Record<string, boolean>>({ '2': true });

				return (
					<div>
						<p>Selected ids: {selectedIds(rowSelection)}</p>
						<DsTable
							columns={columns}
							data={data}
							selectable
							rowSelection={rowSelection}
							onSelectionChange={setRowSelection}
							actions={[{ icon: 'delete', label: 'Delete', onClick: onAction }]}
						/>
					</div>
				);
			}

			await page.render(<Controlled />);

			await expect.element(page.getByText('Selected ids: 2')).toBeVisible();
			await expect.element(selectAllRoot()).toHaveAttribute('data-state', 'indeterminate');

			await clickRowCheckbox(4);
			await expect.element(page.getByText('Selected ids: 2, 4')).toBeVisible();
			await expect.element(rowCheckbox(4)).toBeChecked();

			await clickSelectAll();
			await expect.element(page.getByText('Selected ids: 1, 2, 3, 4')).toBeVisible();
			await expect.element(selectAllRoot()).toHaveAttribute('data-state', 'checked');

			const toolbar = page.getByRole('toolbar', { name: 'Items selected' });
			await toolbar.getByRole('button', { name: 'Delete' }).click();
			expect(onAction).toHaveBeenCalledTimes(1);
			expect(onAction.mock.calls[0]?.[0]).toHaveLength(4);

			await clickSelectAll();
			await expect.element(page.getByText('Selected ids: none')).toBeVisible();

			await clickRowCheckbox(1);
			await expect.element(page.getByText('Selected ids: 1')).toBeVisible();

			await toolbar.getByRole('button', { name: 'Clear selection' }).click();
			await expect.element(page.getByText('Selected ids: none')).toBeVisible();
			await expect.element(rowCheckbox(1)).not.toBeChecked();
		});

		it('should route DsTableApi selection methods through onSelectionChange', async () => {
			function ControlledWithApi() {
				const tableRef = useRef<DsTableApi<Person>>(null);
				const [rowSelection, setRowSelection] = useState<Record<string, boolean>>({ '1': true });
				const [read, setRead] = useState('');

				return (
					<div>
						<p>Selected ids: {selectedIds(rowSelection)}</p>
						<p>Read: {read || 'none'}</p>
						<button type="button" onClick={() => tableRef.current?.selectRows(['2', '3'])}>
							Select 2 and 3
						</button>
						<button type="button" onClick={() => tableRef.current?.selectRow('4')}>
							Select 4
						</button>
						<button type="button" onClick={() => tableRef.current?.deselectRow('2')}>
							Deselect 2
						</button>
						<button type="button" onClick={() => tableRef.current?.selectAllRows()}>
							Select all
						</button>
						<button type="button" onClick={() => tableRef.current?.deselectAllRows()}>
							Deselect all
						</button>
						<button
							type="button"
							onClick={() =>
								setRead(
									tableRef.current
										?.getSelectedRows()
										.map((row) => row.id)
										.join(', ') ?? '',
								)
							}
						>
							Read selection
						</button>
						<DsTable
							ref={tableRef}
							columns={columns}
							data={data}
							selectable
							rowSelection={rowSelection}
							onSelectionChange={setRowSelection}
						/>
					</div>
				);
			}

			await page.render(<ControlledWithApi />);

			await page.getByRole('button', { name: 'Read selection' }).click();
			await expect.element(page.getByText('Read: 1')).toBeVisible();

			await page.getByRole('button', { name: 'Select 2 and 3' }).click();
			await expect.element(page.getByText('Selected ids: 2, 3')).toBeVisible();

			await page.getByRole('button', { name: 'Select 4' }).click();
			await expect.element(page.getByText('Selected ids: 2, 3, 4')).toBeVisible();

			await page.getByRole('button', { name: 'Deselect 2' }).click();
			await expect.element(page.getByText('Selected ids: 3, 4')).toBeVisible();

			await page.getByRole('button', { name: 'Read selection' }).click();
			await expect.element(page.getByText('Read: 3, 4')).toBeVisible();

			await page.getByRole('button', { name: 'Select all' }).click();
			await expect.element(page.getByText('Selected ids: 1, 2, 3, 4')).toBeVisible();
			await expect.element(selectAllRoot()).toHaveAttribute('data-state', 'checked');

			await page.getByRole('button', { name: 'Deselect all' }).click();
			await expect.element(page.getByText('Selected ids: none')).toBeVisible();
			await expect.element(selectAllRoot()).toHaveAttribute('data-state', 'unchecked');
		});

		it('should compose several selection changes made in one handler', async () => {
			const onSelectionChange = vi.fn();

			function TwoCallsInOneClick() {
				const tableRef = useRef<DsTableApi<Person>>(null);

				return (
					<div>
						<button
							type="button"
							onClick={() => {
								tableRef.current?.selectRow('1');
								tableRef.current?.selectRow('2');
							}}
						>
							Select 1 and 2
						</button>
						<DsTable
							ref={tableRef}
							columns={columns}
							data={data}
							selectable
							rowSelection={{ '4': true }}
							onSelectionChange={onSelectionChange}
						/>
					</div>
				);
			}

			await page.render(<TwoCallsInOneClick />);
			await page.getByRole('button', { name: 'Select 1 and 2' }).click();

			expect(onSelectionChange).toHaveBeenCalledTimes(2);
			expect(onSelectionChange).toHaveBeenLastCalledWith({ '1': true, '2': true, '4': true });
		});

		it('should ignore rows marked false', async () => {
			const onSelectionChange = vi.fn();

			await page.render(
				<DsTable
					columns={columns}
					data={data}
					selectable
					rowSelection={{ '1': false, '2': true }}
					onSelectionChange={onSelectionChange}
				/>,
			);

			await expect.element(rowCheckbox(1)).not.toBeChecked();
			await expect.element(rowCheckbox(2)).toBeChecked();

			await clickRowCheckbox(3);
			expect(onSelectionChange).toHaveBeenCalledExactlyOnceWith({ '2': true, '3': true });
		});

		it('should keep selecting rows from the last selection after rowSelection is removed', async () => {
			const onSelectionChange = vi.fn();

			const { rerender } = await page.render(
				<DsTable
					columns={columns}
					data={data}
					selectable
					rowSelection={{ '1': true }}
					onSelectionChange={onSelectionChange}
				/>,
			);

			await rerender(
				<DsTable columns={columns} data={data} selectable onSelectionChange={onSelectionChange} />,
			);

			await clickRowCheckbox(2);

			await expect.element(rowCheckbox(1)).toBeChecked();
			await expect.element(rowCheckbox(2)).toBeChecked();
			expect(onSelectionChange).toHaveBeenCalledExactlyOnceWith({ '1': true, '2': true });

			await clickRowCheckbox(1);

			await expect.element(rowCheckbox(1)).not.toBeChecked();
			expect(onSelectionChange).toHaveBeenLastCalledWith({ '2': true });
		});

		it('should work in a virtualized table', async () => {
			function ControlledVirtualized() {
				const [rowSelection, setRowSelection] = useState<Record<string, boolean>>({ '1': true });

				return (
					<div style={{ height: 400, display: 'flex', flexDirection: 'column' }}>
						<p>Selected ids: {selectedIds(rowSelection)}</p>
						<DsTable
							columns={columns}
							data={data}
							selectable
							virtualized
							rowSelection={rowSelection}
							onSelectionChange={setRowSelection}
						/>
					</div>
				);
			}

			await page.render(<ControlledVirtualized />);

			await expect.element(rowCheckbox(1)).toBeChecked();

			await clickRowCheckbox(2);
			await expect.element(page.getByText('Selected ids: 1, 2')).toBeVisible();
			await expect.element(rowCheckbox(2)).toBeChecked();
		});
	});
});
