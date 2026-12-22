import { type KeyboardEvent, useId, useState } from 'react';
import classNames from 'classnames';
import { DsButtonV3 } from '../../../ds-button-v3';
import { DsDropdownMenu } from '../../../ds-dropdown-menu';
import { DsIcon } from '../../../ds-icon';
import { DsModal } from '../../../ds-modal';
import { DsTag } from '../../../ds-tag';
import { DsTextInput } from '../../../ds-text-input';
import { DsTypography } from '../../../ds-typography';
import { useDsFiltersBarContext } from '../../ds-filters-bar.context';
import { conditionsNormalizer, createConditionId, draftWithoutField } from '../../ds-filters-bar.utils';
import { filterTreeSnapshot } from '../../tree-field';
import { useOptionLoader } from '../../use-option-loader';
import { ConditionChips } from '../ds-filters-bar-condition-chips';
import { GroupPart, type GroupPartLocale } from '../ds-filters-bar-group-part';
import { LoadState } from '../ds-filters-bar-load-state';
import { TreeOptions } from '../ds-filters-bar-tree-options';
import {
	emptyFilterDocument,
	type DsFilterDocument,
	type DsFilterFieldCondition,
	type DsFiltersBarBuilderSlotProps,
} from '../../ds-filters-bar.types';
import type { DsFiltersBarBuilderLocale } from './ds-filters-bar-builder.types';
import {
	type BuilderAddablePart,
	type BuilderChoice,
	type BuilderDraft,
	type BuilderPartBox,
	type BuilderPathSegment,
	type BuilderRevisitStep,
	activateBuilderGroupPart,
	addBuilderGroupPart,
	builderDraftConditions,
	builderDraftFromCondition,
	builderGroup,
	builderOptionLoader,
	builderScalar,
	chooseBuilderOption,
	describeBuilderGroup,
	describeBuilderStep,
	emptyBuilderDraft,
	heldOptionValues,
	normalizeBuilderDraft,
	removeBuilderGroupPart,
	revisitBuilderStep,
	setBuilderGroupPart,
	setBuilderGroupPartOperator,
	setBuilderInput,
	toFieldCondition,
	withLoadedOptions,
} from './ds-filters-bar-builder.utils';
import styles from './ds-filters-bar-builder.module.scss';

type Locale = Required<DsFiltersBarBuilderLocale>;

const segmentName = (step: BuilderRevisitStep, text: string, locale: Locale): string => {
	switch (step) {
		case 'field':
			return locale.changeField(text);
		case 'subfield':
			return locale.changeSubfield(text);
		case 'operator':
			return locale.changeOperator(text);
	}
};

interface SelectionPathProps {
	segments: ReadonlyArray<BuilderPathSegment>;
	revisit: BuilderRevisitStep | null;
	locale: Locale;
	onRevisit: (step: BuilderRevisitStep) => void;
	onClear: () => void;
}

const SelectionPath = ({ segments, revisit, locale, onRevisit, onClear }: SelectionPathProps) => {
	if (segments.length === 0) {
		return null;
	}

	return (
		<div className={styles.pathRow}>
			<div className={styles.pathBox}>
				<DsTypography asChild variant="body-sm-reg">
					<span className={styles.path}>
						{segments.map((segment, index) => {
							const step = segment.key === 'value' ? null : segment.key;
							const isRevisited = !!step && step === revisit;

							return (
								<span key={segment.key} className={styles.segment}>
									{index > 0 && (
										<DsIcon
											icon="keyboard_arrow_right"
											size="tiny"
											aria-hidden
											className={styles.separator}
										/>
									)}
									{step ? (
										<button
											type="button"
											className={classNames(styles.segmentButton, {
												[styles.revisitedSegment]: isRevisited,
											})}
											aria-label={segmentName(step, segment.text, locale)}
											aria-current={isRevisited ? 'step' : undefined}
											onClick={() => onRevisit(step)}
										>
											{segment.text}
										</button>
									) : (
										<span className={segment.emphasized ? styles.pathValue : undefined}>{segment.text}</span>
									)}
								</span>
							);
						})}
					</span>
				</DsTypography>
				<DsButtonV3 variant="tertiary" size="tiny" icon="close" aria-label={locale.clear} onClick={onClear} />
			</div>
		</div>
	);
};

const MAX_ADD_TAGS = 2;

interface PartBoxProps {
	box: BuilderPartBox;
	active: boolean;
	locale: Locale;
	onActivate: () => void;
	onRemove: () => void;
}

