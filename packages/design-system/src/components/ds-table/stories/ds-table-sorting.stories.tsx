import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { useRef, useState } from 'react';
import type { SortingState } from '@tanstack/react-table';
import DsTable from '../ds-table';
import type { DsTableApi } from '../ds-table.types';
import { DsStack } from '../../ds-stack';
import { DsButtonV3 } from '../../ds-button-v3';
import { DsTypography } from '../../ds-typography';
import { columns, defaultData, type Person } from './common/story-data';
import { fullHeightDecorator } from './common/story-decorators';

const meta: Meta<typeof DsTable<Person, unknown>> = {
	title: 'Components/Table/Sorting',
	component: DsTable,
	parameters: {
		layout: 'fullscreen',
	},
	args: {
		columns,
		data: defaultData,
		stickyHeader: true,
		bordered: true,
		fullWidth: true,
		expandable: false,
		onRowClick: fn(),
	},
	decorators: [fullHeightDecorator],
};

export default meta;
type Story = StoryObj<typeof DsTable<Person, unknown>>;

/**
 * Start the table with a sort, for example one the user saved earlier. The table reads
 * `initialSorting` once when it mounts and keeps owning the sort afterwards: clicking a header
 * changes it, and later changes to the prop are ignored.
 */
export const InitialSorting: Story = {
	args: {
		initialSorting: [{ id: 'age', desc: true }],
		onSortingChange: fn(),
	},
};

/**
 * Set `enableSortingRemoval` to `false` when the table has a meaningful default order that the user
 * should not lose: header clicks then only switch between ascending and descending, and never
 * return the table to unsorted.
 */
export const WithoutUnsortedState: Story = {
	args: {
		initialSorting: [{ id: 'age', desc: true }],
		enableSortingRemoval: false,
	},
};

/**
 * Save the sort with `onSortingChange` and give it back to `initialSorting` the next time the
 * table mounts, so the sort survives the table being unmounted, for example when the user opens a
 * detail view and comes back.
 */
export const SaveAndRestoreSorting: Story = {
	parameters: {
		docs: { source: { type: 'code' } },
	},
	render: function Render(args) {
		const [sorting, setSorting] = useState<SortingState>([{ id: 'lastName', desc: false }]);
		const [tableVisible, setTableVisible] = useState(true);
		const [savedSort] = sorting;

		return (
			<DsStack direction="column" gap={16}>
				<DsStack direction="row" gap={8} alignItems="center">
					<DsButtonV3 variant="secondary" size="small" onClick={() => setTableVisible((visible) => !visible)}>
						{tableVisible ? 'Unmount table' : 'Mount table'}
					</DsButtonV3>
					<DsTypography variant="body-sm-reg" color="secondary">
						Saved sort: {savedSort ? `${savedSort.id} ${savedSort.desc ? 'desc' : 'asc'}` : 'None'}
					</DsTypography>
				</DsStack>

				{tableVisible && <DsTable {...args} initialSorting={sorting} onSortingChange={setSorting} />}
			</DsStack>
		);
	},
};

/**
 * Change the sort of a table that is already mounted with `setSorting` on the `ref`, for example
 * to apply a saved view. It behaves as if the user had clicked the headers, so `onSortingChange`
 * is called and the next header click continues from the new sort. `getSorting` returns the
 * current sort.
 */
export const SetSortingWithRef: Story = {
	parameters: {
		docs: { source: { type: 'code' } },
	},
	render: function Render(args) {
		const tableRef = useRef<DsTableApi<Person>>(null);
		const [sorting, setSorting] = useState<SortingState>([]);
		const [currentSort] = sorting;

		return (
			<DsStack direction="column" gap={16}>
				<DsTypography variant="body-sm-reg" color="secondary">
					Current sort: {currentSort ? `${currentSort.id} ${currentSort.desc ? 'desc' : 'asc'}` : 'None'}
				</DsTypography>

				<DsStack direction="row" gap={8} flexWrap="wrap">
					<DsButtonV3
						variant="secondary"
						size="small"
						onClick={() => tableRef.current?.setSorting([{ id: 'age', desc: true }])}
					>
						Sort by age, descending
					</DsButtonV3>
					<DsButtonV3
						variant="secondary"
						size="small"
						onClick={() => tableRef.current?.setSorting([{ id: 'firstName', desc: false }])}
					>
						Sort by first name, ascending
					</DsButtonV3>
					<DsButtonV3 variant="secondary" size="small" onClick={() => tableRef.current?.setSorting([])}>
						Clear sort
					</DsButtonV3>
				</DsStack>

				<DsTable {...args} ref={tableRef} onSortingChange={setSorting} />
			</DsStack>
		);
	},
};
