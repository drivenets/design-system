import { type KeyboardEvent, useId, useState } from 'react';
import { DsButtonV3 } from '../../../ds-button-v3';
import { DsIcon } from '../../../ds-icon';
import { DsModal } from '../../../ds-modal';
import { DsTag } from '../../../ds-tag';
import { DsTextInput } from '../../../ds-text-input';
import { DsTypography } from '../../../ds-typography';
import { useDsFiltersBarContext } from '../../ds-filters-bar.context';
import { conditionsNormalizer, createConditionId, draftWithoutField } from '../../ds-filters-bar.utils';
import { ConditionChips } from '../ds-filters-bar-condition-chips';
import type { DsFiltersBarBuilderSlotProps } from '../../ds-filters-bar.types';
import {
	type BuilderChoice,
	type BuilderDraft,
	type BuilderPathSegment,
	builderDraftConditions,
	builderDraftFromCondition,
	chooseBuilderOption,
	describeBuilderStep,
	emptyBuilderDraft,
	heldOptionValues,
	normalizeBuilderDraft,
	setBuilderInput,
	toFieldCondition,
} from './ds-filters-bar-builder.utils';
import styles from './ds-filters-bar-builder.module.scss';

interface SelectionPathProps {
	segments: ReadonlyArray<BuilderPathSegment>;
	clearLabel: string;
	onClear: () => void;
}

const SelectionPath = ({ segments, clearLabel, onClear }: SelectionPathProps) => {
	if (segments.length === 0) {
		return null;
	}

	return (
		<div className={styles.pathRow}>
			<DsTag
				selected
				label={
					<span className={styles.path}>
						{segments.map((segment, index) => (
							<span key={segment.key} className={styles.segment}>
								{index > 0 && (
									<>
										<span className={styles.visuallyHidden}>, </span>
										<DsIcon
											icon="keyboard_arrow_right"
											size="tiny"
											aria-hidden
											className={styles.separator}
										/>
									</>
								)}
								<span className={segment.emphasized ? styles.pathValue : undefined}>{segment.text}</span>
							</span>
						))}
					</span>
				}
				locale={{ deleteAriaLabel: clearLabel }}
				onDelete={onClear}
			/>
		</div>
	);
};

/**
 * Builder view: the add button and the same condition chips as the filters view. The add button
 * opens the query builder dialog empty to add a condition; a field chip opens it filled from that
 * condition, and Save replaces it. The dialog builds one condition step by step — the field's type
 * decides the steps: compound: subfield, then operator and value; text, number and date: operator,
 * then value; enum: value. Date presets and enum options are offered on the value step. A condition
 * the dialog cannot hold, such as several enum values or a range, opens at its value step with the
 * value empty. Save and close keep the builder view. Renders nothing while an Advanced query is the
 * source.
 *
 * Owns the dialog and its draft: empty when opened from the add button, filled from the condition
 * when opened from a field chip. On open and on each change, the conditions Save would leave pass
 * through the host's `normalizeDraft`. Save adds or replaces that one condition, keeps what `normalizeDraft`
 * changed, and closes; any other close drops the draft.
 */
