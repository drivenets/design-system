import type { CSSProperties, Ref } from 'react';

export interface DsDapHeaderLogoProps {
	className?: string;

	style?: CSSProperties;

	ref?: Ref<SVGSVGElement>;

	/**
	 * Accessible name. Leave it out when a wrapping link already names the logo, e.g. "DAP home".
	 */
	'aria-label'?: string;
}
