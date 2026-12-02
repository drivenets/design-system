import { useId } from 'react';
import { DsCheckbox } from '../../../ds-checkbox';
import { DsCheckboxGroup } from '../../../ds-checkbox-group';
import { DsStack } from '../../../ds-stack';
import { DsTooltip } from '../../../ds-tooltip';
import { DsTypography } from '../../../ds-typography';
import styles from './ds-filters-bar-search.module.scss';
import type { DsFilterOption, DsFiltersBarResolvedLocale } from '../../ds-filters-bar.types';

interface SearchScopesProps {
	options: ReadonlyArray<DsFilterOption>;
	value: ReadonlyArray<string>;
	locale: DsFiltersBarResolvedLocale['search'];
	onValueChange: (value: ReadonlyArray<string>) => void;
}

export const SearchScopes = ({ options, value, locale, onValueChange }: SearchScopesProps) => {
	const captionId = useId();
	const isLast = (option: DsFilterOption) => value.length === 1 && value.includes(option.value);

	return (
		// Pointer presses keep focus in the search input, as the popover is a menu of it.
		// eslint-disable-next-line jsx-a11y/no-static-element-interactions
		<div className={styles.scopes} onMouseDown={(event) => event.preventDefault()}>
			<DsTypography variant="body-xs-reg" color="secondary" asChild>
				<span id={captionId}>{locale.scopesCaption}</span>
			</DsTypography>
			<DsCheckboxGroup
				aria-labelledby={captionId}
				value={[...value]}
				onValueChange={(next: string[]) => next.length > 0 && onValueChange(next)}
			>
				{options.map((option) => (
					<DsTooltip key={option.value} content={locale.lastScopeHint} disabled={!isLast(option)}>
						<div>
							<DsStack direction="column">
								<DsCheckbox
									value={option.value}
									disabled={isLast(option)}
									label={<DsTypography variant="body-sm-reg">{option.label}</DsTypography>}
								/>
							</DsStack>
						</div>
					</DsTooltip>
				))}
			</DsCheckboxGroup>
		</div>
	);
};
