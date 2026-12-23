import type { RowSelectionState } from '@tanstack/react-table';

export const toRowSelectionState = (selection: Record<string, boolean>): RowSelectionState => {
	const rowSelection: RowSelectionState = {};

	for (const [id, selected] of Object.entries(selection)) {
		if (selected) {
			rowSelection[id] = true;
		}
	}

	return rowSelection;
};
