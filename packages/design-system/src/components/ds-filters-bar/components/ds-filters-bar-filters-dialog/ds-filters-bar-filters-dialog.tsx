import { useId, useState, type ReactNode } from 'react';
import classNames from 'classnames';
import { DsButtonV3 } from '../../../ds-button-v3';
import { DsCheckbox } from '../../../ds-checkbox';
import { DsDateInput } from '../../../ds-date-input';
import { DsIcon } from '../../../ds-icon';
import { DsModal } from '../../../ds-modal';
import { DsNumberInput } from '../../../ds-number-input';
import { DsPinToggle } from '../../../ds-pin-toggle';
import { DsRadioGroup } from '../../../ds-radio-group';
import { DsSelect } from '../../../ds-select';
import { DsTextInput } from '../../../ds-text-input';
import { DsTooltip } from '../../../ds-tooltip';
import { DsTypography } from '../../../ds-typography';
import { DsVerticalTabs } from '../../../ds-vertical-tabs';
import {
	emptyFilterDocument,
	type DsFilterDocument,
	type DsFilterOption,
	type DsFilterRange,
	type DsFilterResolvedOperator,
	type DsFilterResolvedScalarField,
	type DsFilterTreeNode,
} from '../../ds-filters-bar.types';
import {
	canPinOptions,
	draftWithoutField,
	emptyFiltersDialogEntry,
	groupOf,
	filtersDialogEntryMissingParts,
	isFiltersDialogEntrySet,
	isGroupTab,
	preferredOptions,
} from '../../ds-filters-bar.utils';
import { groupSnapshot, setGroupPart, setGroupPartOperator } from '../../group-field';
import { resolveScalarField } from '../../resolve-fields';
import { filterTreeNames, filterTreeSnapshot } from '../../tree-field';
import {
	type OptionLoader,
	treeOptionsLoader,
	useOptionLoader,
	withHeldOptions,
} from '../../use-option-loader';
import { GroupPart, type GroupPartLocale } from '../ds-filters-bar-group-part';
import { LoadState } from '../ds-filters-bar-load-state';
import { TreeOptions } from '../ds-filters-bar-tree-options';
import {
	type DsFiltersBarFiltersDialogDateEntry,
	type DsFiltersBarFiltersDialogEntry,
	type DsFiltersBarFiltersDialogEnumEntry,
	type DsFiltersBarFiltersDialogGroupEntry,
	type DsFiltersBarFiltersDialogGroupTab,
	type DsFiltersBarFiltersDialogNumberEntry,
	type DsFiltersBarFiltersDialogScalarTab,
	type DsFiltersBarFiltersDialogProps,
	type DsFiltersBarFiltersDialogTab,
	type DsFiltersBarFiltersDialogTextEntry,
	type DsFiltersBarFiltersDialogTreeEntry,
	type DsFiltersBarFiltersDialogValue,
	defaultDsFiltersBarFiltersDialogLocale,
} from './ds-filters-bar-filters-dialog.types';
import styles from './ds-filters-bar-filters-dialog.module.scss';

type Locale = Required<NonNullable<DsFiltersBarFiltersDialogProps['locale']>>;

const BETWEEN = 'between';

const isEntryOf = (entry: DsFiltersBarFiltersDialogEntry, tab: DsFiltersBarFiltersDialogTab) =>
	entry.field === tab.field && entry.subfield === tab.subfield && entry.type === tab.schema.type;

const getEntry = (
	value: DsFiltersBarFiltersDialogValue,
	tab: DsFiltersBarFiltersDialogTab,
): DsFiltersBarFiltersDialogEntry =>
	value.find((entry) => isEntryOf(entry, tab)) ?? emptyFiltersDialogEntry(tab);

const isSameTab = (a: DsFiltersBarFiltersDialogEntry, b: DsFiltersBarFiltersDialogEntry) =>
	a.field === b.field && a.subfield === b.subfield;

const replaceEntry = (
	value: DsFiltersBarFiltersDialogValue,
	changed: DsFiltersBarFiltersDialogEntry,
): DsFiltersBarFiltersDialogValue => {
	const exists = value.some((entry) => isSameTab(entry, changed));

	if (!exists) {
		return [...value, changed];
	}

	return value.map((entry) => (isSameTab(entry, changed) ? changed : entry));
};

