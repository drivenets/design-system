import { useState } from 'react';
import styles from './comments-filter-modal.module.scss';
import type { CommentsFilterModalProps } from './comments-filter-modal.types';
import { DsModal } from '../../../ds-modal';
import { DsTabs } from '../../../ds-tabs';
import { DsTypography } from '../../../ds-typography';
import { DsCheckbox } from '../../../ds-checkbox';
import { DsButton } from '../../../ds-button';
import { DsIcon } from '../../../ds-icon';
import { DsDatePicker } from '../../../ds-date-picker';
import { formatFilterDate, parseFilterDate } from '../../comments-filters.dates';

export const CommentsFilterModal = ({
	open,
	onOpenChange,
	filters,
	onFiltersChange,
	onApply,
	onClearAll,
	availableAuthors,
	availableLabels,
	locale,
}: CommentsFilterModalProps) => {
	const [selectedTab, setSelectedTab] = useState('statuses');

	const handleStatusToggle = (status: 'unresolved' | 'resolved' | 'action-required', checked: boolean) => {
		onFiltersChange({
			...filters,
			statuses: checked ? [...filters.statuses, status] : filters.statuses.filter((s) => s !== status),
		});
	};

	const handleAuthorToggle = (authorId: string, checked: boolean) => {
		onFiltersChange({
			...filters,
			authors: checked ? [...filters.authors, authorId] : filters.authors.filter((a) => a !== authorId),
		});
	};

	const handleLabelToggle = (label: string, checked: boolean) => {
		onFiltersChange({
			...filters,
			labels: checked ? [...filters.labels, label] : filters.labels.filter((l) => l !== label),
		});
	};

	const handleDateChange = (key: 'dateFrom' | 'dateTo', value: Date | null) => {
		onFiltersChange({ ...filters, [key]: value ? formatFilterDate(value) : undefined });
	};

	const dateFrom = filters.dateFrom ? parseFilterDate(filters.dateFrom) : null;
	const dateTo = filters.dateTo ? parseFilterDate(filters.dateTo) : null;

	const filterCounts = {
		statuses: filters.statuses.length,
		authors: filters.authors.length,
		dateRange: (filters.dateFrom ? 1 : 0) + (filters.dateTo ? 1 : 0),
		labels: filters.labels.length,
	};

	return (
		<DsModal open={open} onOpenChange={onOpenChange} className={styles.modal}>
			<DsModal.Header className={styles.header}>
				<div className={styles.headerLeft}>
					<DsIcon icon="filter_list" size="small" />
					<DsModal.Title>{locale.title}</DsModal.Title>
				</div>
				<DsModal.CloseTrigger locale={{ close: locale.close }} />
			</DsModal.Header>

			<DsModal.Body className={styles.body}>
				<DsTabs.Root
					value={selectedTab}
					onValueChange={(value) => {
						if (value) {
							setSelectedTab(value);
						}
					}}
					orientation="vertical"
					className={styles.tabs}
				>
					<DsTabs.List className={styles.tabList}>
						<DsTabs.Tab value="statuses">
							<DsTypography variant="body-sm-md">{locale.status}</DsTypography>
							{filterCounts.statuses > 0 && (
								<div className={styles.badge}>
									<span className={styles.dot} />
									<DsTypography variant="body-sm-reg">{filterCounts.statuses}</DsTypography>
								</div>
							)}
						</DsTabs.Tab>
						<DsTabs.Tab value="authors">
							<DsTypography variant="body-sm-md">{locale.author}</DsTypography>
							{filterCounts.authors > 0 && (
								<div className={styles.badge}>
									<span className={styles.dot} />
									<DsTypography variant="body-sm-reg">{filterCounts.authors}</DsTypography>
								</div>
							)}
						</DsTabs.Tab>
						<DsTabs.Tab value="dateRange">
							<DsTypography variant="body-sm-md">{locale.dateRange}</DsTypography>
							{filterCounts.dateRange > 0 && (
								<div className={styles.badge}>
									<span className={styles.dot} />
									<DsTypography variant="body-sm-reg">{filterCounts.dateRange}</DsTypography>
								</div>
							)}
						</DsTabs.Tab>
						<DsTabs.Tab value="labels">
							<DsTypography variant="body-sm-md">{locale.labels}</DsTypography>
							{filterCounts.labels > 0 && (
								<div className={styles.badge}>
									<span className={styles.dot} />
									<DsTypography variant="body-sm-reg">{filterCounts.labels}</DsTypography>
								</div>
							)}
						</DsTabs.Tab>
					</DsTabs.List>

					<DsTabs.Content value="statuses" className={styles.tabContent}>
						<div className={styles.filterSection}>
							<DsCheckbox
								label={locale.unresolved}
								checked={filters.statuses.includes('unresolved')}
								onCheckedChange={(checked) => handleStatusToggle('unresolved', checked === true)}
							/>
							<DsCheckbox
								label={locale.resolved}
								checked={filters.statuses.includes('resolved')}
								onCheckedChange={(checked) => handleStatusToggle('resolved', checked === true)}
							/>
							<DsCheckbox
								label={locale.actionRequired}
								checked={filters.statuses.includes('action-required')}
								onCheckedChange={(checked) => handleStatusToggle('action-required', checked === true)}
							/>
						</div>
					</DsTabs.Content>
					<DsTabs.Content value="authors" className={styles.tabContent}>
						<div className={styles.filterSection}>
							{availableAuthors.length === 0 ? (
								<DsTypography variant="body-sm-reg" className={styles.emptyMessage}>
									{locale.noAuthors}
								</DsTypography>
							) : (
								availableAuthors.map((author) => (
									<DsCheckbox
										key={author.id}
										label={author.name}
										checked={filters.authors.includes(author.id)}
										onCheckedChange={(checked) => handleAuthorToggle(author.id, checked === true)}
									/>
								))
							)}
						</div>
					</DsTabs.Content>
					<DsTabs.Content value="dateRange" className={styles.tabContent}>
						<div className={styles.filterSection}>
							<div className={styles.dateField}>
								<DsTypography variant="body-sm-md" className={styles.dateLabel}>
									{locale.from}
								</DsTypography>
								<DsDatePicker
									value={dateFrom}
									onChange={(value) => handleDateChange('dateFrom', value)}
									max={dateTo ?? undefined}
									locale={locale.datePicker}
									placeholder={locale.selectStartDate}
								/>
							</div>
							<div className={styles.dateField}>
								<DsTypography variant="body-sm-md" className={styles.dateLabel}>
									{locale.to}
								</DsTypography>
								<DsDatePicker
									value={dateTo}
									onChange={(value) => handleDateChange('dateTo', value)}
									min={dateFrom ?? undefined}
									locale={locale.datePicker}
									placeholder={locale.selectEndDate}
								/>
							</div>
						</div>
					</DsTabs.Content>
					<DsTabs.Content value="labels" className={styles.tabContent}>
						<div className={styles.filterSection}>
							{availableLabels.length === 0 ? (
								<DsTypography variant="body-sm-reg" className={styles.emptyMessage}>
									{locale.noLabels}
								</DsTypography>
							) : (
								availableLabels.map((label) => (
									<DsCheckbox
										key={label}
										label={label}
										checked={filters.labels.includes(label)}
										onCheckedChange={(checked) => handleLabelToggle(label, checked === true)}
									/>
								))
							)}
						</div>
					</DsTabs.Content>
				</DsTabs.Root>
			</DsModal.Body>

			<DsModal.Footer className={styles.footer}>
				<DsButton design="v1.2" variant="filled" buttonType="secondary" onClick={onClearAll}>
					<DsIcon icon="close" size="tiny" />
					{locale.clearAll}
				</DsButton>
				<DsModal.Actions>
					<DsButton design="v1.2" variant="filled" buttonType="primary" onClick={onApply}>
						{locale.apply}
					</DsButton>
				</DsModal.Actions>
			</DsModal.Footer>
		</DsModal>
	);
};
