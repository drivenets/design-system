import type { FC, SVGProps } from 'react';

/**
 * Special Order icon - aligned right
 * @figma https://www.figma.com/design/nha3m67y7S57cHCSuQO2gp/DN-Design-System-1.2?node-id=50166-62173
 */
export const SpecialOrderRight: FC<SVGProps<SVGSVGElement>> = (props) => (
	<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
		<path
			fillRule="evenodd"
			clipRule="evenodd"
			d="M3.75293 3.33594C2.60234 3.33594 1.66992 4.26835 1.66992 5.41895V14.5859C1.6701 15.7364 2.60245 16.6689 3.75293 16.6689H16.2529C17.4034 16.6689 18.3358 15.7364 18.3359 14.5859V5.41895C18.3359 4.26835 17.4035 3.33594 16.2529 3.33594H3.75293ZM16.2529 5.00195C16.483 5.00195 16.6699 5.18883 16.6699 5.41895V14.5859C16.6697 14.8159 16.4829 15.002 16.2529 15.002H15V5.00195H16.2529ZM5 9.16406H3.33594V5.41895C3.33594 5.18883 3.52281 5.00195 3.75293 5.00195H5V9.16406ZM13.334 9.16406H6.66699V5.00195H13.334V9.16406Z"
			fill="currentColor"
		/>
	</svg>
);