const toggle = (list: ReadonlyArray<string>, item: string, on: boolean): ReadonlyArray<string> => {
	if (!on) {
		return list.filter((current) => current !== item);
	}

	return list.includes(item) ? list : [...list, item];
};

/**
 * `DsNumberInput` reports an empty input as `NaN`
 */
const toNumberOrNull = (value: number): number | null => (Number.isNaN(value) ? null : value);

interface TabLabelProps {
	tab: DsFiltersBarFiltersDialogTab;
	/**
	 * Absent while the tab is untouched and has no condition
	 */
	entry?: DsFiltersBarFiltersDialogEntry;
	locale: Locale;
}

const setCountOf = (tab: DsFiltersBarFiltersDialogTab, entry: DsFiltersBarFiltersDialogEntry | undefined) => {
	if (!entry) {
		return 0;
	}

	switch (entry.type) {
		case 'enum':
			return entry.selected.length;
		case 'tree': {
			const nodes = tab.schema.type === 'tree' ? (tab.schema.nodes ?? []) : [];

			return filterTreeNames(nodes, entry.selected, entry.selectedOptions).length;
		}
		default:
			return Number(isFiltersDialogEntrySet(tab, entry));
	}
};

const TabLabel = ({ tab, entry, locale }: TabLabelProps) => {
	const setCount = setCountOf(tab, entry);
	const hasPins = entry?.type === 'enum' && entry.pinned.length > 0;

	return (
		<>
			<DsTypography variant="body-sm-reg" className={styles.tabLabel}>
				{tab.label}
			</DsTypography>
			{setCount > 0 && (
				<>
					<span className={styles.counter} aria-hidden>
						<span className={styles.counterDot} />
						<DsTypography variant="body-xs-semi-bold">{setCount}</DsTypography>
					</span>
					<span className={styles.visuallyHidden}>{locale.selectedCount(setCount)}</span>
				</>
			)}
			{hasPins && (
				<span className={styles.tabPin} role="img" aria-label={locale.pinned}>
					<DsIcon icon="keep" size="tiny" filled aria-hidden />
				</span>
			)}
		</>
	);
};

interface LabeledInputProps {
	label: string;
	children: (id: string) => ReactNode;
}

const LabeledInput = ({ label, children }: LabeledInputProps) => {
	const id = useId();

	return (
		<>
			<label htmlFor={id} className={styles.visuallyHidden}>
				{label}
			</label>
			{children(id)}
		</>
	);
};

interface OperatorSelectProps<TOperator extends string> {
	label: string;
	operators: ReadonlyArray<DsFilterResolvedOperator>;
	value: TOperator;
	/**
	 * Adds the `between` option, for number and date tabs whose field has `=`
	 */
	withBetween?: boolean;
	locale: Locale;
	onValueChange: (operator: TOperator) => void;
}

const OperatorSelect = <TOperator extends string>({
	label,
	operators,
	value,
	withBetween = false,
	locale,
	onValueChange,
}: OperatorSelectProps<TOperator>) => {
	const options: Array<{ value: string; label: string }> = operators.map((operator) => ({
		value: operator.value,
		label: locale.operatorOption(label, operator),
	}));

	if (withBetween && operators.some((operator) => operator.value === '=')) {
		options.push({ value: BETWEEN, label: locale.betweenOption(label) });
	}

	const handleValueChange = (next: string) => {
		const option = options.find((item) => item.value === next);

		if (option && option.value !== value) {
			onValueChange(option.value as TOperator);
		}
	};

	return (
		<LabeledInput label={locale.operator}>
			{(id) => (
				<DsSelect
					id={id}
					className={styles.control}
					options={options}
					value={value}
					onValueChange={handleValueChange}
				/>
			)}
		</LabeledInput>
	);
};

/**
 * A tab whose field has its operators and presets spelled out
 */
type ResolvedTab = Omit<DsFiltersBarFiltersDialogScalarTab, 'schema'> & {
	schema: DsFilterResolvedScalarField;
};

interface PanelProps<TEntry extends DsFiltersBarFiltersDialogEntry> {
	tab: ResolvedTab;
	entry: TEntry;
	locale: Locale;
	onEntryChange: (entry: DsFiltersBarFiltersDialogEntry) => void;
}

interface EnumPanelProps extends PanelProps<DsFiltersBarFiltersDialogEnumEntry> {
	open: boolean;
	search: string;
	draft: DsFilterDocument;
	isOptionDisabled: (option: DsFilterOption) => boolean;
	onSearchChange: (search: string) => void;
}