const PartBox = ({
	box: { part, operator, names, missing },
	active,
	locale,
	onActivate,
	onRemove,
}: PartBoxProps) => (
	<div
		className={classNames(styles.partBox, {
			[styles.activePartBox]: active,
			[styles.missingPartBox]: missing,
		})}
	>
		<button type="button" className={styles.partBoxButton} aria-pressed={active} onClick={onActivate}>
			<DsTypography asChild variant="body-sm-reg">
				<span className={styles.partBoxText}>
					<span className={styles.partLabel}>
						{operator ? `${part.label} ${operator} ` : `${part.label}: `}
					</span>
					<span className={styles.partValue}>{names.length ? names.join(', ') : locale.emptyPart}</span>
				</span>
			</DsTypography>
		</button>
		{!part.required && (
			<DsButtonV3
				variant="tertiary"
				size="tiny"
				icon="close"
				aria-label={locale.removePart(part.label)}
				onClick={onRemove}
			/>
		)}
	</div>
);

interface AddPartsProps {
	parts: ReadonlyArray<BuilderAddablePart>;
	locale: Locale;
	onAdd: (partId: string) => void;
}

const AddParts = ({ parts, locale, onAdd }: AddPartsProps) => {
	if (parts.length > MAX_ADD_TAGS) {
		return (
			<DsDropdownMenu.Root onSelect={onAdd}>
				<DsDropdownMenu.Trigger asChild>
					<DsButtonV3 variant="tertiary" size="small" icon="add">
						{locale.addPart}
					</DsButtonV3>
				</DsDropdownMenu.Trigger>
				<DsDropdownMenu.Content>
					{parts.map(({ part, disabled }) => (
						<DsDropdownMenu.Item key={part.id} value={part.id} disabled={disabled}>
							{part.label}
						</DsDropdownMenu.Item>
					))}
				</DsDropdownMenu.Content>
			</DsDropdownMenu.Root>
		);
	}

	return parts.map(({ part, disabled }) => (
		<DsTag
			key={part.id}
			label={part.label}
			aria-label={locale.addNamedPart(part.label)}
			disabled={disabled}
			slots={{ icon: <DsIcon icon="add" size="tiny" aria-hidden /> }}
			onClick={() => onAdd(part.id)}
		/>
	));
};

/**
 * Builder view: the add button and the same condition chips as the filters view. The add button
 * opens the query builder dialog empty to add a condition; a field chip opens it filled from that
 * condition, and Save replaces it. The dialog builds one condition step by step — the field's type
 * decides the steps: compound: subfield, then operator and value; text, number, date and tree:
 * operator, then value; enum: value; group: one box per part, with the active part's control
 * below and Confirm in place of Save. Date presets and enum options are offered on the value step,
 * a tree field shows its tree there. A condition the dialog cannot hold, such as several enum
 * values or a range, opens at its value step with the value empty. The field, subfield and operator in
 * the selection path go back to that step; a new subfield or operator keeps the later steps that
 * still fit, a new field starts over. Save and close keep the builder view.
 *
 * Owns the dialog and its draft: empty when opened from the add button, filled from the condition
 * when opened from a field chip. On open and on each change, the conditions Save would leave pass
 * through the host's `normalizeDraft`. Save adds or replaces that one condition, keeps what `normalizeDraft`
 * changed, and closes; any other close drops the draft.
 */
