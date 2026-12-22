import { useId, useState } from 'react';
import { RadioGroup } from '@ark-ui/react/radio-group';
import classNames from 'classnames';
import { DsCheckbox } from '../../../ds-checkbox';
import { DsIcon } from '../../../ds-icon';
import { DsRadioGroup } from '../../../ds-radio-group';
import { DsSelect } from '../../../ds-select';
import { DsTextInput } from '../../../ds-text-input';
import { DsTypography } from '../../../ds-typography';
import type {
	DsFilterGroupPartValue,
	DsFilterOption,
	DsFilterResolvedGroupPart,
	DsFilterTreeNode,
} from '../../ds-filters-bar.types';
import {
	groupLoaderDraft,
	groupParentOf,
	groupPartOperator,
	groupPartScope,
	isGroupPartBlocked,
} from '../../group-field';
import {
	type OptionLoaderFn,
	treeOptionsLoader,
	useOptionLoader,
	withHeldOptions,
} from '../../use-option-loader';
import { LoadState } from '../ds-filters-bar-load-state';
import { TreeOptions } from '../ds-filters-bar-tree-options';
import type { GroupPartProps } from './ds-filters-bar-group-part.types';
import styles from './ds-filters-bar-group-part.module.scss';

const MAX_RADIO_OPTIONS = 4;
const NO_VALUES: ReadonlyArray<string> = Object.freeze([]);

const partLoader = (part: DsFilterResolvedGroupPart): OptionLoaderFn<DsFilterTreeNode> | undefined => {
	switch (part.type) {
		case 'single-select':
		case 'enum':
			return part.loadOptions;
		case 'tree':
			return treeOptionsLoader(part.loadOptions);
		default:
			return undefined;
	}
};

const matches = (option: DsFilterOption, search: string) =>
	option.label.toLowerCase().includes(search.trim().toLowerCase());

/**
 * The control of one group part, by its type: radios (a required part with a short fixed list) or
 * a select for single-select, a checkbox list
 * for enum, a text input, or a checkbox tree. A part that offers several operators gets an operator
 * select next to its value. A part whose parent is empty is disabled and says so. Loaded lists show
 * their loading, empty and error states, and load again when a parent changes.
 */