const toggleOption = (
	list: ReadonlyArray<DsFilterOption>,
	option: DsFilterOption,
	on: boolean,
): ReadonlyArray<DsFilterOption> => [
	...list.filter((item) => item.value !== option.value),
	...(on ? [option] : []),
];

interface OptionListProps {
	tab: ResolvedTab;
	entry: DsFiltersBarFiltersDialogEnumEntry;
	options: ReadonlyArray<DsFilterOption>;
	busy?: boolean;
	children?: ReactNode;
	isOptionDisabled: (option: DsFilterOption) => boolean;
	onEntryChange: (entry: DsFiltersBarFiltersDialogEntry) => void;
}

const OptionList = ({
	tab,
	entry,
	options,
	busy = false,
	children,
	isOptionDisabled,
	onEntryChange,
}: OptionListProps) => {
	const canPin = canPinOptions(tab);
	const renderOption = tab.schema.type === 'enum' ? tab.schema.renderOption : undefined;

	return (
		<div className={styles.options} role="group" aria-label={tab.label} aria-busy={busy}>
			{options.map((option) => {
				const checked = entry.selected.includes(option.value);

				return (
					<DsCheckbox
						key={option.value}
						size="large"
						className={styles.option}
						label={
							renderOption ? (
								<>
									<span aria-hidden>{renderOption(option)}</span>
									<span className={styles.visuallyHidden}>{option.label}</span>
								</>
							) : (
								option.label
							)
						}
						checked={checked}
						disabled={!checked && isOptionDisabled(option)}
						actions={
							canPin && (
								<DsPinToggle
									className={styles.optionPin}
									itemLabel={option.label}
									pinned={entry.pinned.includes(option.value)}
									onPinnedChange={(next) =>
										onEntryChange({ ...entry, pinned: toggle(entry.pinned, option.value, next) })
									}
								/>
							)
						}
						onCheckedChange={(next) =>
							onEntryChange({
								...entry,
								selected: toggle(entry.selected, option.value, next === true),
								selectedOptions: toggleOption(entry.selectedOptions ?? [], option, next === true),
							})
						}
					/>
				);
			})}
			{children}
		</div>
	);
};

interface LoadedOptionListProps extends Omit<OptionListProps, 'options' | 'busy' | 'children'> {
	loader: OptionLoader<DsFilterOption>;
	locale: Locale;
}

/**
 * Checked options the latest result leaves out stay listed first, so they can still be unchecked
 */
const LoadedOptionList = ({
	loader: { status, items, retry },
	locale,
	...listProps
}: LoadedOptionListProps) => {
	const { tab, entry } = listProps;
	const known = tab.schema.type === 'enum' ? preferredOptions(tab.schema, entry.selectedOptions ?? []) : [];
	const options = withHeldOptions(entry.selected, items, known);

	return (
		<OptionList {...listProps} options={options} busy={status === 'loading'}>
			<LoadState status={status} isEmpty={!options.length} locale={locale} onRetry={retry} />
		</OptionList>
	);
};

/**
 * The checked options of `entry`, from its snapshot or else from `seen`, leaving out values that
 * neither holds
 */
const withSeenOptions = (
	entry: DsFiltersBarFiltersDialogEntry,
	seen: ReadonlyArray<DsFilterOption>,
): DsFiltersBarFiltersDialogEntry => {
	if (entry.type !== 'enum') {
		return entry;
	}

	const known = [...(entry.selectedOptions ?? []), ...seen];

	return {
		...entry,
		selectedOptions: entry.selected.flatMap((value) => known.find((option) => option.value === value) ?? []),
	};
};