export const Builder = ({ suggestedFields, ref, className, style }: DsFiltersBarBuilderSlotProps) => {
	const {
		fields: schemaFields,
		document,
		conditions,
		locale: barLocale,
		normalizeDraft,
		setConditions,
	} = useDsFiltersBarContext();
	const locale = barLocale.builder;
	const [open, setOpen] = useState(false);
	const [draft, setDraft] = useState(emptyBuilderDraft);
	const [conditionId, setConditionId] = useState('');
	const inputId = useId();
	const scalar = open ? builderScalar(schemaFields, draft) : null;
	const loadOptions = builderOptionLoader(scalar);
	const normalizeConditions = conditionsNormalizer(document, normalizeDraft);
	const buildFrom = (from: typeof schemaFields, next: BuilderDraft, id: string) => {
		const built = toFieldCondition(from, next);

		return built && { ...built, id };
	};
	const documentWith = (built: DsFilterFieldCondition | null) => ({
		...document,
		conditions: open ? builderDraftConditions(conditions, built, normalizeConditions) : conditions,
	});
	const withoutOwnField = (source: DsFilterDocument) =>
		draft.fieldId ? draftWithoutField(source, draft.fieldId, draft.subfieldId ?? undefined) : source;
	const loader = useOptionLoader({
		load: loadOptions,
		search: scalar?.type === 'tree' ? '' : draft.query,
		// Built from the schema options: the loaded ones depend on this draft.
		draft: loadOptions
			? withoutOwnField(documentWith(buildFrom(schemaFields, draft, conditionId)))
			: emptyFilterDocument,
		scope: [draft.fieldId, draft.subfieldId].join('.'),
	});
	const fields = loadOptions ? withLoadedOptions(schemaFields, draft, loader.items) : schemaFields;

	const treeScalar = open ? builderScalar(fields, draft) : null;
	const group = open ? builderGroup(fields, draft) : null;
	const groupView = group && describeBuilderGroup(group, draft);
	const activePart = groupView?.active ?? null;
	const builtOf = (next: BuilderDraft, id: string) => buildFrom(fields, next, id);
	const condition = builtOf(draft, conditionId);
	const optionsDraft = withoutOwnField(documentWith(condition));
	const partLocale: GroupPartLocale = {
		...locale,
		search: () => locale.searchValue,
		searchPlaceholder: () => locale.searchValue,
	};
	const showsSearch = !group || (!!activePart && activePart.type !== 'text');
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

		if (view.inputMode === 'value' || view.showsTree || view.showsGroup) {
			save();

			return;
		}

		const [onlyChoice] = view.choices;
		// While a new search loads, the only choice may be from the previous one.
		const isSettled = !loadOptions || loader.status === 'ready';

		if (view.choices.length === 1 && onlyChoice && !onlyChoice.disabled && isSettled) {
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
			onEdit={(chip, partId) => {
				const opened = builderDraftFromCondition(fields, chip);

				openWith(partId ? activateBuilderGroupPart(opened, partId) : opened, chip.id);
			}}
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
						revisit={draft.revisit}
						locale={locale}
						onRevisit={(step) => update(revisitBuilderStep(draft, step))}
						onClear={() => update(emptyBuilderDraft())}
					/>

					{group && groupView && (
						<div className={styles.partRow}>
							{groupView.boxes.map((box) => (
								<PartBox
									key={box.part.id}
									box={box}
									active={box.part.id === activePart?.id}
									locale={locale}
									onActivate={() => update(activateBuilderGroupPart(draft, box.part.id))}
									onRemove={() => update(removeBuilderGroupPart(group, draft, box.part.id))}
								/>
							))}
							<AddParts
								parts={groupView.addable}
								locale={locale}
								onAdd={(partId) => update(addBuilderGroupPart(draft, partId))}
							/>
						</div>
					)}

					{showsSearch && (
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
					)}

					{group && activePart && (
						<GroupPart
							key={activePart.id}
							group={group}
							part={activePart}
							value={draft.groupValue}
							selectedOptions={draft.groupOptions}
							enabled={open}
							draft={documentWith(condition)}
							conditionId={conditionId}
							search={activePart.type === 'text' ? undefined : draft.query}
							locale={partLocale}
							className={styles.groupPart}
							onValueChange={(partValue, loaded) =>
								update(setBuilderGroupPart(group, draft, activePart.id, partValue, loaded))
							}
							onOperatorChange={(operator) =>
								update(setBuilderGroupPartOperator(group, draft, activePart.id, operator))
							}
						/>
					)}

					{view.showsTree && treeScalar?.type === 'tree' && (
						<TreeOptions
							label={treeScalar.label}
							nodes={treeScalar.nodes}
							value={draft.treeValues}
							search={draft.query}
							status={loadOptions ? loader.status : undefined}
							locale={locale}
							className={styles.tree}
							renderOption={treeScalar.renderOption}
							onRetry={loader.retry}
							onValueChange={(treeValues) =>
								update({
									...draft,
									treeValues,
									treeOptions: filterTreeSnapshot(treeScalar.nodes, treeValues, draft.treeOptions),
								})
							}
						/>
					)}

					{view.caption && (
						<div
							className={styles.options}
							role="group"
							aria-label={view.caption}
							aria-busy={!!loadOptions && loader.status === 'loading'}
						>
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
							{loadOptions && (
								<LoadState
									status={loader.status}
									isEmpty={!view.choices.length}
									locale={locale}
									onRetry={loader.retry}
								/>
							)}
						</div>
					)}
				</DsModal.Body>

				<DsModal.Footer className={styles.footer}>
					<DsModal.Actions>
						<DsButtonV3 variant="primary" size="medium" disabled={!condition} onClick={save}>
							{group ? locale.confirm : locale.save}
						</DsButtonV3>
					</DsModal.Actions>
				</DsModal.Footer>
			</DsModal>
		</ConditionChips>
	);
};
