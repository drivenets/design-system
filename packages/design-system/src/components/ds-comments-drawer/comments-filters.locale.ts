import type { DsDatePickerLocale } from '../ds-date-picker';

export interface CommentsFiltersLocale {
	/**
	 * Title of the filters dialog.
	 * @default 'Filters'
	 */
	title?: string;
	/** @default 'Status' */
	status?: string;
	/** @default 'Unresolved' */
	unresolved?: string;
	/** @default 'Resolved' */
	resolved?: string;
	/** @default 'Action required' */
	actionRequired?: string;
	/** @default 'Author' */
	author?: string;
	/** @default 'No authors available' */
	noAuthors?: string;
	/** @default 'Date range' */
	dateRange?: string;
	/** @default 'Date' */
	date?: string;
	/** @default 'From' */
	from?: string;
	/** @default 'To' */
	to?: string;
	/** @default 'Select start date' */
	selectStartDate?: string;
	/** @default 'Select end date' */
	selectEndDate?: string;
	/** Language, calendar and button names of the date pickers. English by default. */
	datePicker?: DsDatePickerLocale;
	/** @default 'Labels' */
	labels?: string;
	/** @default 'Label' */
	label?: string;
	/** @default 'No labels available' */
	noLabels?: string;
	/** @default 'Clear all' */
	clearAll?: string;
	/** @default 'Apply' */
	apply?: string;
	/** @default 'Close' */
	close?: string;
	/** @default 'Clear all filters' */
	clearAllFilters?: string;
	/**
	 * Accessible name of the button that removes a filter chip.
	 * @default 'Delete tag'
	 */
	removeFilter?: string;
	/** @default 'Show more' */
	showMore?: string;
	/** @default 'Show less' */
	showLess?: string;
	/**
	 * `from` and `to` are local YYYY-MM-DD dates.
	 * @default (from, to) => `${from ?? '...'} to ${to ?? '...'}`
	 */
	dateRangeValue?: (from: string | undefined, to: string | undefined) => string;
}

export const defaultCommentsFiltersLocale: Required<CommentsFiltersLocale> = Object.freeze({
	title: 'Filters',
	status: 'Status',
	unresolved: 'Unresolved',
	resolved: 'Resolved',
	actionRequired: 'Action required',
	author: 'Author',
	noAuthors: 'No authors available',
	dateRange: 'Date range',
	date: 'Date',
	from: 'From',
	to: 'To',
	selectStartDate: 'Select start date',
	selectEndDate: 'Select end date',
	datePicker: {},
	labels: 'Labels',
	label: 'Label',
	noLabels: 'No labels available',
	clearAll: 'Clear all',
	apply: 'Apply',
	close: 'Close',
	clearAllFilters: 'Clear all filters',
	removeFilter: 'Delete tag',
	showMore: 'Show more',
	showLess: 'Show less',
	dateRangeValue: (from: string | undefined, to: string | undefined) => `${from ?? '...'} to ${to ?? '...'}`,
});