const EnumPanel = ({
	tab,
	entry,
	open,
	search,
	draft,
	locale,
	isOptionDisabled,
	onSearchChange,
	onEntryChange,
}: EnumPanelProps) => {
	const loadOptions = tab.schema.type === 'enum' ? tab.schema.loadOptions : undefined;
	const loader = useOptionLoader({
		// The dialog stays mounted while closed, so it must not load then.
		load: open ? loadOptions : undefined,
		search,
		draft: draftWithoutField(draft, tab.field, tab.subfield),
		scope: tab.id,
	});

	if (tab.schema.type !== 'enum') {
		return null;
	}

	const { options } = tab.schema;
	const query = search.trim().toLowerCase();
	const changeEntry = loadOptions
		? (next: DsFiltersBarFiltersDialogEntry) => onEntryChange(withSeenOptions(next, loader.items))
		: onEntryChange;

	return (
		<>
			<div className={styles.panelHeader}>
				<OperatorSelect
					label={tab.label}
					operators={tab.schema.operators}
					value={entry.operator}
					locale={locale}
					onValueChange={(operator) => changeEntry({ ...entry, operator })}
				/>
				<LabeledInput label={locale.search(tab.label)}>
					{(id) => (
						<DsTextInput
							id={id}
							className={styles.control}
							value={search}
							placeholder={locale.searchPlaceholder(tab.label)}
							slots={{ startAdornment: <DsIcon icon="search" size="tiny" aria-hidden /> }}
							onValueChange={onSearchChange}
						/>
					)}
				</LabeledInput>
			</div>

			{loadOptions ? (
				<LoadedOptionList
					tab={tab}
					entry={entry}
					loader={loader}
					locale={locale}
					isOptionDisabled={isOptionDisabled}
					onEntryChange={changeEntry}
				/>
			) : (
				<OptionList
					tab={tab}
					entry={entry}
					options={options.filter((option) => option.label.toLowerCase().includes(query))}
					isOptionDisabled={isOptionDisabled}
					onEntryChange={onEntryChange}
				/>
			)}
		</>
	);
};

interface TreePanelProps extends PanelProps<DsFiltersBarFiltersDialogTreeEntry> {
	open: boolean;
	search: string;
	draft: DsFilterDocument;
	onSearchChange: (search: string) => void;
}

const TreePanel = ({
	tab,
	entry,
	open,
	search,
	draft,
	locale,
	onSearchChange,
	onEntryChange,
}: TreePanelProps) => {
	const loadOptions = tab.schema.type === 'tree' ? tab.schema.loadOptions : undefined;
	const loader = useOptionLoader<DsFilterTreeNode>({
		// The dialog stays mounted while closed, so it must not load then.
		load: open ? treeOptionsLoader(loadOptions) : undefined,
		search: '',
		draft: draftWithoutField(draft, tab.field, tab.subfield),
		scope: tab.id,
	});

	if (tab.schema.type !== 'tree') {
		return null;
	}

	const nodes = loadOptions ? loader.items : tab.schema.nodes;

	return (
		<>
			<div className={styles.panelHeader}>
				<OperatorSelect
					label={tab.label}
					operators={tab.schema.operators}
					value={entry.operator}
					locale={locale}
					onValueChange={(operator) => onEntryChange({ ...entry, operator })}
				/>
				<LabeledInput label={locale.search(tab.label)}>
					{(id) => (
						<DsTextInput
							id={id}
							className={styles.control}
							value={search}
							placeholder={locale.searchPlaceholder(tab.label)}
							slots={{ startAdornment: <DsIcon icon="search" size="tiny" aria-hidden /> }}
							onValueChange={onSearchChange}
						/>
					)}
				</LabeledInput>
			</div>

			<TreeOptions
				// The dialog stays mounted while closed; each open shows the checked nodes of its draft.
				key={String(open)}
				label={tab.label}
				nodes={nodes}
				value={entry.selected}
				search={search}
				status={loadOptions ? loader.status : undefined}
				locale={locale}
				className={styles.treeOptions}
				renderOption={tab.schema.renderOption}
				onRetry={loader.retry}
				onValueChange={(selected) =>
					onEntryChange({
						...entry,
						selected,
						selectedOptions: filterTreeSnapshot(nodes, selected, entry.selectedOptions),
					})
				}
			/>
		</>
	);
};

const TextPanel = ({ tab, entry, locale, onEntryChange }: PanelProps<DsFiltersBarFiltersDialogTextEntry>) => {
	if (tab.schema.type !== 'text') {
		return null;
	}

	return (
		<div className={styles.panelHeader}>
			<OperatorSelect
				label={tab.label}
				operators={tab.schema.operators}
				value={entry.operator}
				locale={locale}
				onValueChange={(operator) => onEntryChange({ ...entry, operator })}
			/>
			<LabeledInput label={locale.value(tab.label)}>
				{(id) => (
					<DsTextInput
						id={id}
						className={styles.control}
						value={entry.text}
						onValueChange={(text) => onEntryChange({ ...entry, text })}
					/>
				)}
			</LabeledInput>
		</div>
	);
};

