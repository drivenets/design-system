import { useRef, useState, type Ref } from 'react';
import styles from './ds-comments-drawer.module.scss';
import type { DsCommentsDrawerLocale, DsCommentsDrawerProps } from './ds-comments-drawer.types';
import { DsDrawer } from '../ds-drawer';
import { DsCommentCard } from '../ds-comment-card';
import { DsButton } from '../ds-button';
import { DsButtonV3 } from '../ds-button-v3';
import { DsIcon } from '../ds-icon';
import { DsTextInput } from '../ds-text-input';
import { DsTagFilter, type TagFilterItem } from '../ds-tag-filter';
import { initialFilterState, applyFilters, filtersToTags, removeTag } from './comments-filters';
import { defaultCommentsFiltersLocale } from './comments-filters.locale';
import { CommentsFilterModal } from './components/comments-filter-modal';

const withCommentId = <R,>(callback: ((commentId: string) => R) | undefined, commentId: string) =>
	callback && (() => callback(commentId));

const defaultLocale: Required<Omit<DsCommentsDrawerLocale, 'filters' | 'card'>> = Object.freeze({
	title: (unresolvedCount: number) => `${String(unresolvedCount)} Comments`,
	close: 'Close',
	search: 'Search',
	clearSearch: 'Clear search',
	filter: 'Filter',
	showResolved: (resolvedCount: number) => `Show resolved (${String(resolvedCount)})`,
	hideResolved: (resolvedCount: number) => `Hide resolved (${String(resolvedCount)})`,
	noComments: 'No comments yet',
});

