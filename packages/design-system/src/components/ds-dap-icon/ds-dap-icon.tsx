import classNames from 'classnames';
import styles from './ds-dap-icon.module.scss';
import { dapIconGlyphs } from './dap-icon-glyphs';
import type { DsDapIconProps } from './ds-dap-icon.types';

/**
 * @summary The DAP brand mark as a single-color vector glyph.
 */
const DsDapIcon = ({
	size = 'medium',
	color = 'dark-blue',
	className,
	style,
	ref,
	'aria-label': ariaLabel,
}: DsDapIconProps) => {
	const { box, path } = dapIconGlyphs[size];
	const a11yProps = ariaLabel
		? { role: 'img', 'aria-label': ariaLabel }
		: { 'aria-hidden': true, focusable: false as const };

	return (
		<svg
			ref={ref}
			width={box}
			height={box}
			viewBox={`0 0 ${String(box)} ${String(box)}`}
			fill="none"
			xmlns="http://www.w3.org/2000/svg"
			className={classNames(styles.root, styles[color], className)}
			style={style}
			{...a11yProps}
		>
			<path d={path} fill="currentColor" />
		</svg>
	);
};

DsDapIcon.displayName = 'DsDapIcon';

export default DsDapIcon;