const NumberPanel = ({
	tab,
	entry,
	locale,
	onEntryChange,
}: PanelProps<DsFiltersBarFiltersDialogNumberEntry>) => {
	if (tab.schema.type !== 'number') {
		return null;
	}

	const setRange = (range: DsFilterRange<number>) => onEntryChange({ ...entry, range });

	return (
		<div className={styles.panelHeader}>
			<OperatorSelect
				label={tab.label}
				operators={tab.schema.operators}
				value={entry.operator}
				withBetween
				locale={locale}
				onValueChange={(operator) => onEntryChange({ ...entry, operator })}
			/>
			{entry.operator === BETWEEN ? (
				<div className={styles.range}>
					<LabeledInput label={locale.rangeFrom(tab.label)}>
						{(id) => (
							<DsNumberInput
								id={id}
								className={styles.control}
								value={entry.range.from ?? undefined}
								onValueChange={(from) => setRange({ ...entry.range, from: toNumberOrNull(from) })}
							/>
						)}
					</LabeledInput>
					<LabeledInput label={locale.rangeTo(tab.label)}>
						{(id) => (
							<DsNumberInput
								id={id}
								className={styles.control}
								value={entry.range.to ?? undefined}
								onValueChange={(to) => setRange({ ...entry.range, to: toNumberOrNull(to) })}
							/>
						)}
					</LabeledInput>
				</div>
			) : (
				<LabeledInput label={locale.value(tab.label)}>
					{(id) => (
						<DsNumberInput
							id={id}
							className={styles.control}
							value={entry.value ?? undefined}
							onValueChange={(value) => onEntryChange({ ...entry, value: toNumberOrNull(value) })}
						/>
					)}
				</LabeledInput>
			)}
		</div>
	);
};

const OPEN_RANGE: DsFilterRange<string> = Object.freeze({ from: null, to: null });

const DatePanel = ({ tab, entry, locale, onEntryChange }: PanelProps<DsFiltersBarFiltersDialogDateEntry>) => {
	if (tab.schema.type !== 'date') {
		return null;
	}

	const { presets } = tab.schema;
	// `between` saves only a range, so a preset picked under it moves to `=` or the first operator.
	const presetOperator =
		entry.operator === BETWEEN
			? ((tab.schema.operators.find((operator) => operator.value === '=') ?? tab.schema.operators[0])
					?.value ?? '=')
			: entry.operator;
	// A preset and a date never save together: choosing one clears the other.
	const setRange = (range: DsFilterRange<string>) => onEntryChange({ ...entry, preset: null, range });

	return (
		<>
			<div className={styles.panelHeader}>
				<OperatorSelect
					label={tab.label}
					operators={tab.schema.operators}
					value={entry.operator}
					withBetween
					locale={locale}
					onValueChange={(operator) => onEntryChange({ ...entry, operator })}
				/>
				{entry.operator === BETWEEN ? (
					<div className={styles.range}>
						<LabeledInput label={locale.rangeFrom(tab.label)}>
							{(id) => (
								<DsDateInput
									id={id}
									className={styles.control}
									value={entry.range.from ?? undefined}
									onValueChange={(from) => setRange({ ...entry.range, from: from ?? null })}
								/>
							)}
						</LabeledInput>
						<LabeledInput label={locale.rangeTo(tab.label)}>
							{(id) => (
								<DsDateInput
									id={id}
									className={styles.control}
									value={entry.range.to ?? undefined}
									onValueChange={(to) => setRange({ ...entry.range, to: to ?? null })}
								/>
							)}
						</LabeledInput>
					</div>
				) : (
					<LabeledInput label={locale.value(tab.label)}>
						{(id) => (
							<DsDateInput
								id={id}
								className={styles.control}
								value={entry.date ?? undefined}
								onValueChange={(date) => onEntryChange({ ...entry, preset: null, date: date ?? null })}
							/>
						)}
					</LabeledInput>
				)}
			</div>

			{presets.length > 0 && (
				<div className={styles.options} role="group" aria-label={locale.presets(tab.label)}>
					<DsRadioGroup.Root
						value={entry.preset}
						onValueChange={(preset) =>
							onEntryChange({ ...entry, operator: presetOperator, preset, date: null, range: OPEN_RANGE })
						}
					>
						{presets.map((preset) => (
							<DsRadioGroup.Item key={preset.value} value={preset.value} label={preset.label} />
						))}
					</DsRadioGroup.Root>
				</div>
			)}
		</>
	);
};

