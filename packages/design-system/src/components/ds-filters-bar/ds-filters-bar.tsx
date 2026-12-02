import classNames from 'classnames';
import { useId, useRef, useState } from 'react';
import {
	Builder,
	ClearAll,
	Conditions,
	Disclosure,
	Pinned,
	SavedFilters,
	SaveFilter,
	Search,
	Summary,
	Toolbar,
	ViewSwitch,
} from './components';
import { DsFiltersBarContext, type DsFiltersBarSearchHandle } from './ds-filters-bar.context';
import styles from './ds-filters-bar.module.scss';
import {
	emptyFilterDocument,
	filtersBarViews,
	type DsFilterCondition,
	type DsFilterDocument,
	type DsFilterDocumentInput,
	type DsFilterOption,
	type DsFilterPin,
	type DsFiltersBarProps,
	type DsFiltersBarView,
} from './ds-filters-bar.types';
import {
	appendCondition,
	createSearchCondition,
	isEmptyDocument,
	isSameScopes,
	keepPinned,
	orderScopes,
	removeConditionById,
	replaceCondition,
	resolveLocale,
	searchConditionOf,
	shownViewFor,
	withSearchCondition,
} from './ds-filters-bar.utils';
import { toFilterDocument } from './filter-document';
import { resolveFields } from './resolve-fields';
import { useReportedState } from './use-reported-state';

const EMPTY_FIELDS = Object.freeze([]);
const EMPTY_PINS: ReadonlyArray<DsFilterPin> = Object.freeze([]);
const EMPTY_SCOPES: ReadonlyArray<DsFilterOption> = Object.freeze([]);
const keepDraft = (draft: DsFilterDocument): DsFilterDocumentInput => draft;
/**
 * With no fields there is nothing to build, so only the filters view shows, with the search.
 */
const SEARCH_ONLY_VIEWS: ReadonlyArray<DsFiltersBarView> = Object.freeze(['filters']);

/**
 * @summary Filters a table or list by one **Filter document**: search, filter chips and a query
 * builder, with a pinned row of quick toggles and optional saved filters.
 */
