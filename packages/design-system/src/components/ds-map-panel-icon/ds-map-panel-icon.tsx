import classNames from 'classnames';
import { DsTechnology, type TechnologyStage } from '../ds-technology';
import { getLinePath, LINE_THICKNESS, lineWidths } from './ds-map-panel-icon.config';
import type { DsMapPanelIconProps } from './ds-map-panel-icon.types';
import styles from './ds-map-panel-icon.module.scss';

const Line = ({ width, stage = 'deployed' }: { width: number; stage?: TechnologyStage }) => (
	<svg
		className={styles.line}
		width={width}
		height={LINE_THICKNESS}
		viewBox={`0 0 ${String(width)} ${String(LINE_THICKNESS)}`}
		focusable="false"
	>
		<path d={getLinePath(stage, width)} strokeWidth={LINE_THICKNESS} />
	</svg>
);

/**
 * @summary Small icon for one kind of map object (site, cable, stage, technology or device), for tags, list rows and legends in a map panel.
 *
 * It is a picture of the object as it is drawn on the map, so a row in the panel is easy to match with
 * the map. It is decorative unless you give it an `aria-label`.
 */
const DsMapPanelIcon = ({
	ref,
	variant = 'site',
	size = 'small',
	color = 'blue',
	stage = 'deployed',
	'aria-label': ariaLabel,
	className,
	style,
}: DsMapPanelIconProps) => {
	const renderGraphic = () => {
		if (variant === 'site') {
			return (
				<span className={styles.pin}>
					<span className={styles.pinCore} />
				</span>
			);
		}

		if (variant === 'cable') {
			return <Line width={lineWidths.cable[size]} />;
		}

		if (variant === 'stage') {
			return <Line width={lineWidths.stage[size]} stage={stage} />;
		}

		if (variant === 'tech') {
			return <DsTechnology className={styles.tech} />;
		}

		return <span className={styles.device} />;
	};

	return (
		<span
			ref={ref}
			className={classNames(styles.icon, className)}
			style={style}
			data-variant={variant}
			data-size={size}
			data-color={variant === 'site' ? color : undefined}
			data-stage={variant === 'stage' ? stage : undefined}
			role={ariaLabel ? 'img' : undefined}
			aria-label={ariaLabel}
			aria-hidden={ariaLabel ? undefined : true}
		>
			{renderGraphic()}
		</span>
	);
};

DsMapPanelIcon.displayName = 'DsMapPanelIcon';

export default DsMapPanelIcon;