interface GroupPanelProps {
	tab: DsFiltersBarFiltersDialogGroupTab;
	entry: DsFiltersBarFiltersDialogGroupEntry;
	open: boolean;
	draft: DsFilterDocument;
	locale: Locale;
	onEntryChange: (entry: DsFiltersBarFiltersDialogEntry) => void;
}

/**
 * Every part of a group, stacked in schema order or placed by the group's `renderParts`. A change to
 * a part clears the parts that depend on it.
 */
const GroupPanel = ({ tab, entry, open, draft, locale, onEntryChange }: GroupPanelProps) => {
	const group = groupOf(tab);
	const partLocale: GroupPartLocale = locale;
	// The dialog edits a group's first condition, which the draft keeps in place.
	const conditionId =
		draft.conditions.find((condition) => condition.kind === 'field' && condition.field === group.id)?.id ??
		group.id;

	const parts = group.parts.map((part) => (
		<div key={part.id} className={styles.groupPart}>
			<DsTypography variant="body-sm-semi-bold">
				{part.label}
				{!part.required && (
					<>
						{' '}
						<DsTypography asChild variant="body-sm-reg" className={styles.optional}>
							<span>{locale.optional}</span>
						</DsTypography>
					</>
				)}
			</DsTypography>
			<GroupPart
				group={group}
				part={part}
				value={entry.value}
				selectedOptions={entry.selectedOptions}
				enabled={open}
				draft={draft}
				conditionId={conditionId}
				locale={partLocale}
				onValueChange={(partValue, loaded) => {
					const value = setGroupPart(group, entry.value, part.id, partValue);

					onEntryChange({
						...entry,
						value,
						selectedOptions: groupSnapshot(group, value, entry.selectedOptions, { [part.id]: loaded }),
					});
				}}
				onOperatorChange={(operator) => {
					const value = setGroupPartOperator(group, entry.value, part.id, operator);

					onEntryChange({
						...entry,
						value,
						selectedOptions: groupSnapshot(group, value, entry.selectedOptions),
					});
				}}
			/>
		</div>
	));

	return (
		<div className={styles.groupParts}>
			{group.renderParts
				? group.renderParts(Object.fromEntries(group.parts.map((part, index) => [part.id, parts[index]])))
				: parts}
		</div>
	);
};

interface TabPanelProps {
	tab: DsFiltersBarFiltersDialogTab;
	entry: DsFiltersBarFiltersDialogEntry;
	open: boolean;
	search: string;
	draft: DsFilterDocument;
	locale: Locale;
	isOptionDisabled: (option: DsFilterOption) => boolean;
	onSearchChange: (search: string) => void;
	onEntryChange: (entry: DsFiltersBarFiltersDialogEntry) => void;
}

const TabPanel = ({
	tab,
	entry,
	open,
	search,
	draft,
	isOptionDisabled,
	onSearchChange,
	...rest
}: TabPanelProps) => {
	if (isGroupTab(tab)) {
		return (
			entry.type === 'group' && (
				<GroupPanel
					tab={tab}
					entry={entry}
					open={open}
					draft={draft}
					locale={rest.locale}
					onEntryChange={rest.onEntryChange}
				/>
			)
		);
	}

	// The bar passes resolved fields; a tab built elsewhere gets the default operators and presets.
	const props = { ...rest, tab: { ...tab, schema: resolveScalarField(tab.schema) } };

	switch (entry.type) {
		case 'enum':
			return (
				<EnumPanel
					entry={entry}
					open={open}
					search={search}
					draft={draft}
					isOptionDisabled={isOptionDisabled}
					onSearchChange={onSearchChange}
					{...props}
				/>
			);
		case 'tree':
			return (
				<TreePanel
					entry={entry}
					open={open}
					search={search}
					draft={draft}
					onSearchChange={onSearchChange}
					{...props}
				/>
			);
		case 'text':
			return <TextPanel entry={entry} {...props} />;
		case 'number':
			return <NumberPanel entry={entry} {...props} />;
		case 'date':
			return <DatePanel entry={entry} {...props} />;
		default:
			return null;
	}
};

/**
 * Local state is limited to the selected tab and the option search, both reset whenever the
 * dialog opens.
 */
