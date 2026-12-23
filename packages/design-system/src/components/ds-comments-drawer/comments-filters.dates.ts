/**
 * Local midnight of a `YYYY-MM-DD` filter value.
 */
export const parseFilterDate = (value: string): Date => {
	const [year = 0, month = 1, day = 1] = value.split('-').map(Number);

	return new Date(year, month - 1, day);
};
