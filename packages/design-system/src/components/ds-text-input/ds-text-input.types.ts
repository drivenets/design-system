import type { ComponentType } from 'react';
import type React from 'react';
import type { IconType } from '../ds-icon';

export const textInputSizes = ['small', 'default', 'large'] as const;
export type TextInputSize = (typeof textInputSizes)[number];

export interface DsTextInputBadge {
	/**
	 * Text shown in the badge. With `icon`, it is the icon's accessible name instead.
	 */
	label: string;
	/**
	 * Shows this icon in place of the text.
	 */
	icon?: IconType;
}

export interface DsTextInputProps {
	/**
	 * Unique identifier for the input field
	 */
	id?: string;
	/**
	 * The ref to the input field
	 */
	ref?: React.Ref<HTMLInputElement>;
	/**
	 * The name of the input field
	 */
	name?: string;
	/**
	 * The size of the input field
	 * @default default
	 */
	size?: TextInputSize;
	/**
	 * The type of the input field
	 * @default text
	 */
	type?: string;
	/**
	 * Event handler called when the input field receives focus
	 */
	onFocus?: (event: React.FocusEvent<HTMLInputElement>) => void;
	/**
	 * Event handler called when the input field loses focus
	 *
	 * @param event
	 */
	onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;
	/**
	 * Callback when a key is pressed down
	 */
	onKeyDown?: (event: React.KeyboardEvent<HTMLInputElement>) => void;
	/**
	 * Callback when the value changes
	 */
	onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
	/**
	 * Value change event handler (provides just the value)
	 */
	onValueChange?: (value: string) => void;
	/**
	 * Additional CSS class names
	 */
	className?: string;
	/**
	 * Additional styles to apply to the component
	 */
	style?: React.CSSProperties;
	/**
	 * The placeholder text
	 */
	placeholder?: string;
	/**
	 * The current value
	 */
	value?: string;
	/**
	 * The minimum value of the input
	 */
	min?: number | string;
	/**
	 * The maximum value of the input
	 */
	max?: number | string;
	/**
	 * The minimum number of characters
	 */
	minLength?: number;
	/**
	 * The maximum number of characters
	 */
	maxLength?: number;
	/**
	 * The initial value of the input when rendered.
	 * Use when you don't need to control the value of the input.
	 */
	defaultValue?: string;
	/**
	 * Whether the input is disabled
	 */
	disabled?: boolean;
	/**
	 * Whether the input is read only
	 */
	readOnly?: boolean;
	/**
	 * The tabIndex of the input
	 */
	tabIndex?: number;
	/**
	 * Short category marker pinned to the start edge of the field, before the start adornment.
	 */
	badge?: DsTextInputBadge;

	/**
	 * Optional render slots for customizing parts of the input.
	 */
	slots?: {
		/**
		 * Custom component to wrap the input element
		 */
		inputWrapper?: ComponentType<{ children: React.ReactNode }>;

		/**
		 * Adornment to display at the start of the input
		 */
		startAdornment?: React.ReactNode;
		/**
		 * Adornment to display at the end of the input
		 */
		endAdornment?: React.ReactNode;
	};

	/**
	 * Props forwarded to nested sub-components.
	 */
	slotProps?: {
		/**
		 * ARIA attributes and role forwarded to the `<input>` element, for example to make it a combobox.
		 */
		input?: React.AriaAttributes & { role?: React.AriaRole };
	};
}
