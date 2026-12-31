import { useState, type CSSProperties, type FormEvent, type ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { type Locator, page, userEvent } from 'vitest/browser';
import DsSelect from '../ds-select';
import type { DsSelectOption } from '../ds-select.types';
import { DsTag } from '../../ds-tag';
import { DsIcon } from '../../ds-icon';
import { type DsStatus, DsStatusBadge } from '../../ds-status-badge';
import { DsModal } from '../../ds-modal';
import styles from '../ds-select.stories.module.scss';

const mockOptions = [
	{ value: 'apple', label: 'Apple' },
	{ value: 'banana', label: 'Banana' },
	{ value: 'cherry', label: 'Cherry' },
	{ value: 'date', label: 'Date' },
	{ value: 'elderberry', label: 'Elderberry' },
	{ value: 'fig', label: 'Fig' },
	{ value: 'grape', label: 'Grape' },
	{ value: 'honeydew', label: 'Honeydew' },
	{ value: 'indian-fig', label: 'Indian fig' },
	{ value: 'jackfruit', label: 'Jackfruit' },
	{ value: 'kiwi', label: 'Kiwi' },
	{ value: 'lemon', label: 'Lemon' },
	{ value: 'melon', label: 'Melon' },
] satisfies DsSelectOption[];

const countryOptions: DsSelectOption[] = [
	{ value: 'us', label: 'United States' },
	{ value: 'gb', label: 'United Kingdom' },
	{ value: 'de', label: 'Germany' },
	{ value: 'jp', label: 'Japan' },
	{ value: 'fr', label: 'France' },
];

const versionOptions: DsSelectOption[] = [
	{ value: 'v0.8', label: 'v0.8' },
	{ value: 'v1.0', label: 'v1.0' },
	{ value: 'v1.4', label: 'v1.4' },
	{ value: 'v2.3', label: 'v2.3' },
	{ value: 'v3.6', label: 'v3.6' },
	{ value: 'v4.1', label: 'v4.1' },
];

const versionStatusMap: Record<string, { status: DsStatus; label: string }> = {
	'v0.8': { status: 'active', label: 'Live' },
	'v1.0': { status: 'active', label: 'Live' },
	'v1.4': { status: 'running', label: 'Running' },
	'v2.3': { status: 'pending', label: 'Pending' },
	'v3.6': { status: 'draft', label: 'Draft' },
	'v4.1': { status: 'failed', label: 'Failed' },
};

const renderCountryOption = (option: DsSelectOption) => (
	<span className={styles.customOption}>
		<DsTag label={option.value.toUpperCase()} size="small" />
		{option.label}
	</span>
);

const PLACEHOLDER = 'Click to select a value';

const exactAriaName = (label: string) => new RegExp(`^${label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`);

function ControlledSelectHarness({
	options,
	style,
	multiple,
	renderOption,
	renderValue,
	initialValue = '',
}: {
	options: DsSelectOption[];
	style?: CSSProperties;
	multiple?: true;
	renderOption?: (option: DsSelectOption) => ReactNode;
	renderValue?: ((selected: DsSelectOption) => ReactNode) | ((selected: DsSelectOption[]) => ReactNode);
	initialValue?: string;
}) {
	const [value, setValue] = useState<string | string[]>(multiple ? [] : initialValue);

	if (multiple) {
		return (
			<DsSelect
				options={options}
				value={value as string[]}
				onValueChange={setValue}
				style={style}
				multiple
				clearable
				renderOption={renderOption}
				renderValue={renderValue as (selected: DsSelectOption[]) => ReactNode}
			/>
		);
	}

	return (
		<DsSelect
			options={options}
			value={value as string}
			onValueChange={setValue}
			style={style}
			clearable
			renderOption={renderOption}
			renderValue={renderValue as (selected: DsSelectOption) => ReactNode}
		/>
	);
}

describe('DsSelect', () => {
	it('should select options and clear value (Default story)', async () => {
		await page.render(<ControlledSelectHarness options={mockOptions} style={{ width: '200px' }} />);

		const trigger = page.getByRole('combobox');
		const firstOption = mockOptions[0];
		const secondOption = mockOptions[1];

		if (!firstOption || !secondOption) {
			throw new Error('mockOptions must have at least 2 items');
		}

		await trigger.click();

		const option1 = page.getByRole('option', { name: firstOption.label });
		await expect.element(option1).not.toHaveAttribute('data-state', 'checked');

		await option1.click();
		await expect.element(trigger).toMatchTextContent(firstOption.label);

		await trigger.click();

		const option2 = page.getByRole('option', { name: secondOption.label });
		await option2.click();
		await expect.element(trigger).toMatchTextContent(secondOption.label);

		await trigger.click();

		const updatedOption1 = page.getByRole('option', { name: firstOption.label });
		await expect.element(updatedOption1).not.toHaveAttribute('data-state', 'checked');

		const updatedOption2 = page.getByRole('option', { name: secondOption.label });
		await expect.element(updatedOption2).toHaveAttribute('data-state', 'checked');

		await trigger.click();

		const closeButton = page.getByRole('button', { name: 'Clear value' });
		await closeButton.click();

		await expect.element(trigger).toMatchTextContent(PLACEHOLDER);
	});

	it('should select options when items have icons (WithIcons story)', async () => {
		const optionsWithIcons = mockOptions.slice(0, 3).map((item) => ({
			...item,
			icon: 'nutrition' as const,
		}));

		await page.render(<ControlledSelectHarness options={optionsWithIcons} style={{ width: '200px' }} />);

		const trigger = page.getByRole('combobox');
		const firstOption = optionsWithIcons[0];
		const secondOption = optionsWithIcons[1];

		if (!firstOption || !secondOption) {
			throw new Error('options must have at least 2 items');
		}

		await trigger.click();

		const option1 = page.getByRole('option', { name: firstOption.label });
		await expect.element(option1).not.toHaveAttribute('data-state', 'checked');

		await option1.click();
		await expect.element(trigger).toMatchTextContent(firstOption.label);

		await trigger.click();

		const option2 = page.getByRole('option', { name: secondOption.label });
		await option2.click();
		await expect.element(trigger).toMatchTextContent(secondOption.label);

		await trigger.click();

		const updatedOption1 = page.getByRole('option', { name: firstOption.label });
		await expect.element(updatedOption1).not.toHaveAttribute('data-state', 'checked');

		const updatedOption2 = page.getByRole('option', { name: secondOption.label });
		await expect.element(updatedOption2).toHaveAttribute('data-state', 'checked');

		await trigger.click();

		await page.getByRole('button', { name: 'Clear value' }).click();

		await expect.element(trigger).toMatchTextContent(PLACEHOLDER);
	});

	it('should select all, expand +N chip, delete chip, and clear all (MultiSelect story)', async () => {
		await page.render(<ControlledSelectHarness options={mockOptions} multiple style={{ width: '250px' }} />);

		const trigger = page.getByRole('combobox');

		await trigger.click();

		await page.getByRole('option', { name: 'All' }).click();

		const expandChip = page.getByRole('button', { name: /^\+\d+$/ });
		await expandChip.click();

		for (const option of mockOptions) {
			const chip = page.getByRole('button', { name: exactAriaName(option.label) });
			await expect.element(chip).toBeInTheDocument();
		}

		await trigger.click();

		for (const option of mockOptions) {
			await expect.element(trigger).toMatchTextContent(option.label);
		}

		await trigger.click();

		const firstOption = mockOptions[0] as DsSelectOption;
		const firstOptionChip = page.getByRole('button', { name: exactAriaName(firstOption.label) });
		const deleteButton = firstOptionChip.getByRole('button', { name: 'Delete chip' });
		await deleteButton.click();

		await expect.element(firstOptionChip).not.toBeInTheDocument();

		await page.getByRole('button', { name: 'Clear All' }).click();

		await trigger.click();

		await expect.element(trigger).toMatchTextContent(PLACEHOLDER);
	});

	it('should filter via search, select multiple, and clear via Backspace (MultiSelectWithSearch story)', async () => {
		const options = [
			...mockOptions,
			{
				value: 'nectarine',
				label: 'Nectarine',
			},
		] satisfies DsSelectOption[];

		await page.render(<ControlledSelectHarness options={options} multiple style={{ width: '250px' }} />);

		const trigger = page.getByRole('combobox');

		await trigger.click();

		const searchInput = page.getByPlaceholder('Search');
		await expect.element(searchInput).toBeInTheDocument();

		await searchInput.fill('berry');

		await expect.element(page.getByRole('option', { name: 'Elderberry' })).toBeInTheDocument();
		await expect.element(page.getByRole('option', { name: 'Apple' })).not.toBeInTheDocument();
		await expect.element(page.getByRole('option', { name: 'Banana' })).not.toBeInTheDocument();
		await expect.element(page.getByRole('option', { name: 'Date' })).not.toBeInTheDocument();

		await searchInput.clear();

		await page.getByRole('option', { name: 'Apple' }).click();
		await page.getByRole('option', { name: 'Banana' }).click();
		await page.getByRole('option', { name: 'Cherry' }).click();

		await expect.element(trigger).toMatchTextContent('Apple');
		await expect.element(trigger).toMatchTextContent('Banana');
		await expect.element(trigger).toMatchTextContent('Cherry');

		await userEvent.keyboard('{Escape}');
		await userEvent.keyboard('{Backspace}');

		await expect.element(trigger).toMatchTextContent(PLACEHOLDER);
		await expect.element(trigger).not.toMatchTextContent('Apple');
		await expect.element(trigger).not.toMatchTextContent('Banana');
		await expect.element(trigger).not.toMatchTextContent('Cherry');
	});

	it('should select options rendered with custom markup (CustomRenderOption story)', async () => {
		await page.render(
			<ControlledSelectHarness
				options={countryOptions}
				renderOption={renderCountryOption}
				style={{ width: '250px' }}
			/>,
		);

		const trigger = page.getByRole('combobox');

		await trigger.click();

		const usOption = page.getByRole('option', { name: /United States/ });
		await expect.element(usOption).toBeInTheDocument();

		await usOption.click();
		await expect.element(trigger).toMatchTextContent('United States');

		await trigger.click();

		await page.getByRole('option', { name: /France/ }).click();
		await expect.element(trigger).toMatchTextContent('France');
	});

	it('should render selected items as chips with custom option markup (CustomRenderOptionMultiSelect story)', async () => {
		await page.render(
			<ControlledSelectHarness
				options={countryOptions}
				renderOption={renderCountryOption}
				multiple
				style={{ width: '300px' }}
			/>,
		);

		const trigger = page.getByRole('combobox');

		await trigger.click();

		await page.getByRole('option', { name: /United States/ }).click();
		await page.getByRole('option', { name: /United Kingdom/ }).click();

		await expect.element(page.getByRole('button', { name: 'United States' })).toBeInTheDocument();
		await expect.element(page.getByRole('button', { name: 'United Kingdom' })).toBeInTheDocument();
	});

	it('should filter and select custom-rendered options via search (CustomRenderOptionWithSearch story)', async () => {
		await page.render(
			<ControlledSelectHarness
				options={[...mockOptions, ...countryOptions]}
				renderOption={(option) => (
					<span className={styles.customOption}>
						<DsIcon icon="public" size="tiny" />
						{option.label}
					</span>
				)}
				style={{ width: '300px' }}
			/>,
		);

		const trigger = page.getByRole('combobox');

		await trigger.click();

		const searchInput = page.getByPlaceholder('Search');
		await searchInput.fill('United');

		await expect.element(page.getByRole('option', { name: /United States/ })).toBeInTheDocument();
		await expect.element(page.getByRole('option', { name: /United Kingdom/ })).toBeInTheDocument();
		await expect.element(page.getByRole('option', { name: /Apple/ })).not.toBeInTheDocument();
		await expect.element(page.getByRole('option', { name: /Germany/ })).not.toBeInTheDocument();

		await searchInput.clear();

		await searchInput.fill('Japan');
		await page.getByRole('option', { name: /Japan/ }).click();

		await expect.element(trigger).toMatchTextContent('Japan');
	});

	it('should render selected value with custom markup in trigger (CustomRenderValue story)', async () => {
		function CustomRenderValueHarness() {
			const [value, setValue] = useState('');

			const renderValue = (selected: DsSelectOption) => {
				const info = versionStatusMap[selected.value];

				return (
					<span className={styles.customOption}>
						{selected.label}
						{info && (
							<DsStatusBadge status={info.status} label={info.label} size="small" ghost icon="check_circle" />
						)}
					</span>
				);
			};

			return (
				<DsSelect
					options={versionOptions}
					value={value}
					onValueChange={setValue}
					renderValue={renderValue}
					clearable
					style={{ width: '250px' }}
				/>
			);
		}

		await page.render(<CustomRenderValueHarness />);

		const trigger = page.getByRole('combobox');

		await expect.element(trigger).toMatchTextContent(PLACEHOLDER);

		await trigger.click();

		await page.getByRole('option', { name: 'v0.8' }).click();

		await expect.element(trigger).toMatchTextContent('v0.8');
		await expect.element(trigger).toMatchTextContent('Live');

		await trigger.click();

		await page.getByRole('option', { name: 'v2.3' }).click();

		await expect.element(trigger).toMatchTextContent('v2.3');
		await expect.element(trigger).toMatchTextContent('Pending');
	});

	it('should render multi selection with custom value markup (CustomRenderValueMultiSelect story)', async () => {
		function CustomRenderValueMultiSelectHarness() {
			const [value, setValue] = useState<string[]>([]);

			const renderOption = (option: DsSelectOption) => (
				<span className={styles.customOption}>
					<DsTag label={option.value.toUpperCase()} size="small" />
					{option.label}
				</span>
			);

			const renderValue = (selected: DsSelectOption[]) => (
				<span className={styles.customOption}>
					{selected.map((opt) => (
						<DsTag key={opt.value} label={opt.value.toUpperCase()} size="small" />
					))}
				</span>
			);

			return (
				<DsSelect
					options={countryOptions}
					value={value}
					onValueChange={setValue}
					renderOption={renderOption}
					renderValue={renderValue}
					multiple
					clearable
					style={{ width: '300px' }}
				/>
			);
		}

		await page.render(<CustomRenderValueMultiSelectHarness />);

		const trigger = page.getByRole('combobox');

		await trigger.click();

		await page.getByRole('option', { name: /United States/ }).click();
		await page.getByRole('option', { name: /Germany/ }).click();

		await expect.element(trigger).toMatchTextContent('US');
		await expect.element(trigger).toMatchTextContent('DE');
	});

	it('should render both options and value with custom markup (CustomRenderValueAndOption story)', async () => {
		function CustomRenderValueAndOptionHarness() {
			const [value, setValue] = useState('');

			const renderOption = (option: DsSelectOption) => {
				const info = versionStatusMap[option.value];

				if (!info) {
					return option.label;
				}

				return (
					<span className={styles.customOption}>
						{option.label}
						<DsStatusBadge status={info.status} label={info.label} size="small" ghost icon="check_circle" />
					</span>
				);
			};

			const renderValue = (selected: DsSelectOption) => {
				const info = versionStatusMap[selected.value];

				return (
					<span className={styles.customOption}>
						{selected.label}
						{info && (
							<DsStatusBadge status={info.status} label={info.label} size="small" ghost icon="check_circle" />
						)}
					</span>
				);
			};

			return (
				<DsSelect
					options={versionOptions}
					value={value}
					onValueChange={setValue}
					renderOption={renderOption}
					renderValue={renderValue}
					clearable
					style={{ width: '250px' }}
				/>
			);
		}

		await page.render(<CustomRenderValueAndOptionHarness />);

		const trigger = page.getByRole('combobox');

		await expect.element(trigger).toMatchTextContent(PLACEHOLDER);

		await trigger.click();

		const v08 = page.getByRole('option', { name: /v0.8/ });
		await expect.element(v08).toMatchTextContent('Live');
		await v08.click();

		await expect.element(trigger).toMatchTextContent('v0.8');
		await expect.element(trigger).toMatchTextContent('Live');

		await trigger.click();

		const v14 = page.getByRole('option', { name: /v1.4/ });
		await expect.element(v14).toMatchTextContent('Running');
		await v14.click();

		await expect.element(trigger).toMatchTextContent('v1.4');
		await expect.element(trigger).toMatchTextContent('Running');
	});

	it('should render multi selection with both custom render fns (CustomRenderValueAndOptionMultiSelect story)', async () => {
		function CustomRenderValueAndOptionMultiSelectHarness() {
			const [value, setValue] = useState<string[]>([]);

			const renderOption = (option: DsSelectOption) => {
				const info = versionStatusMap[option.value];

				if (!info) {
					return option.label;
				}

				return (
					<span className={styles.customOption}>
						{option.label}
						<DsStatusBadge status={info.status} label={info.label} size="small" ghost icon="check_circle" />
					</span>
				);
			};

			const renderValue = (selected: DsSelectOption[]) => {
				const option = selected[0];
				const info = option ? versionStatusMap[option.value] : undefined;

				return (
					<span className={styles.customOption}>
						{option?.label}
						{info && (
							<DsStatusBadge status={info.status} label={info.label} size="small" ghost icon="check_circle" />
						)}
						{selected.length > 1 && ` +${String(selected.length - 1)}`}
					</span>
				);
			};

			return (
				<DsSelect
					options={versionOptions}
					value={value}
					onValueChange={setValue}
					renderOption={renderOption}
					renderValue={renderValue}
					multiple
					clearable
					style={{ width: '300px' }}
				/>
			);
		}

		await page.render(<CustomRenderValueAndOptionMultiSelectHarness />);

		const trigger = page.getByRole('combobox');

		await trigger.click();

		const v08 = page.getByRole('option', { name: /v0.8/ });
		await expect.element(v08).toMatchTextContent('Live');
		await v08.click();

		await expect.element(trigger).toMatchTextContent('v0.8');
		await expect.element(trigger).toMatchTextContent('Live');

		const v36 = page.getByRole('option', { name: /v3.6/ });
		await expect.element(v36).toMatchTextContent('Draft');
		await v36.click();

		await expect.element(trigger).toMatchTextContent('v0.8');
		await expect.element(trigger).toMatchTextContent('+1');
	});

	it('should clear via Backspace, Delete, and allow Space in search (KeyboardInteractions story)', async () => {
		const options = [
			...mockOptions,
			{
				value: 'nectarine',
				label: 'Nectarine',
			},
		] satisfies DsSelectOption[];

		await page.render(<ControlledSelectHarness options={options} style={{ width: '250px' }} />);

		const trigger = page.getByRole('combobox');

		await trigger.click();

		await page.getByRole('option', { name: 'Apple' }).click();
		await expect.element(trigger).toMatchTextContent('Apple');

		await userEvent.keyboard('{Escape}');
		await userEvent.keyboard('{Backspace}');

		await expect.element(trigger).toMatchTextContent(PLACEHOLDER);

		await trigger.click();

		await page.getByRole('option', { name: 'Banana' }).click();
		await expect.element(trigger).toMatchTextContent('Banana');

		await userEvent.keyboard('{Escape}');
		await userEvent.keyboard('{Delete}');

		await expect.element(trigger).toMatchTextContent(PLACEHOLDER);

		await trigger.click();

		const searchInput = page.getByPlaceholder('Search');
		await searchInput.click();

		await searchInput.fill('indian fig');

		await expect.element(searchInput).toHaveValue('indian fig');

		await expect.element(page.getByRole('option', { name: 'Indian fig' })).toBeInTheDocument();

		await searchInput.clear();
		await userEvent.keyboard('{Escape}');
	});

	it('marks the trigger as required when required is set', async () => {
		await page.render(<DsSelect options={countryOptions} value="" required />);

		await expect.element(page.getByRole('combobox')).toHaveAttribute('aria-required', 'true');
	});

	it('does not block native form submit when required and empty', async () => {
		const onSubmit = vi.fn((event: FormEvent) => event.preventDefault());

		await page.render(
			<form onSubmit={onSubmit}>
				<DsSelect options={countryOptions} value="" required />
				<button type="submit">Submit</button>
			</form>,
		);

		await page.getByRole('button', { name: 'Submit' }).click();

		expect(onSubmit).toHaveBeenCalledOnce();
	});

	describe('disabled options', () => {
		const optionsWithDisabled: DsSelectOption[] = [
			{ value: 'apple', label: 'Apple' },
			{ value: 'banana', label: 'Banana', disabled: true },
			{ value: 'cherry', label: 'Cherry' },
		];

		it('should mark a disabled option and not select it on click', async () => {
			await page.render(<ControlledSelectHarness options={optionsWithDisabled} style={{ width: '200px' }} />);

			const trigger = page.getByRole('combobox');

			await trigger.click();

			const disabledOption = page.getByRole('option', { name: 'Banana' });
			await expect.element(disabledOption).toHaveAttribute('aria-disabled', 'true');
			await expect.element(page.getByRole('option', { name: 'Apple' })).not.toHaveAttribute('aria-disabled');

			await disabledOption.click({ force: true });

			await expect.element(trigger).toMatchTextContent(PLACEHOLDER);
		});

		it('should skip a disabled option with the keyboard', async () => {
			await page.render(<ControlledSelectHarness options={optionsWithDisabled} style={{ width: '200px' }} />);

			const trigger = page.getByRole('combobox');

			await trigger.click();
			await userEvent.keyboard('{Home}');
			await expect.element(page.getByRole('option', { name: 'Apple' })).toHaveAttribute('data-highlighted');

			await userEvent.keyboard('{ArrowDown}');
			await expect.element(page.getByRole('option', { name: 'Cherry' })).toHaveAttribute('data-highlighted');

			await userEvent.keyboard('{Enter}');
			await expect.element(trigger).toMatchTextContent('Cherry');
		});

		it('should leave disabled options out of "All" in multi select mode', async () => {
			const onValueChange = vi.fn();

			await page.render(
				<DsSelect options={optionsWithDisabled} value={[]} onValueChange={onValueChange} multiple />,
			);

			await page.getByRole('combobox').click();
			await page.getByRole('option', { name: 'All' }).click();

			expect(onValueChange).toHaveBeenLastCalledWith(['apple', 'cherry']);
		});

		it('should keep a selected disabled option when "All" is toggled in multi select mode', async () => {
			const onValueChange = vi.fn();

			const { rerender } = await page.render(
				<DsSelect options={optionsWithDisabled} value={['banana']} onValueChange={onValueChange} multiple />,
			);

			await page.getByRole('combobox').click();
			await page.getByRole('option', { name: 'All' }).click();

			expect(onValueChange).toHaveBeenLastCalledWith(['banana', 'apple', 'cherry']);

			await rerender(
				<DsSelect
					options={optionsWithDisabled}
					value={['banana', 'apple', 'cherry']}
					onValueChange={onValueChange}
					multiple
				/>,
			);

			await page.getByRole('option', { name: 'All' }).click();

			expect(onValueChange).toHaveBeenLastCalledWith(['banana']);
		});

		it('should keep a selected disabled option on "Clear All" and give its chip no delete button', async () => {
			const onValueChange = vi.fn();

			await page.render(
				<DsSelect
					options={optionsWithDisabled}
					value={['banana', 'apple']}
					onValueChange={onValueChange}
					multiple
				/>,
			);

			await page.getByRole('combobox').click();

			const enabledChip = page.getByRole('button', { name: exactAriaName('Apple') });
			await expect.element(enabledChip.getByRole('button', { name: 'Delete chip' })).toBeInTheDocument();
			await expect
				.element(page.getByRole('button', { name: exactAriaName('Banana') }))
				.not.toBeInTheDocument();
			expect(page.getByRole('button', { name: 'Delete chip' }).elements()).toHaveLength(1);

			await page.getByRole('button', { name: 'Clear All' }).click();

			expect(onValueChange).toHaveBeenLastCalledWith(['banana']);
		});

		it('should keep a selected disabled option and skip onClear when cleared with Backspace', async () => {
			const onValueChange = vi.fn();
			const onClear = vi.fn();

			await page.render(
				<DsSelect
					options={optionsWithDisabled}
					value={['banana', 'apple']}
					onValueChange={onValueChange}
					onClear={onClear}
					multiple
					clearable
				/>,
			);

			(page.getByRole('combobox').element() as HTMLElement).focus();
			await userEvent.keyboard('{Backspace}');

			expect(onValueChange).toHaveBeenLastCalledWith(['banana']);
			expect(onClear).not.toHaveBeenCalled();
		});

		it('should keep a selected disabled option and skip onClear when cleared with the clear button', async () => {
			const onValueChange = vi.fn();
			const onClear = vi.fn();

			await page.render(
				<DsSelect
					options={optionsWithDisabled}
					value={['banana', 'apple']}
					onValueChange={onValueChange}
					onClear={onClear}
					multiple
					clearable
				/>,
			);

			await page.getByRole('combobox').hover();
			await page.getByRole('button', { name: 'Clear value' }).click();

			expect(onValueChange).toHaveBeenLastCalledWith(['banana']);
			expect(onClear).not.toHaveBeenCalled();
		});

		it('should clear a selected disabled option and call onClear in single select mode', async () => {
			const onValueChange = vi.fn();
			const onClear = vi.fn();

			await page.render(
				<DsSelect
					options={optionsWithDisabled}
					value="banana"
					onValueChange={onValueChange}
					onClear={onClear}
					clearable
				/>,
			);

			(page.getByRole('combobox').element() as HTMLElement).focus();
			await userEvent.keyboard('{Backspace}');

			expect(onValueChange).toHaveBeenLastCalledWith('');
			expect(onClear).toHaveBeenCalledTimes(1);

			await page.getByRole('combobox').hover();
			await page.getByRole('button', { name: 'Clear value' }).click();

			expect(onClear).toHaveBeenCalledTimes(2);
		});

		it('should hide "Clear All" when only disabled options are selected', async () => {
			await page.render(<DsSelect options={optionsWithDisabled} value={['banana']} multiple />);

			await page.getByRole('combobox').click();

			await expect.element(page.getByRole('option', { name: 'Banana' })).toBeInTheDocument();
			await expect.element(page.getByRole('button', { name: 'Clear All' })).not.toBeInTheDocument();
		});

		it('should not clear on Backspace when only disabled options are selected', async () => {
			const onValueChange = vi.fn();
			const onClear = vi.fn();

			await page.render(
				<DsSelect
					options={optionsWithDisabled}
					value={['banana']}
					onValueChange={onValueChange}
					onClear={onClear}
					multiple
					clearable
				/>,
			);

			(page.getByRole('combobox').element() as HTMLElement).focus();
			await userEvent.keyboard('{Backspace}');

			expect(onValueChange).not.toHaveBeenCalled();
			expect(onClear).not.toHaveBeenCalled();
		});

		it('should hide the clear button when only disabled options are selected', async () => {
			await page.render(
				<DsSelect options={optionsWithDisabled} value={['banana']} onClear={vi.fn()} multiple clearable />,
			);

			await page.getByRole('combobox').hover();

			await expect.element(page.getByRole('combobox')).toBeInTheDocument();
			await expect.element(page.getByRole('button', { name: 'Clear value' })).not.toBeInTheDocument();
		});

		it('should not change the value on Enter when a selected disabled option is highlighted on open', async () => {
			const onValueChange = vi.fn();

			await page.render(
				<DsSelect options={optionsWithDisabled} value={['banana']} onValueChange={onValueChange} multiple />,
			);

			await page.getByRole('combobox').click();

			const disabledOption = page.getByRole('option', { name: 'Banana' });
			await expect.element(disabledOption).toHaveAttribute('data-highlighted');

			await userEvent.keyboard('{Enter}');

			expect(onValueChange).not.toHaveBeenCalled();
		});

		it('should not give a highlighted disabled option the hover background', async () => {
			await page.render(<DsSelect options={optionsWithDisabled} value={['banana']} multiple />);

			await page.getByRole('combobox').click();

			const disabledOption = page.getByRole('option', { name: 'Banana' });
			await expect.element(disabledOption).toHaveAttribute('data-highlighted');

			expect(getComputedStyle(disabledOption.element()).backgroundColor).toBe('rgba(0, 0, 0, 0)');
		});

		it('should disable "All" when every option is disabled', async () => {
			await page.render(
				<DsSelect
					options={[
						{ value: 'apple', label: 'Apple', disabled: true },
						{ value: 'banana', label: 'Banana', disabled: true },
					]}
					value={[]}
					multiple
				/>,
			);

			await page.getByRole('combobox').click();

			const selectAll = page.getByRole('option', { name: 'All' });
			await expect.element(selectAll).toHaveAttribute('aria-disabled', 'true');
			await expect.element(selectAll.getByRole('checkbox')).toBeDisabled();
		});
	});

	// DsModal aria-hides everything outside itself each time it opens, so a listbox
	// still mounted in <body> from an earlier open would become unreachable by role.
	it('should keep options reachable by role after a DsModal is closed and reopened', async () => {
		const ModalHarness = () => {
			const [open, setOpen] = useState(true);

			return (
				<>
					<button type="button" onClick={() => setOpen(true)}>
						Open modal
					</button>
					<DsModal open={open} onOpenChange={setOpen}>
						<DsModal.Body>
							<ControlledSelectHarness options={countryOptions} />
							<button type="button" onClick={() => setOpen(false)}>
								Close modal
							</button>
						</DsModal.Body>
					</DsModal>
				</>
			);
		};

		await page.render(<ModalHarness />);

		await page.getByRole('combobox').click();
		await page.getByRole('option', { name: 'Germany' }).click();

		await page.getByRole('button', { name: 'Close modal' }).click();
		await expect.element(page.getByRole('dialog')).not.toBeInTheDocument();
		await page.getByRole('button', { name: 'Open modal' }).click();

		await page.getByRole('combobox').click();
		await page.getByRole('option', { name: 'Japan' }).click();

		await expect.element(page.getByRole('combobox')).toMatchTextContent('Japan');
	});

	describe('search input in a scrolled list', () => {
		const workflowOptions = Array.from({ length: 30 }, (_, i) => ({
			value: `workflow-${String(i + 1)}`,
			label: `Workflow ${String(i + 1)}`,
		})) satisfies DsSelectOption[];

		// Hit-tests the top and bottom edges, so an element scrolled out of the menu or covered by another one fails.
		const isUnobstructed = (locator: Locator) => {
			const element = locator.element();
			const { left, right, top, bottom } = element.getBoundingClientRect();
			const x = (left + right) / 2;

			return [top + 1, bottom - 1].every((y) => element.contains(document.elementFromPoint(x, y)));
		};

		const expectSearchVisibleWithOptionScrolledIntoView = async (optionName: string) => {
			await expect.poll(() => isUnobstructed(page.getByRole('option', { name: optionName }))).toBe(true);
			await expect.element(page.getByPlaceholder('Search')).toHaveFocus();
			expect(isUnobstructed(page.getByPlaceholder('Search'))).toBe(true);
		};

		const expectListboxToOwnOnlyOptions = () => {
			const listbox = page.getByRole('listbox').element();

			expect([...listbox.children].map((child) => child.getAttribute('role'))).toEqual(
				Array.from(listbox.children, () => 'option'),
			);
		};

		it('should keep the search input outside the listbox', async () => {
			await page.render(<ControlledSelectHarness options={workflowOptions} style={{ width: '250px' }} />);

			await page.getByRole('combobox').click();

			const searchInput = page.getByPlaceholder('Search');
			await expect.element(searchInput).toBeVisible();

			expect(page.getByRole('listbox').element().contains(searchInput.element())).toBe(false);
			expectListboxToOwnOnlyOptions();
		});

		it('should keep the selected chips outside the listbox in multi select mode', async () => {
			await page.render(
				<ControlledSelectHarness options={workflowOptions} multiple style={{ width: '250px' }} />,
			);

			await page.getByRole('combobox').click();
			await page.getByRole('option', { name: exactAriaName('Workflow 1') }).click();

			const clearAll = page.getByRole('button', { name: 'Clear All' });
			await expect.element(clearAll).toBeVisible();

			expect(page.getByRole('listbox').element().contains(clearAll.element())).toBe(false);
			expectListboxToOwnOnlyOptions();
		});

		const expectFocusToAnnounceHighlightedOption = async () => {
			await expect.poll(() => document.querySelector('[role="option"][data-highlighted]')).not.toBeNull();

			const highlightedId = document.querySelector('[role="option"][data-highlighted]')?.id;
			expect(document.activeElement?.getAttribute('aria-activedescendant')).toBe(highlightedId);
		};

		it('should announce the highlighted option from the focused element without search', async () => {
			await page.render(<ControlledSelectHarness options={countryOptions} style={{ width: '250px' }} />);

			await page.getByRole('combobox').click();
			await expect.element(page.getByRole('listbox')).toHaveFocus();
			await userEvent.keyboard('{ArrowDown}');

			await expectFocusToAnnounceHighlightedOption();
		});

		it('should announce the highlighted option from the search input', async () => {
			await page.render(<ControlledSelectHarness options={workflowOptions} style={{ width: '250px' }} />);

			await page.getByRole('combobox').click();
			await expect.element(page.getByPlaceholder('Search')).toHaveFocus();
			await userEvent.keyboard('{ArrowDown}');

			await expectFocusToAnnounceHighlightedOption();
			expect(page.getByPlaceholder('Search').element().getAttribute('aria-controls')).toBe(
				page.getByRole('listbox').element().id,
			);
		});

		it('should announce the highlighted option when reopening a multi select with chips', async () => {
			await page.render(
				<ControlledSelectHarness options={countryOptions} multiple style={{ width: '250px' }} />,
			);

			const trigger = page.getByRole('combobox');

			await trigger.click();
			await page.getByRole('option', { name: 'Japan' }).click();
			await userEvent.keyboard('{Escape}');

			await trigger.click();
			await expect.element(page.getByRole('button', { name: 'Clear All' })).toBeVisible();
			await userEvent.keyboard('{ArrowDown}');

			await expectFocusToAnnounceHighlightedOption();
		});

		it('should keep the search input visible on first open and on reopen with the selected option scrolled into view', async () => {
			await page.render(
				<ControlledSelectHarness
					options={workflowOptions}
					initialValue="workflow-28"
					style={{ width: '250px' }}
				/>,
			);

			const trigger = page.getByRole('combobox');

			await trigger.click();
			await expectSearchVisibleWithOptionScrolledIntoView('Workflow 28');

			await page.getByRole('option', { name: 'Workflow 29' }).click();
			await expect.element(trigger).toMatchTextContent('Workflow 29');

			await trigger.click();
			await expectSearchVisibleWithOptionScrolledIntoView('Workflow 29');
		});

		it('should navigate and select only the options matching the search', async () => {
			await page.render(<ControlledSelectHarness options={workflowOptions} style={{ width: '250px' }} />);

			const trigger = page.getByRole('combobox');

			await trigger.click();
			await userEvent.type(page.getByPlaceholder('Search'), 'Workflow 2');

			await userEvent.keyboard('{End}');
			// Focus stays in the search input, so the highlight is checked through `data-highlighted`.
			await expect
				.element(page.getByRole('option', { name: 'Workflow 29' }))
				.toHaveAttribute('data-highlighted');

			await userEvent.keyboard('{Home}');
			await expect
				.element(page.getByRole('option', { name: exactAriaName('Workflow 2') }))
				.toHaveAttribute('data-highlighted');

			// Workflow 3 to Workflow 19 are hidden, so the arrows jump straight between 2 and 20.
			await userEvent.keyboard('{ArrowDown}');
			await expect
				.element(page.getByRole('option', { name: 'Workflow 20' }))
				.toHaveAttribute('data-highlighted');

			await userEvent.keyboard('{ArrowUp}');
			await expect
				.element(page.getByRole('option', { name: exactAriaName('Workflow 2') }))
				.toHaveAttribute('data-highlighted');

			await userEvent.clear(page.getByPlaceholder('Search'));
			await userEvent.type(page.getByPlaceholder('Search'), 'Workflow 27');
			await userEvent.keyboard('{ArrowDown}{Enter}');

			await expect.element(trigger).toMatchTextContent('Workflow 27');
		});

		it('should start from the first match when the search hides the highlighted option', async () => {
			await page.render(<ControlledSelectHarness options={workflowOptions} style={{ width: '250px' }} />);

			const trigger = page.getByRole('combobox');

			await trigger.click();
			await userEvent.keyboard('{End}');
			await userEvent.type(page.getByPlaceholder('Search'), 'Workflow 1');
			await userEvent.keyboard('{ArrowDown}{Enter}');

			await expect.element(trigger).toMatchTextContent(/Workflow 1(?!\d)/);
		});

		it('should not select anything on Enter when the search has no matches', async () => {
			await page.render(<ControlledSelectHarness options={workflowOptions} style={{ width: '250px' }} />);

			const trigger = page.getByRole('combobox');

			await trigger.click();
			await userEvent.type(page.getByPlaceholder('Search'), 'no such workflow');
			await userEvent.keyboard('{ArrowDown}{Enter}');

			await expect.element(trigger).toMatchTextContent(PLACEHOLDER);
		});

		it('should keep keyboard-highlighted options clear of the search input', async () => {
			await page.render(
				<ControlledSelectHarness
					options={workflowOptions}
					initialValue="workflow-28"
					style={{ width: '250px' }}
				/>,
			);

			const trigger = page.getByRole('combobox');

			await trigger.click();
			await expectSearchVisibleWithOptionScrolledIntoView('Workflow 28');

			await userEvent.keyboard('{Home}');

			const firstOption = page.getByRole('option', { name: exactAriaName('Workflow 1') });
			await expect.poll(() => isUnobstructed(firstOption)).toBe(true);
			expect(isUnobstructed(page.getByPlaceholder('Search'))).toBe(true);

			await userEvent.keyboard('{Enter}');
			await expect.element(trigger).toMatchTextContent(/Workflow 1(?!\d)/);
		});
	});
});
