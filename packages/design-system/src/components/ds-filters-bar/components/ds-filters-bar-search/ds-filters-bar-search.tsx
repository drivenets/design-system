import classNames from 'classnames';
import { useEffect, useRef, useState, type FocusEvent, type KeyboardEvent, type ReactNode } from 'react';
import { mergeRefs } from '../../../../utils/merge-refs';
import { DsButtonV3 } from '../../../ds-button-v3';
import { DsFormControl } from '../../../ds-form-control';
import { DsIcon } from '../../../ds-icon';
import { DsPopover } from '../../../ds-popover';
import { DsTypography } from '../../../ds-typography';
import { useDsFiltersBarContext } from '../../ds-filters-bar.context';
import styles from './ds-filters-bar-search.module.scss';
import type { DsFiltersBarSearchSlotProps } from '../../ds-filters-bar.types';
import { scopesLabel, searchConditionOf } from '../../ds-filters-bar.utils';
import { SearchScopes } from './ds-filters-bar-search-scopes';

const FOCUS_KEY = '/';
const DEFAULT_APPLY_DELAY_MS = 300;
const EDITABLE_SELECTOR = 'input, textarea, select, [contenteditable]:not([contenteditable="false"])';
const POPOVER_GUTTER = 4;

/**
 * `/` belongs to whatever the user is typing in, and to any open dialog.
 */
const isShortcutTarget = (target: EventTarget | null) =>
	!(target instanceof Element && (target.closest(EDITABLE_SELECTOR) || target.closest('[role="dialog"]')));

const contains = (element: HTMLElement | null, target: EventTarget | null) =>
	target instanceof Node && !!element?.contains(target);

/**
 * Free-text input that holds the applied search. Enter or the Apply button writes the trimmed text
 * to the document's one search condition, or a pause in typing does with `applyMode: 'change'`;
 * the Clear button removes it; `/` focuses the input from anywhere outside an editable element or
 * dialog.
 *
 * With scopes, a trigger in the field shows the checked ones and opens a popover to change them,
 * as does focusing the empty input. Focus stays in the input.
 */
