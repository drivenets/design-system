import { useId, useState } from 'react';
import { type UseSelectReturn, Select, createListCollection, useSelect } from '@ark-ui/react/select';
import { Portal } from '@ark-ui/react/portal';
import classNames from 'classnames';
import styles from './ds-select.module.scss';
import type { DsSelectOption, DsSelectProps, SelectOptionValue } from './ds-select.types';
import { DsIcon } from '../ds-icon';
import { type DsCheckboxProps, DsCheckbox } from '../ds-checkbox';
import { SelectItemsChips } from './select-items-chips';
import { DsTypography } from '../ds-typography';
import { DsTextInput } from '../ds-text-input';
import { SELECT_ALL_VALUE, getUserSelectedItems } from './utils';

const SEARCH_THRESHOLD = 13;

const SELECT_ALL_OPTION: DsSelectOption = {
	label: 'All',
	value: SELECT_ALL_VALUE,
};

const matchesSearch = (option: DsSelectOption, term: string) =>
	option.label.toLowerCase().includes(term.toLowerCase());

const DsSelect = ({
	id,
	options: userOptions,
	value,
	style,
	size,
	clearable,
	onClear,
	onBlur,
	className,
	placeholder = 'Click to select a value',
	disabled,
	required,
	renderOption,
	...multiselectProps
}: DsSelectProps) => {
	const [searchTerm, setSearchTerm] = useState('');
	const [showAllItems, setShowAllItems] = useState(false);
	const listId = useId();

	const hasSearch = userOptions.length > SEARCH_THRESHOLD;
	const internalOptions = multiselectProps.multiple ? [SELECT_ALL_OPTION, ...userOptions] : userOptions;

	const enabledValues = userOptions.filter((option) => !option.disabled).map((option) => option.value);

	// Keep every option in the collection so selected values still resolve while searching,
	// but disable the hidden ones so keyboard navigation skips them.
	const collection = createListCollection({
		items: internalOptions,
		itemToValue: (item) => item.value,
		isItemDisabled: (item) =>
			!!item.disabled ||
			(item.value === SELECT_ALL_VALUE && !enabledValues.length) ||
			!matchesSearch(item, searchTerm),
	});

	const filteredOptions = internalOptions.filter((option) => matchesSearch(option, searchTerm));

	const normalizedValue = Array.isArray(value) ? value : [value].filter((value) => !!value);

	const lockedValues = normalizedValue.filter((val) =>
		userOptions.some((opt) => opt.value === val && opt.disabled),
	);

	const keepsLockedValues = !!multiselectProps.multiple && lockedValues.length > 0;

	const isClearBlocked =
		!!multiselectProps.multiple &&
		normalizedValue.length > 0 &&
		lockedValues.length === normalizedValue.length;

	const select = useSelect({
		collection,
		disabled,
		multiple: multiselectProps.multiple,
		value: normalizedValue,

		// A listbox may only own options, so the search input and chips sit in a dialog around `Select.List`.
		composite: false,

		// Override Ark's auto-generated trigger id if an id provided by the user.
		// See: https://github.com/chakra-ui/zag/blob/f6e079095/packages/machines/select/src/select.dom.ts#L5
		ids: { trigger: id },

		onOpenChange: () => {
			setSearchTerm('');
			setShowAllItems(false);
		},

		onValueChange: (details) => {
			// Single select mode.
			if (!multiselectProps.multiple) {
				multiselectProps.onValueChange?.(details.value[0] ?? '');
				return;
			}

			// "Select All" clicked in multi select mode.
			const isSelectAllClicked = details.value.includes(SELECT_ALL_VALUE);

			if (isSelectAllClicked) {
				const currentValues = normalizedValue.filter((val) => val !== SELECT_ALL_VALUE);
				const areAllEnabledSelected = enabledValues.every((val) => currentValues.includes(val));

				const keptValues = currentValues.filter((val) => !enabledValues.includes(val));

				const newValues = areAllEnabledSelected ? keptValues : [...keptValues, ...enabledValues];

				multiselectProps.onValueChange?.(newValues);

				return;
			}

			// "Regular" multi select mode.
			const newValueWithoutSelectAll = details.value.filter((val) => val !== SELECT_ALL_VALUE);
			const droppedLockedValues = lockedValues.filter((val) => !newValueWithoutSelectAll.includes(val));
			const newValues = [...newValueWithoutSelectAll, ...droppedLockedValues];

			const isUnchanged =
				newValues.length === normalizedValue.length &&
				newValues.every((val) => normalizedValue.includes(val));

			if (isUnchanged) {
				return;
			}

			multiselectProps.onValueChange?.(newValues);
		},
	});

	const renderTriggerValue = () => {
		const defaultTrigger = (
			<DsTypography className={styles.valueText} variant="body-sm-reg" asChild>
				<Select.ValueText placeholder={placeholder} />
			</DsTypography>
		);

		if (!multiselectProps.renderValue || !select.hasSelectedItems) {
			return defaultTrigger;
		}

		const userItems = getUserSelectedItems(select.selectedItems);

		if (multiselectProps.multiple) {
			return (
				<DsTypography className={styles.valueText} variant="body-sm-reg">
					{multiselectProps.renderValue(userItems)}
				</DsTypography>
			);
		}

		const firstItem = userItems[0];

		if (!firstItem) {
			return defaultTrigger;
		}

		return (
			<DsTypography className={styles.valueText} variant="body-sm-reg">
				{multiselectProps.renderValue(firstItem)}
			</DsTypography>
		);
	};

	return (
		<Select.RootProvider
			value={select}
			// When rendering the Select inside a Modal, it has an `aria-hidden="true"` attribute
			// which causes screen readers to ignore it. Unmount on close too, so the content is
			// not already in the DOM (and hidden again) when the Modal is closed and reopened.
			//
			// See: https://github.com/chakra-ui/ark/issues/3728
			lazyMount
			unmountOnExit
		>
			<Select.Control
				className={classNames(
					styles.control,
					size === 'small' && styles.small,
					size === 'large' && styles.large,
					className,
				)}
				style={style}
				onBlur={onBlur}
				onKeyDown={(e) => {
					if (!clearable) {
						return;
					}

					if (select.open) {
						return;
					}

					if (e.key === 'Backspace' || e.key === 'Delete') {
						if (isClearBlocked) {
							return;
						}

						if (multiselectProps.multiple) {
							multiselectProps.onValueChange?.(lockedValues);
						} else {
							multiselectProps.onValueChange?.('');
						}

						if (!keepsLockedValues) {
							onClear?.();
						}
					}
				}}
			>
				<Select.Trigger
					id={id}
					className={styles.trigger}
					// Ark expects a `Select.Label` component to exist and automatically label the trigger
					// with it. We're using the `DsFormControl` label handling instead, so we disable the
					// automatic labelling here.
					aria-labelledby={null as never}
					// Not passed to `useSelect`: Zag would also make the hidden native select required,
					// and a `display: none` invalid control blocks form submit with no visible message.
					aria-required={!!required}
				>
					{renderTriggerValue()}

					<Select.Indicator className={styles.triggerIcon}>
						<DsIcon icon="keyboard_arrow_down" size={size === 'small' ? 'small' : 'medium'} />
					</Select.Indicator>
				</Select.Trigger>

				{clearable && !isClearBlocked && (
					<Select.ClearTrigger className={styles.clearIcon} onClick={keepsLockedValues ? undefined : onClear}>
						<DsIcon icon="close" size={size === 'small' ? 'small' : 'medium'} />
					</Select.ClearTrigger>
				)}
			</Select.Control>
			<Portal>
				<Select.Positioner className={styles.viewport}>
					<Select.Content className={styles.content}>
						{hasSearch && (
							<div className={styles.searchInput}>
								<DsTextInput
									placeholder="Search"
									value={searchTerm}
									slotProps={{
										input: {
											'aria-autocomplete': 'list',
											'aria-controls': listId,
											'aria-activedescendant': select.highlightedItem
												? select.getItemProps({ item: select.highlightedItem }).id
												: undefined,
										},
									}}
									onChange={(e) => {
										setSearchTerm(e.target.value);

										// The highlighted option may now be hidden. Reset it so the next ArrowDown
										// starts from the first visible match.
										select.clearHighlightValue();
									}}
									onKeyDown={(e) => {
										// Prevent the select from opening/closing when pressing space in the search input.
										if (e.key === ' ') {
											e.stopPropagation();
										}
									}}
									slots={{
										startAdornment: <DsIcon icon="search" size="tiny" />,
									}}
								/>
							</div>
						)}

						{multiselectProps.multiple && (
							<SelectItemsChips
								onValueChange={multiselectProps.onValueChange}
								showAll={showAllItems}
								onShowAll={() => setShowAllItems(true)}
								// TODO: Find a way to calculate this based on the size of the select.
								count={6}
							/>
						)}

						{/* Focus the list, not the first chip, so screen readers announce `aria-activedescendant`. */}
						<Select.List id={listId} data-autofocus={hasSearch ? undefined : ''}>
							{filteredOptions.map((item) => {
								const checked = getItemCheckedState({ item, select, enabledValues });

								return (
									<DsTypography
										variant="body-sm-reg"
										asChild
										key={collection.getItemValue(item)}
										className={styles.item}
									>
										<Select.Item item={item}>
											{multiselectProps.multiple && (
												<DsCheckbox checked={checked} disabled={collection.getItemDisabled(item)} />
											)}
											{item.icon && (
												<DsIcon className={styles.itemIcon} icon={item.icon} aria-hidden="true" />
											)}
											<Select.ItemText>
												{renderOption && item.value !== SELECT_ALL_VALUE ? renderOption(item) : item.label}
											</Select.ItemText>
										</Select.Item>
									</DsTypography>
								);
							})}
						</Select.List>
					</Select.Content>
				</Select.Positioner>
			</Portal>

			{/*
				This element isn't properly hidden by Zag, so we hide it manually.
			 	For more information, see: https://github.com/chakra-ui/zag/issues/2865
			*/}
			<Select.HiddenSelect style={{ display: 'none' }} />
		</Select.RootProvider>
	);
};

function getItemCheckedState({
	item,
	select,
	enabledValues,
}: {
	item: DsSelectOption;
	select: UseSelectReturn<DsSelectOption>;
	enabledValues: SelectOptionValue[];
}): DsCheckboxProps['checked'] {
	const isRegularItem = item.value !== SELECT_ALL_VALUE;

	if (isRegularItem) {
		return select.getItemState({ item }).selected;
	}

	const selectedValues = select.value;
	const allSelected = enabledValues.length > 0 && enabledValues.every((val) => selectedValues.includes(val));

	if (allSelected) {
		return true;
	}

	const someSelected = enabledValues.some((val) => selectedValues.includes(val));

	return someSelected ? 'indeterminate' : false;
}

DsSelect.displayName = 'DsSelect';

export default DsSelect;
