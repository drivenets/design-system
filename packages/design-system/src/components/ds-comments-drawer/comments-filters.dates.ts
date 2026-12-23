/**
 * Local midnight of a `YYYY-MM-DD` filter value.
 */
export const parseFilterDate = (value: string): Date => {
	const [year = 0, month = 1, day = 1] = value.split('-').map(Number);

	return new Date(year, month - 1, day);
};

export const formatFilterDate = (date: Date): string => {
	const year = String(date.getFullYear()).padStart(4, '0');
	const month = String(date.getMonth() + 1).padStart(2, '0');
	const day = String(date.getDate()).padStart(2, '0');

	return `${year}-${month}-${day}`;
};
