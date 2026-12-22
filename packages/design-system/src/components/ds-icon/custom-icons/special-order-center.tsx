import type { FC, SVGProps } from 'react';

/**
 * Special Order icon - centered
 * @figma https://www.figma.com/design/nha3m67y7S57cHCSuQO2gp/DN-Design-System-1.2?node-id=50166-62172
 */
export const SpecialOrderCenter: FC<SVGProps<SVGSVGElement>> = (props) => (
	<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
		<path
			fillRule="evenodd"
			clipRule="evenodd"
			d="M3.75 3.3335C2.59941 3.3335 1.66699 4.26591 1.66699 5.4165V14.5835C1.66717 15.7339 2.59952 16.6665 3.75 16.6665H16.25C17.4005 16.6665 18.3328 15.7339 18.333 14.5835V5.4165C18.333 4.26591 17.4006 3.3335 16.25 3.3335H3.75ZM4.99707 14.9995H3.75C3.51999 14.9995 3.33318 14.8135 3.33301 14.5835V5.4165C3.33301 5.18639 3.51988 4.99951 3.75 4.99951H4.99707V14.9995ZM16.25 4.99951C16.4801 4.99951 16.667 5.18639 16.667 5.4165V14.5835C16.6668 14.8135 16.48 14.9995 16.25 14.9995H14.9971V4.99951H16.25ZM13.3311 9.16162H6.66406V4.99951H13.3311V9.16162Z"
			fill="currentColor"
		/>
	</svg>
);
