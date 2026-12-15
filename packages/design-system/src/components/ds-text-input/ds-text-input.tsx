import { type ChangeEvent, type FC, Fragment } from 'react';
import classNames from 'classnames';
import styles from './ds-text-input.module.scss';
import type { DsTextInputProps } from './ds-text-input.types';
import { DsIcon } from '../ds-icon';

const DsTextInput: FC<DsTextInputProps> = ({
	id,
	ref,
	name,
	size = 'default',
	type = 'text',
	onFocus,
	onBlur,
	onKeyDown,
	onChange,
	onValueChange,
	className,
	style = {},
	value,
	defaultValue,
	min,
	max,
	minLength,
	maxLength,
	placeholder,
	disabled = false,
	readOnly = false,
	tabIndex,
	badge,
	slots,
	slotProps,
}) => {
	const InputWrapper = slots?.inputWrapper ?? Fragment;

	const containerClass = classNames(
		styles.textInputContainer,
		{
			[styles.small]: size === 'small',
			[styles.default]: size === 'default',
			[styles.large]: size === 'large',
		},
		className,
	);

	const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
		const newValue = event.target.value;
		onChange?.(event);
		onValueChange?.(newValue);
	};

	return (
		<div className={containerClass} style={style}>
			{badge?.icon && (
				<span className={classNames(styles.badge, styles.iconBadge)} role="img" aria-label={badge.label}>
					<DsIcon icon={badge.icon} size="tiny" />
				</span>
			)}
			{badge && !badge.icon && <span className={styles.badge}>{badge.label}</span>}
			{slots?.startAdornment && <div className={styles.adornment}>{slots.startAdornment}</div>}
			<InputWrapper>
				<input
					{...slotProps?.input}
					id={id}
					ref={ref}
					name={name}
					className={classNames(styles.input)}
					type={type}
					value={value}
					defaultValue={defaultValue}
					min={min}
					max={max}
					minLength={minLength}
					maxLength={maxLength}
					placeholder={placeholder}
					readOnly={readOnly}
					disabled={disabled}
					onFocus={onFocus}
					onBlur={onBlur}
					onKeyDown={onKeyDown}
					onChange={handleChange}
					tabIndex={tabIndex}
				/>
			</InputWrapper>
			{slots?.endAdornment && <div className={styles.adornment}>{slots.endAdornment}</div>}
		</div>
	);
};

DsTextInput.displayName = 'DsTextInput';

export default DsTextInput;