export const Search = ({
	value: valueProp,
	disabled = false,
	applyMode = 'submit',
	applyDelay = DEFAULT_APPLY_DELAY_MS,
	ref,
	className,
	style,
	onValueChange,
}: DsFiltersBarSearchSlotProps) => {
	const {
		conditions,
		locale: barLocale,
		searchText,
		setSearchText,
		searchScopeOptions,
		searchScopes,
		applySearch,
		setSearchScopes,
		registerSearch,
	} = useDsFiltersBarContext();
	const locale = barLocale.search;
	const appliedText = searchConditionOf(conditions)?.text ?? '';

	const [scopesOpen, setScopesOpen] = useState(false);
	const fieldRef = useRef<HTMLDivElement>(null);
	const inputRef = useRef<HTMLInputElement>(null);
	const panelRef = useRef<HTMLDivElement>(null);

	const isControlled = valueProp !== undefined && onValueChange !== undefined;
	const value = isControlled ? valueProp : searchText;
	const hasScopes = searchScopeOptions.length > 0;
	const isApplied = value.trim() === appliedText;
	const appliesOnChange = applyMode === 'change';
	const applySearchRef = useRef(applySearch);

	const setValue = (text: string) => {
		setSearchText(text);
		onValueChange?.(text);
	};

	useEffect(() => {
		registerSearch({ focus: () => inputRef.current?.focus() });

		return () => registerSearch(null);
	}, [registerSearch]);

	useEffect(() => {
		if (disabled) {
			return;
		}

		const handleKeyDown = (event: globalThis.KeyboardEvent) => {
			if (
				event.key !== FOCUS_KEY ||
				event.defaultPrevented ||
				event.ctrlKey ||
				event.metaKey ||
				event.altKey ||
				!isShortcutTarget(event.target)
			) {
				return;
			}

			event.preventDefault();
			inputRef.current?.focus();
		};

		document.addEventListener('keydown', handleKeyDown);

		return () => document.removeEventListener('keydown', handleKeyDown);
	}, [disabled]);

	useEffect(() => {
		applySearchRef.current = applySearch;
	});

	useEffect(() => {
		if (!appliesOnChange || disabled || isApplied) {
			return;
		}

		const timer = setTimeout(() => applySearchRef.current(value), applyDelay);

		return () => clearTimeout(timer);
	}, [appliesOnChange, disabled, isApplied, value, applyDelay]);

	const apply = (text: string) => {
		applySearch(text);
		setValue(text.trim());
	};

	const handleValueChange = (text: string) => {
		setValue(text);

		if (text) {
			setScopesOpen(false);
		}
	};

	const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
		if (event.key === 'ArrowDown' && scopesOpen) {
			event.preventDefault();
			panelRef.current?.querySelector<HTMLInputElement>('input:not(:disabled)')?.focus();

			return;
		}

		if (event.key === 'Enter' && !event.nativeEvent.isComposing) {
			apply(value);
		}
	};

	const handleFocus = () => {
		if (hasScopes && !value) {
			setScopesOpen(true);
		}
	};

	const handleBlur = (event: FocusEvent<HTMLInputElement>) => {
		if (
			!contains(fieldRef.current, event.relatedTarget) &&
			!contains(panelRef.current, event.relatedTarget)
		) {
			setScopesOpen(false);
		}
	};

	const handleClear = () => {
		apply('');
		inputRef.current?.focus();

		if (hasScopes) {
			setScopesOpen(true);
		}
	};

	const label = hasScopes ? scopesLabel(searchScopeOptions, searchScopes) : '';

	const startAdornment: ReactNode = hasScopes ? (
		<DsPopover.Trigger>
			<button
				type="button"
				className={styles.scopeTrigger}
				disabled={disabled}
				aria-label={`${locale.scopesCaption}: ${label}`}
			>
				<DsTypography variant="body-sm-semi-bold" truncate tooltip className={styles.scopeLabel}>
					{label}:
				</DsTypography>
				<DsIcon icon="keyboard_arrow_down" size="tiny" aria-hidden />
			</button>
		</DsPopover.Trigger>
	) : (
		<DsIcon icon="search" size="tiny" aria-hidden />
	);

	const showsApply = !isApplied && !appliesOnChange;
	const endAdornment =
		!disabled && (value || showsApply) ? (
			<span className={styles.actions}>
				{value && (
					<DsButtonV3
						variant="tertiary"
						color="default"
						size="tiny"
						icon="close"
						aria-label={locale.clear}
						onClick={handleClear}
					/>
				)}
				{showsApply && (
					<DsButtonV3
						variant="tertiary"
						color="default"
						size="tiny"
						icon="keyboard_return"
						aria-label={locale.apply}
						onClick={() => apply(value)}
					/>
				)}
			</span>
		) : undefined;

	const field = (
		<div
			ref={fieldRef}
			className={classNames(styles.search, hasScopes && styles.withScopes, className)}
			style={style}
		>
			<DsFormControl label={locale.label} hideLabel>
				<DsFormControl.TextInput
					ref={mergeRefs(inputRef, ref)}
					size="small"
					value={value}
					placeholder={locale.placeholder}
					disabled={disabled}
					slots={{ startAdornment, endAdornment }}
					onValueChange={handleValueChange}
					onKeyDown={handleKeyDown}
					onFocus={handleFocus}
					onBlur={handleBlur}
				/>
			</DsFormControl>
		</div>
	);

	if (!hasScopes) {
		return field;
	}

	return (
		<DsPopover.Root
			open={scopesOpen && !disabled}
			side="bottom"
			align="start"
			gutter={POPOVER_GUTTER}
			matchAnchorWidth
			restoreFocus={false}
			onOpenAutoFocus={(event) => {
				event.preventDefault();
				inputRef.current?.focus();
			}}
			onCloseAutoFocus={(event) => {
				event.preventDefault();

				if (contains(panelRef.current, document.activeElement)) {
					inputRef.current?.focus();
				}
			}}
			onOpenChange={setScopesOpen}
		>
			<DsPopover.Anchor>{field}</DsPopover.Anchor>
			<DsPopover.Panel ref={panelRef} aria-label={locale.scopesCaption}>
				<SearchScopes
					options={searchScopeOptions}
					value={searchScopes}
					locale={locale}
					onValueChange={setSearchScopes}
				/>
			</DsPopover.Panel>
		</DsPopover.Root>
	);
};