export const Builder = ({ suggestedFields, ref, className, style }: DsFiltersBarBuilderSlotProps) => {
	const {
		fields,
		document,
		conditions,
		query,
		locale: barLocale,
		normalizeDraft,
		setConditions,
	} = useDsFiltersBarContext();
	const locale = barLocale.builder;
	const [open, setOpen] = useState(false);
	const [draft, setDraft] = useState(emptyBuilderDraft);
	const [conditionId, setConditionId] = useState('');
	const inputId = useId();

	// The conditions are ignored while an Advanced query filters, so neither show them nor add to them.
	// A dialog left open would come back with a stale draft once the query clears.
	if (query !== null) {
		if (open) {
			setOpen(false);
		}

		return null;
	}

	const builtOf = (next: BuilderDraft, id: string) => {
		const built = toFieldCondition(fields, next);

		return built && { ...built, id };
	};
	const normalizeConditions = conditionsNormalizer(document, normalizeDraft);
	const condition = builtOf(draft, conditionId);
	const draftConditions = open
		? builderDraftConditions(conditions, condition, normalizeConditions)
		: conditions;
	const draftDocument = { ...document, conditions: draftConditions };
	const optionsDraft = draft.fieldId
		? draftWithoutField(draftDocument, draft.fieldId, draft.subfieldId ?? undefined)
		: draftDocument;
	const view = describeBuilderStep(
		fields,
		draft,
		suggestedFields,
		locale,
		optionsDraft,
		heldOptionValues(conditions, conditionId, draft),
	);

	const normalizeWith = (next: BuilderDraft, id: string) => {
		const built = builtOf(next, id);
		const normalized = builderDraftConditions(conditions, built, normalizeConditions);

		return normalizeBuilderDraft(fields, next, built, normalized);
	};

	const openWith = (next: BuilderDraft, id: string) => {
		setDraft(normalizeWith(next, id));
		setConditionId(id);
		setOpen(true);
	};

	const update = (next: BuilderDraft) => setDraft(normalizeWith(next, conditionId));

	const save = () => {
		if (!condition) {
			return;
		}

		setConditions(builderDraftConditions(conditions, condition, normalizeConditions));
		setOpen(false);
	};

	const choose = (choice: BuilderChoice) => {
		if (choice.disabled) {
			return;
		}

		update(chooseBuilderOption(fields, draft, choice));
	};

	const handleInputKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
		if (event.key !== 'Enter') {
			return;
		}

		event.preventDefault();

		if (view.inputMode === 'value') {
			save();

			return;
		}

		const [onlyChoice] = view.choices;

		if (view.choices.length === 1 && onlyChoice && !onlyChoice.disabled) {
			choose(onlyChoice);
		}
	};

	return (
		<ConditionChips
			ref={ref}
			locale={barLocale.chips}
			className={className}
			style={style}
			canEdit={(chip) => fields.some((field) => field.id === chip.field)}
			onAdd={() => openWith(emptyBuilderDraft(), createConditionId())}
			onEdit={(chip) => openWith(builderDraftFromCondition(fields, chip), chip.id)}
		>
			<DsModal open={open} dividers closeOnInteractOutside className={styles.dialog} onOpenChange={setOpen}>
				<DsModal.Header className={styles.header}>
					<DsModal.Title>{locale.title}</DsModal.Title>
					<DsButtonV3
						variant="tertiary"
						size="small"
						icon="close"
						aria-label={locale.close}
						onClick={() => setOpen(false)}
					/>
				</DsModal.Header>

				<DsModal.Body className={styles.body}>
					<SelectionPath
						segments={view.path}
						clearLabel={locale.clear}
						onClear={() => update(emptyBuilderDraft())}
					/>

					<div className={styles.search}>
						<label htmlFor={inputId} className={styles.visuallyHidden}>
							{view.placeholder}
						</label>
						<DsTextInput
							id={inputId}
							className={styles.input}
							value={view.inputValue}
							placeholder={view.placeholder}
							slots={{ startAdornment: <DsIcon icon="search" size="tiny" aria-hidden /> }}
							onValueChange={(value) => update(setBuilderInput(fields, draft, value))}
							onKeyDown={handleInputKeyDown}
						/>
					</div>

					{view.caption && (
						<div className={styles.options} role="group" aria-label={view.caption}>
							<DsTypography variant="body-xs-reg" className={styles.caption}>
								{view.caption}
							</DsTypography>
							<div className={styles.choices}>
								{view.choices.map((choice) => (
									<DsTag
										key={`${choice.kind}-${choice.id}`}
										label={
											choice.content === undefined ? (
												choice.label
											) : (
												<>
													<span aria-hidden>{choice.content}</span>
													<span className={styles.visuallyHidden}>{choice.label}</span>
												</>
											)
										}
										selected={choice.id === view.selectedChoiceId}
										disabled={choice.disabled}
										onClick={() => choose(choice)}
									/>
								))}
							</div>
						</div>
					)}
				</DsModal.Body>

				<DsModal.Footer className={styles.footer}>
					<DsModal.Actions>
						<DsButtonV3 variant="primary" size="medium" disabled={!condition} onClick={save}>
							{locale.save}
						</DsButtonV3>
					</DsModal.Actions>
				</DsModal.Footer>
			</DsModal>
		</ConditionChips>
	);
};
