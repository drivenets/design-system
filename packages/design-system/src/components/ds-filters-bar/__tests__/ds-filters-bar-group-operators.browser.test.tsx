import { describe, expect, it, vi } from 'vitest';
import { page } from 'vitest/browser';
import { DsFiltersBar } from '../index';
import type { DsFilterDocument, DsFilterGroupField, DsFiltersBarProps } from '../ds-filters-bar.types';

const WORKFLOWS: DsFilterGroupField = {
	type: 'group',
	id: 'workflows',
	label: 'Embedded workflows',
	parts: [
		{
			id: 'depth',
			label: 'Depth',
			type: 'single-select',
			required: true,
			defaultValue: 'direct',
			options: [
				{ value: 'direct', label: 'Direct' },
				{ value: 'all', label: 'All levels' },
			],
		},
		{
			id: 'category',
			label: 'Category',
			type: 'enum',
			operators: ['=', '!='],
			options: [
				{ value: 'network', label: 'Network' },
				{ value: 'storage', label: 'Storage' },
			],
		},
		{ id: 'name', label: 'Workflow name', type: 'text', operators: ['=', '!=', '~', '!~'] },
	],
};

const Harness = (props: Partial<DsFiltersBarProps>) => (
	<DsFiltersBar fields={[WORKFLOWS]} defaultExpanded defaultView="filters" {...props} />
);

const button = (name: string) => page.getByRole('button', { name, exact: true });
const chip = () => page.getByRole('button', { name: /^Embedded workflows / });
const operatorSelect = (partLabel: string) =>
	page.getByRole('combobox', { name: `${partLabel} operator`, exact: true });
const option = (name: string) => page.getByRole('option', { name, exact: true });
const nameInput = () => page.getByRole('textbox', { name: 'Workflow name', exact: true });

const pickOperator = async (partLabel: string, optionName: string) => {
	await operatorSelect(partLabel).click();
	await option(optionName).click();
};

const lastDocument = (onValueChange: ReturnType<typeof vi.fn>) =>
	onValueChange.mock.lastCall?.[0] as DsFilterDocument | undefined;

describe('DsFiltersBar group part operators', () => {
	it('picks a part operator in the filters dialog and shows it in the chip', async () => {
		const onValueChange = vi.fn();
		await page.render(<Harness onValueChange={onValueChange} />);

		await button('Add filter').click();
		await expect.element(page.getByRole('dialog', { name: 'Filters' })).toBeVisible();
		await expect.element(operatorSelect('Depth')).not.toBeInTheDocument();

		await pickOperator('Workflow name', 'does not contain');
		await nameInput().fill('audit');
		await pickOperator('Category', '≠ (is not)');
		await page.getByRole('checkbox', { name: 'Storage', exact: true }).click();
		await button('Save filters').click();

		expect(lastDocument(onValueChange)?.conditions).toEqual([
			expect.objectContaining({
				value: {
					depth: { operator: '=', value: 'direct' },
					category: { operator: '!=', value: ['storage'] },
					name: { operator: '!~', value: 'audit' },
				},
			}),
		]);
		await expect
			.element(chip())
			.toHaveAccessibleName(
				'Embedded workflows Depth = Direct, Category ≠ Storage, Workflow name does not contain audit',
			);
	});

	it('keeps an operator picked before the value', async () => {
		const onValueChange = vi.fn();
		await page.render(<Harness onValueChange={onValueChange} />);

		await button('Add filter').click();
		await pickOperator('Workflow name', 'contains');

		await nameInput().fill('backup');
		await button('Save filters').click();

		expect(lastDocument(onValueChange)?.conditions).toEqual([
			expect.objectContaining({
				value: { depth: { operator: '=', value: 'direct' }, name: { operator: '~', value: 'backup' } },
			}),
		]);
	});

	it('picks a part operator in the query builder and shows it in the box and the chip', async () => {
		const onValueChange = vi.fn();
		await page.render(<Harness defaultView="builder" onValueChange={onValueChange} />);

		await button('Add filter').click();
		await button('Embedded workflows').click();
		await expect.element(button('Depth: Direct')).toBeVisible();
		await expect.element(operatorSelect('Depth')).not.toBeInTheDocument();

		await button('Add Workflow name').click();
		await pickOperator('Workflow name', 'contains');
		await nameInput().fill('backup');

		await expect.element(button('Workflow name contains backup')).toBeVisible();

		await button('Confirm').click();

		expect(lastDocument(onValueChange)?.conditions).toEqual([
			expect.objectContaining({
				value: { depth: { operator: '=', value: 'direct' }, name: { operator: '~', value: 'backup' } },
			}),
		]);
		await expect
			.element(chip())
			.toHaveAccessibleName('Embedded workflows Depth = Direct, Workflow name contains backup');
	});

	it.each([
		['filters dialog', 'filters' as const],
		['query builder', 'builder' as const],
	])('opens a part with its stored operator in the %s', async (_name, view) => {
		await page.render(
			<Harness
				defaultView={view}
				defaultValue={{
					conditions: [
						{
							kind: 'field',
							id: 'workflows-1',
							field: 'workflows',
							operator: '=',
							value: {
								depth: { operator: '=', value: 'direct' },
								name: { operator: '!~', value: 'audit' },
							},
						},
					],
				}}
			/>,
		);

		await chip().getByText('Embedded workflows', { exact: true }).click();

		if (view === 'builder') {
			await button('Workflow name does not contain audit').click();
		}

		const dialog = page.getByRole('dialog', { name: view === 'builder' ? 'Query builder' : 'Filters' });

		await expect.element(dialog.getByText('does not contain', { exact: true }).first()).toBeVisible();
		await expect.element(nameInput()).toHaveValue('audit');
	});
});
