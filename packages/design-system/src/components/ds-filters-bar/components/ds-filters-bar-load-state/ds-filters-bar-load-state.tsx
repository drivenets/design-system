import type { ReactNode } from 'react';
import { DsButtonV3 } from '../../../ds-button-v3';
import { DsTypography } from '../../../ds-typography';
import type { OptionLoaderStatus } from '../../use-option-loader';
import styles from './ds-filters-bar-load-state.module.scss';

export interface LoadStateLocale {
	loading: string;
	noOptions: string;
	loadError: string;
	retry: string;
}

export interface LoadStateProps {
	status: OptionLoaderStatus;
	/**
	 * Whether the list shows no options, which reads as "no results" once loaded
	 */
	isEmpty: boolean;
	locale: LoadStateLocale;
	/**
	 * More status text, such as "No matches"
	 */
	children?: ReactNode;
	onRetry?: () => void;
}

/**
 * The state of a list that `loadOptions` fills: loading, no results, or an error with a retry
 */
export const LoadState = ({ status, isEmpty, locale, children, onRetry }: LoadStateProps) => (
	<>
		<div className={styles.loadState} role="status">
			{status === 'loading' && <DsTypography variant="body-sm-reg">{locale.loading}</DsTypography>}
			{status === 'ready' && isEmpty && <DsTypography variant="body-sm-reg">{locale.noOptions}</DsTypography>}
			{children}
		</div>
		{status === 'error' && (
			<div className={styles.loadState} role="alert">
				<DsTypography variant="body-sm-reg">{locale.loadError}</DsTypography>
				<DsButtonV3 variant="secondary" size="small" onClick={onRetry}>
					{locale.retry}
				</DsButtonV3>
			</div>
		)}
	</>
);