export const GroupPart = ({
	group,
	part,
	value,
	selectedOptions = [],
	enabled,
	draft,
	conditionId,
	search: searchProp,
	locale,
	className,
	onValueChange,
	onOperatorChange,
}: GroupPartProps) => {
	const id = useId();
	const [ownSearch, setOwnSearch] = useState('');
	const [wasEnabled, setWasEnabled] = useState(enabled);

	if (enabled !== wasEnabled) {
		setWasEnabled(enabled);

		if (enabled) {
			setOwnSearch('');
		}
	}

	const search = searchProp ?? ownSearch;
	const blocked = isGroupPartBlocked(group, value, part);
	const parent = groupParentOf(group, part);
	const loadOptions = partLoader(part);
	const loader = useOptionLoader({
		load: enabled && !blocked ? loadOptions : undefined,
		search: part.type === 'tree' ? '' : search,
		draft: groupLoaderDraft(draft, group, conditionId, value, part.id),
		scope: groupPartScope(group, part, value),
	});
	const partValue = value[part.id]?.value;
	const values = typeof partValue === 'string' ? [partValue] : (partValue ?? NO_VALUES);
	const operator = groupPartOperator(value, part);
	const change = (next: DsFilterGroupPartValue | undefined) => onValueChange(next, loader.items);

	const helper = blocked && parent && (
		<DsTypography variant="body-xs-reg" className={styles.helper}>
			{locale.selectParentFirst(parent.label)}
		</DsTypography>
	);

	const operatorSelect = part.operators.length > 1 && (
		<>
			<label htmlFor={`${id}-operator`} className={styles.visuallyHidden}>
				{locale.partOperator(part.label)}
			</label>
			<DsSelect
				id={`${id}-operator`}
				size="small"
				className={styles.control}
				options={part.operators.map((item) => ({
					value: item.value,
					label: item.symbol === item.label ? item.label : `${item.symbol} (${item.label})`,
				}))}
				value={operator}
				disabled={blocked}
				onValueChange={(next) => {
					const picked = part.operators.find((item) => item.value === next);

					if (picked && picked.value !== operator) {
						onOperatorChange(picked.value);
					}
				}}
			/>
		</>
	);

	const searchInput = searchProp === undefined && (part.type === 'enum' || part.type === 'tree') && (
		<>
			<label htmlFor={`${id}-search`} className={styles.visuallyHidden}>
				{locale.search(part.label)}
			</label>
			<DsTextInput
				id={`${id}-search`}
				size="small"
				className={styles.control}
				value={ownSearch}
				disabled={blocked}
				placeholder={locale.searchPlaceholder(part.label)}
				slots={{ startAdornment: <DsIcon icon="search" size="tiny" aria-hidden /> }}
				onValueChange={setOwnSearch}
			/>
		</>
	);

	const renderControl = () => {
		if (part.type === 'text') {
			return (
				<>
					<label htmlFor={id} className={styles.visuallyHidden}>
						{part.label}
					</label>
					<DsTextInput
						id={id}
						size="small"
						className={styles.control}
						value={typeof partValue === 'string' ? partValue : ''}
						disabled={blocked}
						onValueChange={change}
					/>
				</>
			);
		}

		if (part.type === 'tree') {
			return (
				!blocked && (
					<TreeOptions
						// The filters dialog stays mounted while closed; each open shows the checked nodes of its draft.
						key={String(enabled)}
						label={part.label}
						nodes={loadOptions ? loader.items : part.nodes}
						value={values}
						search={search}
						status={loadOptions ? loader.status : undefined}
						locale={locale}
						className={styles.tree}
						onRetry={loader.retry}
						onValueChange={change}
					/>
				)
			);
		}

		const known = [...selectedOptions.filter((option) => option.part === part.id), ...part.options];
		const options = loadOptions
			? withHeldOptions(values, loader.items, known)
			: part.options.filter((option) => matches(option, search));
		const loadState = loadOptions && !blocked && (
			<LoadState status={loader.status} isEmpty={!options.length} locale={locale} onRetry={loader.retry} />
		);

		if (part.type === 'enum') {
			return (
				!blocked && (
					<div
						className={styles.list}
						role="group"
						aria-label={part.label}
						aria-busy={!!loadOptions && loader.status === 'loading'}
					>
						{options.map((option) => (
							<DsCheckbox
								key={option.value}
								size="large"
								className={styles.option}
								label={option.label}
								checked={values.includes(option.value)}
								onCheckedChange={(checked) =>
									change(
										checked === true
											? [...values, option.value]
											: values.filter((item) => item !== option.value),
									)
								}
							/>
						))}
						{loadState}
					</div>
				)
			);
		}

		const selected = typeof partValue === 'string' ? partValue : null;

		// Radios cannot be unchecked, so only a required part with a short fixed list gets them.
		if (part.required && !loadOptions && part.options.length <= MAX_RADIO_OPTIONS) {
			return (
				<DsRadioGroup.Root
					orientation="horizontal"
					value={selected}
					disabled={blocked}
					onValueChange={(next) => change(next ?? undefined)}
				>
					{/* DsRadioGroup has no label part; Ark points the group's `aria-labelledby` at this one. */}
					<RadioGroup.Label className={styles.visuallyHidden}>{part.label}</RadioGroup.Label>
					{options.map((option) => (
						<DsRadioGroup.Item key={option.value} value={option.value} label={option.label} />
					))}
				</DsRadioGroup.Root>
			);
		}

		const selectProps = {
			id,
			size: 'small' as const,
			className: styles.control,
			options: [...options],
			value: selected ?? '',
			disabled: blocked,
			onValueChange: change,
		};

		return (
			<>
				<label htmlFor={id} className={styles.visuallyHidden}>
					{part.label}
				</label>
				{part.required ? (
					<DsSelect {...selectProps} />
				) : (
					<DsSelect {...selectProps} clearable onClear={() => change(undefined)} />
				)}
				{loadState}
			</>
		);
	};

	return (
		<div className={classNames(styles.root, className)}>
			{operatorSelect}
			{searchInput}
			{renderControl()}
			{helper}
		</div>
	);
};