export const FiltersDialog = ({
	open,
	tabs,
	value,
	draft = emptyFilterDocument,
	initialTab,
	isOptionDisabled,
	getTabDisabledReason,
	locale: localeProp,
	className,
	style,
	onOpenChange,
	onChange,
	onSave,
}: DsFiltersBarFiltersDialogProps) => {
	const locale: Locale = { ...defaultDsFiltersBarFiltersDialogLocale, ...localeProp };
	const openingTabId = initialTab ?? tabs[0]?.id ?? '';

	const [selectedTabId, setSelectedTabId] = useState(openingTabId);
	const [search, setSearch] = useState('');
	const [wasOpen, setWasOpen] = useState(open);

	if (open !== wasOpen) {
		setWasOpen(open);

		if (open) {
			setSelectedTabId(openingTabId);
			setSearch('');
		}
	}

	const activeTab = tabs.find((tab) => tab.id === selectedTabId) ?? tabs[0];

	const handleTabChange = (tabId: string | null) => {
		if (!tabId || tabId === activeTab?.id) {
			return;
		}

		setSelectedTabId(tabId);
		setSearch('');
	};

	const handleEntryChange = (changed: DsFiltersBarFiltersDialogEntry) => {
		onChange(changed, replaceEntry(value, changed));
	};

	const blocked = tabs.flatMap((tab) => {
		const entry = value.find((item) => isEntryOf(item, tab));
		const missing = entry ? filtersDialogEntryMissingParts(tab, entry) : [];

		return missing.length ? [{ tab, missing }] : [];
	});
	const isBlocked = blocked.length > 0;
	const blockedReasonId = useId();

	const handleSave = () => {
		if (isBlocked) {
			return;
		}

		onSave(value);
		onOpenChange(false);
	};

	return (
		<DsModal
			open={open}
			dividers
			closeOnInteractOutside
			className={classNames(styles.dialog, className)}
			style={style}
			onOpenChange={onOpenChange}
		>
			<DsModal.Header className={styles.header}>
				<DsModal.Title>{locale.title}</DsModal.Title>
				<DsButtonV3
					variant="tertiary"
					size="small"
					icon="close"
					aria-label={locale.close}
					onClick={() => onOpenChange(false)}
				/>
			</DsModal.Header>

			<DsModal.Body className={styles.body}>
				<DsVerticalTabs className={styles.tabs} value={activeTab?.id} onValueChange={handleTabChange}>
					<DsVerticalTabs.List className={styles.tabList}>
						{tabs.map((tab) => {
							const disabledReason = getTabDisabledReason?.(tab) || undefined;

							return (
								<DsTooltip key={tab.id} content={disabledReason} placement="right">
									<DsVerticalTabs.Tab value={tab.id} disabled={!!disabledReason} className={styles.tab}>
										<TabLabel
											tab={tab}
											entry={value.find((entry) => isEntryOf(entry, tab))}
											locale={locale}
										/>
									</DsVerticalTabs.Tab>
								</DsTooltip>
							);
						})}
					</DsVerticalTabs.List>

					{activeTab && (
						<DsVerticalTabs.Content value={activeTab.id} className={styles.panel}>
							<TabPanel
								// Number inputs keep their own text, so each tab gets fresh ones.
								key={activeTab.id}
								tab={activeTab}
								entry={getEntry(value, activeTab)}
								open={open}
								search={search}
								draft={draft}
								locale={locale}
								isOptionDisabled={(option) => isOptionDisabled?.(activeTab, option) ?? false}
								onSearchChange={setSearch}
								onEntryChange={handleEntryChange}
							/>
						</DsVerticalTabs.Content>
					)}
				</DsVerticalTabs>
			</DsModal.Body>

			<DsModal.Footer className={styles.footer}>
				{isBlocked && (
					<DsTypography variant="body-sm-reg" className={styles.blockedReason} asChild>
						<p id={blockedReasonId}>
							{blocked
								.map(({ tab, missing }) =>
									locale.fillRequiredParts(
										tab.label,
										missing.map((part) => part.label),
									),
								)
								.join(' ')}
						</p>
					</DsTypography>
				)}
				<DsModal.Actions>
					<DsButtonV3
						variant="primary"
						size="medium"
						disabled={isBlocked}
						aria-describedby={isBlocked ? blockedReasonId : undefined}
						onClick={handleSave}
					>
						{locale.save}
					</DsButtonV3>
				</DsModal.Actions>
			</DsModal.Footer>
		</DsModal>
	);
};