export const DsCommentsDrawer = ({
	ref,
	open,
	onOpenChange,
	comments,
	title,
	width,
	overflow = 'displayed',
	actionsVisibility,
	formatTimestamp,
	locale,
	showResolved = false,
	onShowResolvedChange,
	searchQuery = '',
	onSearchChange,
	selectedCommentId,
	onCommentClick,
	onResolveComment,
	onUnresolveComment,
	onEdit,
	onToggleActionRequired,
	onForward,
	onMarkUnread,
	onCopyLink,
	onDelete,
	noCommentsMessage,
	renderCardActions,
	className,
	style,
	...rest
}: DsCommentsDrawerProps) => {
	const labels = { ...defaultLocale, ...locale };
	const filtersLocale = { ...defaultCommentsFiltersLocale, ...locale?.filters };

	const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
	const [pendingFilters, setPendingFilters] = useState(initialFilterState);
	const [appliedFilters, setAppliedFilters] = useState(initialFilterState);

	const searchInputRef = useRef<HTMLInputElement>(null);

	const authorsMap = new Map<string, string>();
	const labelsSet = new Set<string>();

	comments.forEach((comment) => {
		authorsMap.set(comment.author.id, comment.author.name);
		comment.labels?.forEach((label) => labelsSet.add(label));
	});

	const availableAuthors = Array.from(authorsMap.entries()).map(([id, name]) => ({ id, name }));
	const availableLabels = Array.from(labelsSet);

	let filteredComments = comments;

	if (!showResolved) {
		filteredComments = filteredComments.filter((c) => !c.isResolved);
	}

	filteredComments = applyFilters(
		filteredComments,
		appliedFilters,
		(comment) => comment.isActionRequired || false,
	);

	if (searchQuery) {
		const query = searchQuery.toLowerCase();
		filteredComments = filteredComments.filter((comment) => {
			const matchesContent = comment.messages.some((m) => m.content.toLowerCase().includes(query));
			const matchesAuthor = comment.author.name.toLowerCase().includes(query);
			const matchesId = `#${String(comment.numericId)}`.includes(query);
			const matchesTitle = [comment.title, comment.subtitle].some((text) =>
				text?.toLowerCase().includes(query),
			);
			return matchesContent || matchesAuthor || matchesId || matchesTitle;
		});
	}

	const commentCount = comments.filter((c) => !c.isResolved).length;
	const resolvedCount = comments.filter((c) => c.isResolved).length;
	const showResolvedToggle = resolvedCount > 0 && onShowResolvedChange;

	const filterTags = filtersToTags(appliedFilters, authorsMap, filtersLocale);

	const handleShowResolvedToggle = () => {
		onShowResolvedChange?.(!showResolved);
	};

	const handleSearchClear = () => {
		onSearchChange?.('');
		searchInputRef.current?.focus();
	};

	const handleFilterClick = () => {
		setPendingFilters(appliedFilters);
		setIsFilterModalOpen(true);
	};

	const handleApplyFilters = () => {
		setAppliedFilters(pendingFilters);
		setIsFilterModalOpen(false);
	};

	const handleClearAllFilters = () => {
		setPendingFilters(initialFilterState);
		setAppliedFilters(initialFilterState);
		setIsFilterModalOpen(false);
	};

	const handleDeleteTag = (item: TagFilterItem) => {
		const tag = filterTags.find((c) => c.id === item.id);
		if (tag) {
			const newFilters = removeTag(appliedFilters, tag);
			setAppliedFilters(newFilters);
		}
	};

	return (
		<>
			<DsDrawer
				{...rest}
				ref={ref as Ref<HTMLDivElement>}
				open={open}
				onOpenChange={onOpenChange}
				position="start"
				columns={4}
				className={className}
				style={{ width, ...style }}
			>
				<DsDrawer.Header>
					<DsDrawer.Title>{title ?? labels.title(commentCount)}</DsDrawer.Title>
					<DsDrawer.CloseTrigger locale={{ close: labels.close }} />
				</DsDrawer.Header>

				<DsDrawer.Toolbar>
					<DsTextInput
						ref={searchInputRef}
						placeholder={labels.search}
						value={searchQuery}
						onValueChange={onSearchChange}
						className={styles.searchInput}
						slots={{
							startAdornment: <DsIcon icon="search" size="tiny" />,
							endAdornment: searchQuery && onSearchChange && (
								<DsButtonV3
									variant="tertiary"
									size="tiny"
									icon="close"
									aria-label={labels.clearSearch}
									onClick={handleSearchClear}
								/>
							),
						}}
					/>

					<DsButton
						design="v1.2"
						buttonType="tertiary"
						size="small"
						aria-label={labels.filter}
						onClick={handleFilterClick}
					>
						<DsIcon icon="filter_list" size="tiny" />
					</DsButton>
				</DsDrawer.Toolbar>

				{showResolvedToggle && (
					<DsDrawer.Toolbar>
						<DsButton design="v1.2" buttonType="tertiary" size="small" onClick={handleShowResolvedToggle}>
							{showResolved ? labels.hideResolved(resolvedCount) : labels.showResolved(resolvedCount)}
						</DsButton>
					</DsDrawer.Toolbar>
				)}

				{filterTags.length > 0 && (
					<DsDrawer.Toolbar className={styles.filterTagsToolbar}>
						<DsTagFilter
							items={filterTags.map((tag) => ({
								...tag,
								slotProps: { tag: { locale: { deleteAriaLabel: filtersLocale.removeFilter } } },
							}))}
							locale={{
								clearButton: filtersLocale.clearAllFilters,
								showMore: filtersLocale.showMore,
								showLess: filtersLocale.showLess,
							}}
							onClearAll={handleClearAllFilters}
							onItemDelete={handleDeleteTag}
							className={styles.tagFilter}
						/>
					</DsDrawer.Toolbar>
				)}

				<DsDrawer.Body className={styles.body}>
					{filteredComments.length === 0 ? (
						<div className={styles.emptyState}>
							{noCommentsMessage || (
								<>
									<DsIcon icon="chat_bubble_outline" size="large" className={styles.emptyIcon} />
									<span>{labels.noComments}</span>
								</>
							)}
						</div>
					) : (
						filteredComments.map((comment) => (
							<DsCommentCard
								key={comment.id}
								comment={comment}
								overflow={overflow}
								actionsVisibility={actionsVisibility}
								formatTimestamp={formatTimestamp}
								locale={locale?.card}
								slots={{ actions: renderCardActions?.(comment) }}
								selected={comment.id === selectedCommentId}
								onClick={() => onCommentClick?.(comment)}
								onResolve={withCommentId(onResolveComment, comment.id)}
								onUnresolve={withCommentId(onUnresolveComment, comment.id)}
								onEdit={withCommentId(onEdit, comment.id)}
								onToggleActionRequired={withCommentId(onToggleActionRequired, comment.id)}
								onForward={withCommentId(onForward, comment.id)}
								onMarkUnread={withCommentId(onMarkUnread, comment.id)}
								onCopyLink={withCommentId(onCopyLink, comment.id)}
								onDelete={withCommentId(onDelete, comment.id)}
							/>
						))
					)}
				</DsDrawer.Body>
			</DsDrawer>

			<CommentsFilterModal
				open={isFilterModalOpen}
				onOpenChange={setIsFilterModalOpen}
				filters={pendingFilters}
				onFiltersChange={setPendingFilters}
				onApply={handleApplyFilters}
				onClearAll={handleClearAllFilters}
				availableAuthors={availableAuthors}
				availableLabels={availableLabels}
				locale={filtersLocale}
			/>
		</>
	);
};
DsCommentsDrawer.displayName = 'DsCommentsDrawer';
