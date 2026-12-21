import type { MouseEvent } from 'react';
import classNames from 'classnames';
import { DsButtonV3 } from '../../../ds-button-v3';
import { DsDropdownMenu } from '../../../ds-dropdown-menu';
import { DsIcon } from '../../../ds-icon';
import { DsTag } from '../../../ds-tag';
import { DsTooltip } from '../../../ds-tooltip';
import { DsTypography } from '../../../ds-typography';
import { useDsFiltersBarContext } from '../../ds-filters-bar.context';
import styles from './ds-filters-bar-condition-chips.module.scss';
import type {
	DsFilterFieldCondition,
	DsFilterResolvedOperator,
	DsFilterOperatorValue,
} from '../../ds-filters-bar.types';
import {
	conditionOperators,
	conditionText,
	describeCondition,
	isRange,
	type DsFilterConditionDescription,
} from '../../ds-filters-bar.utils';
import type { ConditionChipsProps } from './ds-filters-bar-condition-chips.types';

const FIELD_PATH_SEPARATOR = ' › ';

type Locale = ConditionChipsProps['locale'];

interface OperatorMenuProps {
	value: DsFilterOperatorValue;
	symbol: string;
	operators: ReadonlyArray<DsFilterResolvedOperator>;
	label: string;
	locale: Locale;
	onValueChange: (operator: DsFilterResolvedOperator) => void;
}

const OperatorMenu = ({ value, symbol, operators, label, locale, onValueChange }: OperatorMenuProps) => {
	const handleSelect = (selected: string) => {
		const operator = operators.find((item) => item.value === selected);

		if (operator && operator.value !== value) {
			onValueChange(operator);
		}
	};

	return (
		<DsDropdownMenu.Root onSelect={handleSelect}>
			<DsDropdownMenu.Trigger className={styles.operatorTrigger} aria-label={label}>
				<DsTypography variant="body-xs-md">{symbol}</DsTypography>
				<DsIcon icon="keyboard_arrow_down" size="tiny" aria-hidden />
			</DsDropdownMenu.Trigger>
			<DsDropdownMenu.Content>
				{operators.map((operator) => (
					<DsDropdownMenu.Item
						key={operator.value}
						value={operator.value}
						selected={operator.value === value}
					>
						{locale.operatorOption(operator)}
						{operator.value === value && (
							<DsDropdownMenu.ItemIndicator>
								<DsIcon icon="check" aria-hidden />
							</DsDropdownMenu.ItemIndicator>
						)}
					</DsDropdownMenu.Item>
				))}
			</DsDropdownMenu.Content>
		</DsDropdownMenu.Root>
	);
};

type GroupPart = NonNullable<DsFilterConditionDescription['groupParts']>[number];

const GROUP_PART_OPERATOR = '=';
const GROUP_PART_SEPARATOR = ', ';

const groupPartText = (part: GroupPart) => `${part.label} ${GROUP_PART_OPERATOR} ${part.value}`;

interface GroupPartSegmentProps {
	part: GroupPart;
	onEdit?: (partId: string) => void;
}

const GroupPartSegment = ({ part, onEdit }: GroupPartSegmentProps) => {
	const content = (
		<>
			<span className={styles.groupPartLabel}>{part.label}</span> {GROUP_PART_OPERATOR} {part.value}
		</>
	);

	if (!onEdit) {
		return <span className={styles.groupSegment}>{content}</span>;
	}

	const handleClick = (event: MouseEvent<HTMLSpanElement>) => {
		event.stopPropagation();
		onEdit(part.id);
	};

	// A mouse shortcut only: a control nested in the chip's button would be unreachable for assistive
	// tech, and keyboard users open the chip and pick the part's box in the dialog.
	return (
		<span
			role="presentation"
			className={classNames(styles.groupSegment, styles.groupSegmentClickable)}
			onClick={handleClick}
		>
			{content}
		</span>
	);
};

interface FieldChipProps {
	condition: DsFilterFieldCondition;
	locale: Locale;
	onEdit?: (partId?: string) => void;
}

const FieldChip = ({ condition, locale, onEdit }: FieldChipProps) => {
	const { fields, removeCondition, updateCondition } = useDsFiltersBarContext();

	const description = describeCondition(condition, fields);
	const { groupParts } = description;

	if (groupParts) {
		const groupLabel = description.fieldPath.join(FIELD_PATH_SEPARATOR);
		const groupText = conditionText({
			fieldPath: description.fieldPath,
			value: groupParts.map(groupPartText).join(GROUP_PART_SEPARATOR),
		});

		return (
			<DsTag
				selected
				variant="key-value"
				aria-label={groupText}
				label={groupLabel}
				value={
					<DsTooltip
						content={groupParts.map((part) => (
							<span key={part.id} className={styles.groupTooltipLine}>
								{groupPartText(part)}
							</span>
						))}
					>
						<span className={styles.groupValue}>
							{groupParts.map((part) => (
								<GroupPartSegment key={part.id} part={part} onEdit={onEdit} />
							))}
						</span>
					</DsTooltip>
				}
				locale={{ deleteAriaLabel: locale.removeCondition(groupText) }}
				onClick={onEdit && (() => onEdit())}
				onDelete={() => removeCondition(condition.id)}
			/>
		);
	}

	const operators = conditionOperators(condition, fields);
	const symbol = description.operatorSymbol ?? condition.operator;

	const renderOperator = () => {
		if (operators) {
			return (
				<OperatorMenu
					value={condition.operator}
					symbol={symbol}
					operators={operators}
					label={locale.operator(description.fieldPath.join(' '))}
					locale={locale}
					onValueChange={(operator) => updateCondition({ ...condition, operator: operator.value })}
				/>
			);
		}

		// A range means "within", so it shows no operator at all.
		if (isRange(condition.value)) {
			return undefined;
		}

		return (
			<DsTypography variant="body-sm-reg" className={styles.operatorText}>
				{symbol}
			</DsTypography>
		);
	};

	return (
		<DsTag
			selected
			variant="operator-filter"
			label={description.fieldPath.join(FIELD_PATH_SEPARATOR)}
			value={
				description.valueNames ? (
					<DsTooltip content={description.value}>
						<span className={styles.treeValue}>{description.value}</span>
					</DsTooltip>
				) : (
					description.value
				)
			}
			locale={{ deleteAriaLabel: locale.removeCondition(conditionText(description)) }}
			slots={{ operator: renderOperator() }}
			onClick={onEdit && (() => onEdit())}
			onDelete={() => removeCondition(condition.id)}
		/>
	);
};

/**
 * The add button and one chip per field condition, shared by the filters and builder views; the
 * search shows in the search field only. A chip switches its operator in place; which dialog the
 * add button and a chip click open is the view's choice.
 */
export const ConditionChips = ({
	locale,
	addIcon = 'add',
	children,
	ref,
	className,
	style,
	onAdd,
	canEdit,
	onEdit,
}: ConditionChipsProps) => {
	const { conditions, canAdd } = useDsFiltersBarContext();

	return (
		<div ref={ref} className={classNames(styles.conditions, className)} style={style}>
			{canAdd && (
				<DsButtonV3
					variant="secondary"
					color="default"
					size="small"
					icon={addIcon}
					aria-label={locale.addFilter}
					onClick={onAdd}
				/>
			)}
			{children}
			{conditions.map(
				(condition) =>
					condition.kind === 'field' && (
						<FieldChip
							key={condition.id}
							condition={condition}
							locale={locale}
							onEdit={canEdit(condition) ? (partId) => onEdit(condition, partId) : undefined}
						/>
					),
			)}
		</div>
	);
};
