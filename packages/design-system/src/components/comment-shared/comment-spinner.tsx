import type { SVGProps } from 'react';
import { DsSpinner } from '../ds-spinner';

/**
 * Pass to `DsIcon` as `icon`, so an icon-only `DsButton` keeps its size while pending.
 */
export const CommentSpinner = ({ className, style }: SVGProps<SVGSVGElement>) => (
	<DsSpinner size="medium" className={className} style={style} />
);