export const DsFiltersBar = ({
	fields = EMPTY_FIELDS,
	value: valueProp,
	defaultValue,
	pins: pinsProp,
	defaultPins = EMPTY_PINS,
	activeToggles: activeTogglesProp,
	defaultActiveToggles = EMPTY_PINS,
	expanded: expandedProp,
	defaultExpanded = false,
	view: viewProp,
	defaultView = 'filters',
	views = filtersBarViews,
	savedFilters,
	resultCount,
	getPinCount,
	normalizeDraft = keepDraft,
	locale: localeProp,
	slotProps,
	ref,
	className,
	style,
	onValueChange,
	onPinsChange,
	onActiveTogglesChange,
	onExpandedChange,
	onViewChange,
}: DsFiltersBarProps) => {
	// With no document given, the Active saved filter the bar starts on brings its own.
	const initialDocument =
		defaultValue ??
		savedFilters?.items.find((item) => item.id === savedFilters.defaultActiveId)?.document ??
		emptyFilterDocument;
	const [value, setDocument] = useReportedState(
		valueProp && toFilterDocument(valueProp),
		onValueChange,
		toFilterDocument(initialDocument),
	);
	const [pins, setPinsState] = useReportedState(pinsProp, onPinsChange, defaultPins);
	const [toggles, setActiveToggles] = useReportedState(
		activeTogglesProp,
		onActiveTogglesChange,
		defaultActiveToggles,
	);
	const [expanded, setExpanded] = useReportedState(expandedProp, onExpandedChange, defaultExpanded);
	const [requestedView, setView] = useReportedState<DsFiltersBarView>(viewProp, onViewChange, defaultView);
	const [activeSavedFilterId, setActiveSavedFilterId] = useReportedState<string | null>(
		savedFilters?.activeId,
		savedFilters?.onActiveIdChange,
		savedFilters?.defaultActiveId ?? null,
	);
	const searchScopeOptions = slotProps?.search?.scopes ?? EMPTY_SCOPES;
	const defaultSearchScopes = slotProps?.search?.defaultScopes?.length
		? orderScopes(searchScopeOptions, slotProps.search.defaultScopes)
		: searchScopeOptions.slice(0, 1).map((option) => option.value);
	const [checkedScopes, setCheckedScopes] = useState(defaultSearchScopes);
	const [resetRevision, setResetRevision] = useState(0);
	const [search, registerSearch] = useState<DsFiltersBarSearchHandle | null>(null);
	const disclosureRef = useRef<HTMLButtonElement>(null);
	const toolbarId = useId();

	const { conditions } = value;
	const activeSavedFilter = savedFilters?.items.find((item) => item.id === activeSavedFilterId);
	const locale = resolveLocale(localeProp);
	const resolvedFields = resolveFields(fields, locale);
	// Toggles of options that are no longer pinned, or whose field is gone, no longer apply.
	const activeToggles = keepPinned(toggles, pins, resolvedFields);
	const canAdd = resolvedFields.length > 0;
	const shownViews = canAdd ? views : SEARCH_ONLY_VIEWS;
	const switchViews = filtersBarViews.filter((item) => shownViews.includes(item));
	const view = shownViewFor(requestedView, shownViews);

	const appliedSearchText = searchConditionOf(conditions)?.text ?? '';
	// Lives here because the search unmounts while collapsed.
	const [searchDraft, setSearchDraft] = useState(() => ({
		base: appliedSearchText,
		text: slotProps?.search?.defaultValue ?? appliedSearchText,
	}));
	const searchText = searchDraft.base === appliedSearchText ? searchDraft.text : appliedSearchText;

	const showAppliedSearchText = (next: ReadonlyArray<DsFilterCondition>) => {
		const text = searchConditionOf(next)?.text ?? '';
		const shown = slotProps?.search?.value ?? searchText;

		setSearchDraft({ base: text, text });

		if (shown !== text) {
			slotProps?.search?.onValueChange?.(text);
		}
	};

	const scopesFor = (next: ReadonlyArray<DsFilterCondition>, checked: ReadonlyArray<string>) => {
		if (!searchScopeOptions.length) {
			return [];
		}

		const scopes = searchConditionOf(next)?.scopes ?? [];

		if (scopes.length) {
			return orderScopes(searchScopeOptions, scopes);
		}

		// Scopes that arrive after mount start from their default.
		return checked.length ? orderScopes(searchScopeOptions, checked) : defaultSearchScopes;
	};
	const searchScopes = scopesFor(conditions, checkedScopes);

	const setConditions = (next: ReadonlyArray<DsFilterCondition>) => setDocument({ conditions: next });

	const checkScopes = (checked: ReadonlyArray<string>, next: ReadonlyArray<DsFilterCondition>) => {
		const shown = scopesFor(next, checked);

		setCheckedScopes(shown);

		if (!isSameScopes(shown, searchScopes)) {
			slotProps?.search?.onScopesChange?.(shown);
		}
	};

	const loadDocument = (next: DsFilterDocument) => {
		setDocument(next);
		checkScopes(checkedScopes, next.conditions);
		showAppliedSearchText(next.conditions);
	};

	const applySearch = (text: string) => {
		const current = searchConditionOf(conditions);
		const next = createSearchCondition(text, searchScopes, current?.id);

		if (
			current?.text === next?.text &&
			isSameScopes(current?.scopes ?? [], next?.scopes ?? []) &&
			conditions.filter((condition) => condition.kind === 'search').length <= 1
		) {
			return;
		}

		// The field keeps showing the scopes the removed search had.
		setCheckedScopes(searchScopes);
		setConditions(withSearchCondition(conditions, next));
		// Applied while typing, the field keeps the untrimmed text the user is still editing.
		setSearchDraft({ base: next?.text ?? '', text });
	};

	const setSearchScopes = (scopes: ReadonlyArray<string>) => {
		const current = searchConditionOf(conditions);
		const checked = orderScopes(searchScopeOptions, scopes);
		const next = current ? withSearchCondition(conditions, { ...current, scopes: checked }) : conditions;

		checkScopes(checked, next);

		if (current) {
			setConditions(next);
		}
	};

	const setPins = (next: ReadonlyArray<DsFilterPin>) => {
		setPinsState(next);

		const kept = keepPinned(activeToggles, next, resolvedFields);

		if (kept.length < activeToggles.length) {
			setActiveToggles(kept);
		}
	};

	const clear = () => {
		setResetRevision((revision) => revision + 1);
		setDocument(emptyFilterDocument);
		checkScopes(defaultSearchScopes, emptyFilterDocument.conditions);
		showAppliedSearchText(emptyFilterDocument.conditions);
	};

	return (
		<DsFiltersBarContext.Provider
			value={{
				fields: resolvedFields,
				canAdd,
				document: value,
				conditions,
				resetRevision,
				pins,
				activeToggles,
				isEmpty: isEmptyDocument(value),
				expanded,
				view,
				views: switchViews,
				toolbarId,
				locale,
				savedFilters,
				activeSavedFilterId,
				activeSavedFilter,
				resultCount,
				getPinCount,
				normalizeDraft,
				setDocument: loadDocument,
				setConditions,
				addCondition: (condition) => setConditions(appendCondition(conditions, condition)),
				updateCondition: (condition) => setConditions(replaceCondition(conditions, condition)),
				removeCondition: (id) => setConditions(removeConditionById(conditions, id)),
				setPins,
				setActiveToggles,
				setActiveSavedFilterId,
				clear,
				setExpanded,
				setView,
				searchText,
				setSearchText: (text) => setSearchDraft({ base: appliedSearchText, text }),
				searchScopeOptions,
				searchScopes,
				applySearch,
				setSearchScopes,
				search,
				registerSearch,
				disclosureRef,
			}}
		>
			<div
				ref={ref}
				role="region"
				aria-label={locale.label}
				className={classNames(styles.root, className)}
				style={style}
			>
				<Disclosure {...slotProps?.disclosure} />

				{expanded ? (
					<Toolbar {...slotProps?.toolbar}>
						{savedFilters && <SavedFilters {...slotProps?.savedFilters} />}
						<Search {...slotProps?.search} />
						{switchViews.length > 1 && <ViewSwitch {...slotProps?.viewSwitch} />}
						{view === 'filters' && <Conditions {...slotProps?.conditions} />}
						{view === 'builder' && <Builder {...slotProps?.builder} />}
						{savedFilters && <SaveFilter {...slotProps?.saveFilter} />}
						<ClearAll {...slotProps?.clearAll} />
					</Toolbar>
				) : (
					<Summary {...slotProps?.summary} />
				)}

				<Pinned {...slotProps?.pinned} />
			</div>
		</DsFiltersBarContext.Provider>
	);
};

DsFiltersBar.displayName = 'DsFiltersBar';
