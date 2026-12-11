import type { CSSProperties, Ref } from 'react';

export const codeChipTypes = ['variable', 'literal'] as const;
export type CodeChipType = (typeof codeChipTypes)[number];

export interface DsCodeChipLocale {
	/**
	 * Type name that assistive technology reads after the value of a `variable` chip.
	 * @default 'variable'
	 */
	variableLabel?: string;
	/**
	 * Type name that assistive technology reads after the value of a `literal` chip.
	 * @default 'literal'
	 */
	literalLabel?: string;
	/**
	 * Tooltip of a `variable` chip.
	 * @default 'Resolved at runtime'
	 */
	variableTooltip?: string;
	/**
	 * Tooltip of a `literal` chip.
	 * @default 'Passed unchanged'
	 */
	literalTooltip?: string;
	/**
	 * Menu option that switches the chip to `variable`.
	 * @default 'Resolve as variable'
	 */
	variableOption?: string;
	/**
	 * Second line of the `variable` menu option.
	 * @default 'Replaced with the value at runtime'
	 */
	variableOptionDescription?: string;
	/**
	 * Menu option that switches the chip to `literal`.
	 * @default 'Pass as-is'
	 */
	literalOption?: string;
	/**
	 * Second line of the `literal` menu option.
	 * @default 'Passed unchanged'
	 */
	literalOptionDescription?: string;
}

export interface DsCodeChipProps {
	ref?: Ref<HTMLSpanElement>;
	className?: string;
	style?: CSSProperties;
	/**
	 * The expression exactly as stored, including a leading backslash if it has one,
	 * for example `{{order.id}}`. Shown as is on one line; a value wider than the
	 * container ends with an ellipsis.
	 */
	value: string;
	/**
	 * `variable` is resolved at runtime, `literal` is passed on unchanged. The chip
	 * does not read it from `value`; derive it from the stored value yourself.
	 * @default 'variable'
	 */
	type?: CodeChipType;
	/**
	 * Replaces the built-in English tooltip, menu and type name strings.
	 */
	locale?: DsCodeChipLocale;
	/**
	 * Adds a button to the chip that opens a menu for switching the type. Called with
	 * the other type when the user picks it; update `value` and `type` in response.
	 * Without it the chip is static text with a tooltip.
	 */
	onTypeChange?: (type: CodeChipType) => void;
}
