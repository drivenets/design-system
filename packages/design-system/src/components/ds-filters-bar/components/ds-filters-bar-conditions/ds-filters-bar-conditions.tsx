import { useState } from 'react';
import { useDsFiltersBarContext } from '../../ds-filters-bar.context';
import {
	conditionDialogTab,
	filtersDialogTabs,
	fromFiltersDialogValue,
	conditionsNormalizer,
	draftWithoutField,
	normalizeFiltersDialogValue,
	toFiltersDialogValue,
} from '../../ds-filters-bar.utils';
import { ConditionChips } from '../ds-filters-bar-condition-chips';
import {
	FiltersDialog,
	type DsFiltersBarFiltersDialogTab,
	type DsFiltersBarFiltersDialogValue,
} from '../ds-filters-bar-filters-dialog';
import type { DsFilterOption, DsFiltersBarConditionsSlotProps } from '../../ds-filters-bar.types';

const EMPTY_DRAFT: DsFiltersBarFiltersDialogValue = Object.freeze([]);

/**
 * Filters view: the add-filter button with its filters dialog, and one chip per condition. A field
 * chip switches its operator in place, and opens the filters dialog on its field's tab.
 *
 * Owns the dialog draft: seeded from the filter document on open, passed through the host's
 * `normalizeDraft` on open and on every change, written back only on Save, and dropped on any other
 * close.
 */
export const Conditions = ({ ref, className, style, dialog }: DsFiltersBarConditionsSlotProps) => {
	const { fields, document, conditions, pins, views, locale, normalizeDraft, setConditions, setPins } =
		useDsFiltersBarContext();

	const [open, setOpen] = useState(false);
	const [draft, setDraft] = useState(EMPTY_DRAFT);
	const [initialTab, setInitialTab] = useState<string | undefined>(undefined);

	const normalize = (value: DsFiltersBarFiltersDialogValue) =>
		normalizeFiltersDialogValue(
			fields,
			conditions,
			pins,
			value,
			conditionsNormalizer(document, normalizeDraft),
		);

	const handleOpen = (tabId?: string) => {
		setDraft(normalize(toFiltersDialogValue(fields, conditions, pins)));
		setInitialTab(tabId);
		setOpen(true);
	};

	const draftDocument = {
		...document,
		conditions: fromFiltersDialogValue(fields, conditions, pins, draft).conditions,
	};

	const isOptionDisabled = (tab: DsFiltersBarFiltersDialogTab, option: DsFilterOption) =>
		tab.schema.type === 'enum' &&
		!!tab.schema.isOptionDisabled?.(option, draftWithoutField(draftDocument, tab.field, tab.subfield));

	const getTabDisabledReason = (tab: DsFiltersBarFiltersDialogTab) => {
		const parent = tab.subfield ? fields.find((field) => field.id === tab.field) : undefined;
		const withoutParent = {
			...draftDocument,
			conditions: draftDocument.conditions.filter(
				(condition) => condition.kind !== 'field' || condition.field !== tab.field,
			),
		};

		return (
			parent?.getDisabledReason?.(withoutParent) ??
			tab.schema.getDisabledReason?.(draftWithoutField(draftDocument, tab.field, tab.subfield))
		);
	};

	const handleSave = (value: DsFiltersBarFiltersDialogValue) => {
		const next = fromFiltersDialogValue(fields, conditions, pins, value);

		setConditions(conditionsNormalizer(document, normalizeDraft)(next.conditions));
		setPins(next.pins);
	};

	return (
		<ConditionChips
			ref={ref}
			locale={locale.chips}
			// With no view switch, the filter icon tells what the add button adds.
			addIcon={views.length > 1 ? 'add' : 'filter_alt'}
			className={className}
			style={style}
			canEdit={(condition) => conditionDialogTab(condition, fields) !== undefined}
			onAdd={() => handleOpen()}
			onEdit={(condition) => handleOpen(conditionDialogTab(condition, fields))}
		>
			<FiltersDialog
				className={dialog?.className}
				style={dialog?.style}
				open={open}
				tabs={filtersDialogTabs(fields)}
				value={draft}
				draft={open ? draftDocument : undefined}
				initialTab={initialTab}
				isOptionDisabled={isOptionDisabled}
				getTabDisabledReason={getTabDisabledReason}
				locale={locale.conditions}
				onOpenChange={setOpen}
				onChange={(_changed, value) => setDraft(normalize(value))}
				onSave={handleSave}
			/>
		</ConditionChips>
	);
};
