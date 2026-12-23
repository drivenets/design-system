import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import DsCodeChip from '../ds-code-chip';
import type { CodeChipType } from '../ds-code-chip.types';

const toggleButton = (name: string) => page.getByRole('button', { name, exact: true });

const toggleOpacity = (name: string) =>
	getComputedStyle(toggleButton(name).element().parentElement as HTMLElement).opacity;

const openMenuWithPointer = async (value: string, name: string) => {
	await page.getByText(value, { exact: true }).hover();
	await toggleButton(name).click();
};

describe('DsCodeChip', () => {
	describe('static', () => {
		it('renders the value as stored and marks the type for styling', async () => {
			await page.render(
				<>
					<DsCodeChip value="{{order.id}}" />
					<DsCodeChip value="\{{vendor}}" type="literal" />
				</>,
			);

			await expect
				.element(page.getByText('{{order.id}}', { exact: true }).element().parentElement)
				.toHaveAttribute('data-type', 'variable');
			await expect
				.element(page.getByText('\\{{vendor}}', { exact: true }).element().parentElement)
				.toHaveAttribute('data-type', 'literal');
		});

		it('has no button and exposes the type name as text', async () => {
			await page.render(
				<>
					<DsCodeChip value="{{order.id}}" />
					<DsCodeChip value="\{{vendor}}" type="literal" />
				</>,
			);

			expect(page.getByRole('button').elements()).toHaveLength(0);
			await expect.element(page.getByText('{{order.id}}, variable')).toBeInTheDocument();
			await expect.element(page.getByText('\\{{vendor}}, literal')).toBeInTheDocument();
		});

		it('shows the variable hint in a tooltip on hover', async () => {
			await page.render(<DsCodeChip value="{{order.id}}" />);

			await page.getByText('{{order.id}}', { exact: true }).hover();

			await expect.element(page.getByRole('tooltip')).toHaveTextContent('Resolved at runtime');
		});

		it('shows the literal hint in a tooltip on hover', async () => {
			await page.render(<DsCodeChip value="\{{vendor}}" type="literal" />);

			await page.getByText('\\{{vendor}}', { exact: true }).hover();

			await expect.element(page.getByRole('tooltip')).toHaveTextContent('Passed unchanged');
		});

		it('forwards ref, className and style to the chip element', async () => {
			const ref = vi.fn();
			await page.render(
				<DsCodeChip ref={ref} className="custom" style={{ marginInlineStart: 4 }} value="{{x}}" />,
			);

			const chip = page.getByText('{{x}}', { exact: true }).element().parentElement;

			expect(ref).toHaveBeenCalledWith(chip);
			await expect.element(chip).toHaveClass('custom');
			await expect.element(chip).toHaveStyle({ marginInlineStart: '4px' });
		});
	});

	describe('with onTypeChange', () => {
		it('names the button with the value and the type', async () => {
			await page.render(
				<>
					<DsCodeChip value="{{order.id}}" onTypeChange={vi.fn()} />
					<DsCodeChip value="\{{vendor}}" type="literal" onTypeChange={vi.fn()} />
				</>,
			);

			await expect.element(toggleButton('{{order.id}}, variable')).toBeInTheDocument();
			await expect.element(toggleButton('\\{{vendor}}, literal')).toBeInTheDocument();
		});

		it('describes the button with the type hint', async () => {
			await page.render(
				<>
					<DsCodeChip value="{{order.id}}" onTypeChange={vi.fn()} />
					<DsCodeChip value="\{{vendor}}" type="literal" onTypeChange={vi.fn()} />
				</>,
			);

			await expect
				.element(toggleButton('{{order.id}}, variable'))
				.toHaveAccessibleDescription('Resolved at runtime');
			await expect
				.element(toggleButton('\\{{vendor}}, literal'))
				.toHaveAccessibleDescription('Passed unchanged');
		});

		it('keeps the button hidden until the chip is hovered', async () => {
			await page.render(<DsCodeChip value="{{order.id}}" onTypeChange={vi.fn()} />);

			expect(toggleOpacity('{{order.id}}, variable')).toBe('0');

			await page.getByText('{{order.id}}', { exact: true }).hover();

			await expect.poll(() => toggleOpacity('{{order.id}}, variable')).toBe('1');
		});

		it('focuses the button with Tab and shows it', async () => {
			await page.render(<DsCodeChip value="{{order.id}}" onTypeChange={vi.fn()} />);

			await userEvent.keyboard('{Tab}');

			await expect.element(toggleButton('{{order.id}}, variable')).toHaveFocus();
			await expect.poll(() => toggleOpacity('{{order.id}}, variable')).toBe('1');
		});

		it.each(['{Enter}', ' '])('opens the menu with the "%s" key', async (key) => {
			await page.render(<DsCodeChip value="{{order.id}}" onTypeChange={vi.fn()} />);

			await userEvent.keyboard('{Tab}');
			await userEvent.keyboard(key);

			await expect.element(page.getByRole('menuitem', { name: /Resolve as variable/ })).toBeVisible();
			await expect.element(page.getByRole('menuitem', { name: /Pass as-is/ })).toBeVisible();
		});

		it('opens the menu below the chip and forwards ref to the chip element', async () => {
			const ref = vi.fn();
			await page.render(<DsCodeChip ref={ref} value="{{order.id}}" onTypeChange={vi.fn()} />);

			const chip = page.getByText('{{order.id}}', { exact: true }).element().parentElement as HTMLElement;
			expect(ref).toHaveBeenLastCalledWith(chip);

			await openMenuWithPointer('{{order.id}}', '{{order.id}}, variable');
			await expect.element(page.getByRole('menu')).toBeVisible();

			const menuTop = page.getByRole('menu').element().getBoundingClientRect().top;
			expect(menuTop).toBeGreaterThanOrEqual(chip.getBoundingClientRect().bottom);
		});

		it('calls onTypeChange with the other type when it is picked', async () => {
			const onTypeChange = vi.fn();
			await page.render(<DsCodeChip value="{{order.id}}" onTypeChange={onTypeChange} />);

			await openMenuWithPointer('{{order.id}}', '{{order.id}}, variable');
			await page.getByRole('menuitem', { name: /Pass as-is/ }).click();

			expect(onTypeChange).toHaveBeenCalledExactlyOnceWith('literal');
			await expect.element(page.getByRole('menuitem')).not.toBeInTheDocument();
		});

		it('does not call onTypeChange when the current type is picked', async () => {
			const onTypeChange = vi.fn();
			await page.render(<DsCodeChip value="\{{vendor}}" type="literal" onTypeChange={onTypeChange} />);

			await openMenuWithPointer('\\{{vendor}}', '\\{{vendor}}, literal');
			await page.getByRole('menuitem', { name: /Pass as-is/ }).click();

			await expect.element(page.getByRole('menuitem')).not.toBeInTheDocument();
			expect(onTypeChange).not.toHaveBeenCalled();
		});

		it('picks an option with the keyboard and follows the controlled type', async () => {
			const Controlled = () => {
				const [type, setType] = useState<CodeChipType>('variable');

				return <DsCodeChip value="{{order.id}}" type={type} onTypeChange={setType} />;
			};
			await page.render(<Controlled />);

			await userEvent.keyboard('{Tab}');
			await userEvent.keyboard('{Enter}');
			await expect.element(page.getByRole('menuitem', { name: /Pass as-is/ })).toBeVisible();
			await userEvent.keyboard('{ArrowDown}');
			await userEvent.keyboard('{ArrowDown}');
			await userEvent.keyboard('{Enter}');

			await expect.element(toggleButton('{{order.id}}, literal')).toHaveFocus();
		});

		it('leaves a click on the chip text to the parent and keeps the menu closed', async () => {
			const onParentClick = vi.fn();
			await page.render(
				// eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions -- stands in for a field that opens on click
				<div onClick={onParentClick}>
					<DsCodeChip value="{{order.id}}" onTypeChange={vi.fn()} />
				</div>,
			);

			await page.getByText('{{order.id}}', { exact: true }).click();

			expect(onParentClick).toHaveBeenCalledOnce();
			await expect.element(page.getByRole('menuitem')).not.toBeInTheDocument();
		});

		it('keeps clicks on the button and the menu away from the parent', async () => {
			const onParentClick = vi.fn();
			await page.render(
				// eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions -- stands in for a field that opens on click
				<div onClick={onParentClick}>
					<DsCodeChip value="{{order.id}}" onTypeChange={vi.fn()} />
				</div>,
			);

			await openMenuWithPointer('{{order.id}}', '{{order.id}}, variable');
			await page.getByRole('menuitem', { name: /Pass as-is/ }).click();

			expect(onParentClick).not.toHaveBeenCalled();
		});

		it('shows the type hint on hover and hides it while the menu is open', async () => {
			await page.render(<DsCodeChip value="\{{vendor}}" type="literal" onTypeChange={vi.fn()} />);

			await page.getByText('\\{{vendor}}', { exact: true }).hover();
			await expect.element(page.getByRole('tooltip')).toHaveTextContent('Passed unchanged');

			await toggleButton('\\{{vendor}}, literal').click();

			await expect.element(page.getByRole('menuitem', { name: /Pass as-is/ })).toBeVisible();
			await expect.element(page.getByRole('tooltip')).not.toBeInTheDocument();
		});

		it('uses the locale strings for the name, the tooltip and the menu', async () => {
			await page.render(
				<DsCodeChip
					value="{{order.id}}"
					locale={{
						variableLabel: 'workflow variable',
						variableTooltip: 'Resolved by the workflow',
						variableOption: 'Use the workflow value',
						variableOptionDescription: 'Replaced at runtime',
						literalOption: 'Send as written',
						literalOptionDescription: 'Left unchanged',
					}}
					onTypeChange={vi.fn()}
				/>,
			);

			await page.getByText('{{order.id}}', { exact: true }).hover();
			await expect.element(page.getByRole('tooltip')).toHaveTextContent('Resolved by the workflow');

			await toggleButton('{{order.id}}, workflow variable').click();

			await expect
				.element(page.getByRole('menuitem', { name: 'Use the workflow value Replaced at runtime' }))
				.toBeVisible();
			await expect
				.element(page.getByRole('menuitem', { name: 'Send as written Left unchanged' }))
				.toBeVisible();
		});
	});
});
