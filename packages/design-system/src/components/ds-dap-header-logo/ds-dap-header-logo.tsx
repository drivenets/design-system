import classNames from 'classnames';
import styles from './ds-dap-header-logo.module.scss';
import { DAP_MARK_PATH, DAP_WORDMARK_PATH } from './dap-header-logo-paths';
import type { DsDapHeaderLogoProps } from './ds-dap-header-logo.types';

/**
 * @summary The DAP mark and wordmark lockup for the top bar. White, for dark or colored surfaces.
 */
const DsDapHeaderLogo = ({ className, style, ref, 'aria-label': ariaLabel }: DsDapHeaderLogoProps) => {
	const a11yProps = ariaLabel
		? { role: 'img', 'aria-label': ariaLabel }
		: { 'aria-hidden': true, focusable: false as const };

	return (
		<svg
			ref={ref}
			width={88}
			height={32}
			viewBox="0 0 88 32"
			fill="none"
			xmlns="http://www.w3.org/2000/svg"
			className={classNames(styles.root, className)}
			style={style}
			{...a11yProps}
		>
			<path d={DAP_MARK_PATH} fill="currentColor" />
			<path d={DAP_WORDMARK_PATH} transform="translate(41.49 7.15)" fill="currentColor" />
		</svg>
	);
};

DsDapHeaderLogo.displayName = 'DsDapHeaderLogo';

export default DsDapHeaderLogo;
