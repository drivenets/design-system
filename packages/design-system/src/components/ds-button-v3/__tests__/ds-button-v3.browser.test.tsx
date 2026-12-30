import { createRef, type FormEvent } from 'react';
import { describe, expect, it, onTestFinished, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { buttonV3Colors, buttonV3Sizes, buttonV3Variants, DsButtonV3 } from '../index';
import { DsDropdownMenu } from '../../ds-dropdown-menu';
import { DsPopover } from '../../ds-popover';
import { DsTooltip } from '../../ds-tooltip';

describe('DsButtonV3', () => {
	it('calls onClick when clicked', async () => {
		const onClick = vi.fn();

		await page.render(<DsButtonV3 onClick={onClick}>Click me</DsButtonV3>);

		await page.getByRole('button', { name: 'Click me' }).click();

		expect(onClick).toHaveBeenCalled();
	});

	it('does not call onClick when disabled', async () => {
		const onClick = vi.fn();

		await page.render(
			<DsButtonV3 onClick={onClick} disabled>
				Click me
			</DsButtonV3>,
		);

		const button = page.getByRole('button', { name: 'Click me', disabled: true });

		await button.click({ force: true });

		expect(onClick).not.toHaveBeenCalled();
		await expect.element(button).toBeDisabled();
	});

	it('applies selected state', async () => {
		await page.render(<DsButtonV3 selected>Label</DsButtonV3>);

		const button = page.getByRole('button', { name: 'Label' });

		await expect.element(button).toHaveAttribute('data-selected', 'true');
	});

	it('applies data-high-emphasis when highEmphasis is set', async () => {
		await page.render(<DsButtonV3 highEmphasis>Label</DsButtonV3>);

		const button = page.getByRole('button', { name: 'Label' });

		await expect.element(button).toHaveAttribute('data-high-emphasis', 'true');
	});

	it('omits data-high-emphasis by default', async () => {
		await page.render(<DsButtonV3>Label</DsButtonV3>);

		const button = page.getByRole('button', { name: 'Label' });

		await expect.element(button).not.toHaveAttribute('data-high-emphasis');
	});

	it('sets data-color for error palette', async () => {
		await page.render(<DsButtonV3 color="error">Delete</DsButtonV3>);

		const button = page.getByRole('button', { name: 'Delete' });

		await expect.element(button).toHaveAttribute('data-color', 'error');
	});

	it('applies iconOnly layout when icon is set without children', async () => {
		await page.render(<DsButtonV3 icon="check_circle" aria-label="Confirm" />);

		const button = page.getByRole('button', { name: 'Confirm' });

		await expect.element(button).toHaveAttribute('data-icon-only', 'true');
	});

	it('does not apply iconOnly layout when icon is set with children', async () => {
		await page.render(<DsButtonV3 icon="check_circle">Save</DsButtonV3>);

		const button = page.getByRole('button', { name: 'Save' });

		await expect.element(button).not.toHaveAttribute('data-icon-only');
	});

	it('renders native submit button type', async () => {
		await page.render(<DsButtonV3 type="submit">Send</DsButtonV3>);

		const button = page.getByRole('button', { name: 'Send' });

		await expect.element(button).toHaveAttribute('type', 'submit');
	});

	it('merges className', async () => {
		await page.render(<DsButtonV3 className="extra">X</DsButtonV3>);

		await expect.element(page.getByRole('button', { name: 'X' })).toHaveClass('extra');
	});

	it('sets aria-busy and data-loading when loading', async () => {
		await page.render(<DsButtonV3 loading>Save</DsButtonV3>);

		const button = page.getByRole('button', { name: 'Save' });

		await expect.element(button).toHaveAttribute('aria-busy', 'true');
		await expect.element(button).toHaveAttribute('data-loading', '');
	});

	it('renders spinner instead of icon when loading', async () => {
		await page.render(<DsButtonV3 loading icon="check_circle" aria-label="Saving" />);

		const button = page.getByRole('button', { name: 'Saving' });

		await expect.element(button).toHaveAttribute('aria-busy', 'true');

		const el = button.element();
		expect(el.querySelector('svg')).toBeTruthy();
		expect(el.querySelector('[aria-hidden]')).toBeNull();
	});

	it('does not call onClick when loading', async () => {
		const onClick = vi.fn();

		await page.render(
			<DsButtonV3 loading onClick={onClick}>
				Save
			</DsButtonV3>,
		);

		await page.getByRole('button', { name: 'Save' }).click({ force: true });

		expect(onClick).not.toHaveBeenCalled();
	});

	it('sets data-variant for each variant', async () => {
		for (const variant of ['primary', 'primary-subtle', 'secondary', 'tertiary'] as const) {
			await page.render(
				<DsButtonV3 variant={variant} aria-label={variant}>
					Label
				</DsButtonV3>,
			);

			await expect
				.element(page.getByRole('button', { name: variant }))
				.toHaveAttribute('data-variant', variant);
		}
	});

	it('applies default props when none are specified', async () => {
		await page.render(<DsButtonV3>Default</DsButtonV3>);

		const button = page.getByRole('button', { name: 'Default' });

		await expect.element(button).toHaveAttribute('data-color', 'default');
		await expect.element(button).toHaveAttribute('data-variant', 'primary');
		await expect.element(button).toHaveAttribute('data-size', 'medium');
	});

	it('forwards ref to the button element', async () => {
		const ref = createRef<HTMLButtonElement>();

		await page.render(<DsButtonV3 ref={ref}>Ref</DsButtonV3>);

		expect(ref.current).toBeInstanceOf(HTMLButtonElement);
		expect(ref.current?.textContent).toBe('Ref');
	});

	it('loading without disabled keeps normal colors', async () => {
		const onClick = vi.fn();

		await page.render(
			<DsButtonV3 loading onClick={onClick}>
				Saving
			</DsButtonV3>,
		);

		const button = page.getByRole('button', { name: 'Saving', disabled: true });

		await expect.element(button).toBeDisabled();
		await expect.element(button).toHaveAttribute('data-loading', '');
		await button.click({ force: true });
		expect(onClick).not.toHaveBeenCalled();
	});

	it('loading + disabled shows spinner with disabled styling', async () => {
		await page.render(
			<DsButtonV3 loading disabled>
				Saving
			</DsButtonV3>,
		);

		const button = page.getByRole('button', { name: 'Saving', disabled: true });

		await expect.element(button).toBeDisabled();
		await expect.element(button).not.toHaveAttribute('data-loading');
		await expect.element(button).toHaveAttribute('aria-busy', 'true');
	});

	it('selected + disabled does not remove selected styling', async () => {
		await page.render(
			<DsButtonV3 selected disabled>
				Toggle
			</DsButtonV3>,
		);

		const button = page.getByRole('button', { name: 'Toggle', disabled: true });

		await expect.element(button).toBeDisabled();
		await expect.element(button).toHaveAttribute('aria-pressed', 'true');
		await expect.element(button).toHaveAttribute('data-selected', 'true');
	});

	it('sets aria-pressed only when selected is passed', async () => {
		await page.render(
			<>
				<DsButtonV3>Plain</DsButtonV3>
				<DsButtonV3 selected={false}>Off</DsButtonV3>
				<DsButtonV3 selected>On</DsButtonV3>
			</>,
		);

		await expect.element(page.getByRole('button', { name: 'Plain' })).not.toHaveAttribute('aria-pressed');
		await expect.element(page.getByRole('button', { name: 'Off' })).toHaveAttribute('aria-pressed', 'false');
		await expect.element(page.getByRole('button', { name: 'On' })).toHaveAttribute('aria-pressed', 'true');
	});

	it('spreads rest props onto the button element', async () => {
		await page.render(
			<DsButtonV3 data-testid="my-btn" aria-label="Spread">
				Rest
			</DsButtonV3>,
		);

		const button = page.getByRole('button', { name: 'Spread' });

		await expect.element(button).toHaveAttribute('data-testid', 'my-btn');
	});

	describe('color="light" renders a visible background', () => {
		const transparent = 'rgba(0, 0, 0, 0)';

		it('primary has a non-transparent background', async () => {
			await page.render(
				<DsButtonV3 color="light" variant="primary">
					Light
				</DsButtonV3>,
			);

			const el = page.getByRole('button', { name: 'Light' }).element();

			expect(getComputedStyle(el).backgroundColor).not.toBe(transparent);
		});

		it('primary disabled keeps a visible border', async () => {
			await page.render(
				<DsButtonV3 color="light" variant="primary" disabled>
					Light
				</DsButtonV3>,
			);

			const el = page.getByRole('button', { name: 'Light' }).element();

			expect(getComputedStyle(el).borderColor).not.toBe(transparent);
		});

		it('secondary selected has a non-transparent background', async () => {
			await page.render(
				<DsButtonV3 color="light" variant="secondary" selected>
					Light
				</DsButtonV3>,
			);

			const el = page.getByRole('button', { name: 'Light' }).element();

			expect(getComputedStyle(el).backgroundColor).not.toBe(transparent);
		});
	});
});

// `userEvent.tab()` presses Tab in the top-level page, which reaches the test frame only once it has focus.
const tabIntoFrame = async () => {
	window.focus();
	await userEvent.tab();
};

const TRAILING_ICON = 'keyboard_arrow_down';

describe('DsButtonV3 trailingIcon', () => {
	it('renders after the label without joining the accessible name', async () => {
		await page.render(
			<DsButtonV3 icon="add" trailingIcon={TRAILING_ICON}>
				Create
			</DsButtonV3>,
		);

		const button = page.getByRole('button', { name: 'Create' });

		await expect.element(button).toHaveAccessibleName('Create');
		expect(button.element().textContent).toBe(`addCreate${TRAILING_ICON}`);
	});

	it('is not the icon-only layout when set next to a leading icon without a label', async () => {
		await page.render(<DsButtonV3 icon="filter_list" trailingIcon={TRAILING_ICON} aria-label="Filters" />);

		await expect.element(page.getByRole('button', { name: 'Filters' })).not.toHaveAttribute('data-icon-only');
	});

	it('stays while the spinner replaces the leading icon', async () => {
		await page.render(
			<DsButtonV3 loading icon="add" trailingIcon={TRAILING_ICON}>
				Create
			</DsButtonV3>,
		);

		expect(page.getByRole('button', { name: 'Create' }).element().textContent).toBe(`Create${TRAILING_ICON}`);
	});

	it('opens the menu of the DsDropdownMenu.Trigger around the button when clicked', async () => {
		await page.render(
			<DsDropdownMenu.Root>
				<DsDropdownMenu.Trigger asChild>
					<DsButtonV3 trailingIcon={TRAILING_ICON}>Actions</DsButtonV3>
				</DsDropdownMenu.Trigger>
				<DsDropdownMenu.Content>
					<DsDropdownMenu.Item value="edit">Edit</DsDropdownMenu.Item>
				</DsDropdownMenu.Content>
			</DsDropdownMenu.Root>,
		);

		const button = page.getByRole('button', { name: 'Actions' });

		await expect.element(button).toHaveAttribute('aria-haspopup', 'menu');

		await button.getByText(TRAILING_ICON).click();

		await expect.element(page.getByRole('menuitem', { name: 'Edit' })).toBeVisible();
		await expect.element(button).toHaveAttribute('aria-expanded', 'true');
	});

	it('opens the panel of the DsPopover.Trigger around the button when clicked', async () => {
		await page.render(
			<DsPopover.Root>
				<DsPopover.Trigger>
					<DsButtonV3 trailingIcon={TRAILING_ICON}>Details</DsButtonV3>
				</DsPopover.Trigger>
				<DsPopover.Panel>
					<DsPopover.Content>Last updated today</DsPopover.Content>
				</DsPopover.Panel>
			</DsPopover.Root>,
		);

		const button = page.getByRole('button', { name: 'Details' });

		await button.getByText(TRAILING_ICON).click();

		await expect.element(page.getByText('Last updated today')).toBeVisible();
		await expect.element(button).toHaveAttribute('aria-expanded', 'true');
	});
});

const tokenColor = (token: string) => {
	const probe = document.createElement('span');

	probe.style.color = `var(--${token})`;
	document.body.append(probe);

	const { color } = getComputedStyle(probe);

	probe.remove();

	return color;
};

describe('DsButtonV3 look', () => {
	it.each([
		{
			color: 'default',
			variant: 'secondary',
			text: 'font-action',
			hover: 'background-tertiary-hover',
			pressed: 'background-tertiary-selected-weak',
			ring: 'border-action-primary',
		},
		{
			color: 'default',
			variant: 'tertiary',
			text: 'font-secondary',
			hover: 'background-tertiary-hover',
			pressed: 'background-tertiary-selected-weak',
			ring: 'border-action-primary',
		},
		{
			color: 'light',
			variant: 'primary',
			text: 'font-on-action',
			hover: 'background-light-hover',
			pressed: 'background-light-active',
			ring: 'outline-inverse',
		},
		{
			color: 'light',
			variant: 'secondary',
			text: 'font-on-action',
			hover: 'background-secondary-subtle-light-hover',
			pressed: 'background-secondary-subtle-light-active',
			ring: 'outline-inverse',
		},
		{
			color: 'light',
			variant: 'tertiary',
			text: 'font-on-action',
			hover: 'background-secondary-subtle-light-hover',
			pressed: 'background-secondary-subtle-light-active',
			ring: 'outline-inverse',
		},
	] as const)(
		'$color $variant keeps its text color and changes background on hover, focus and selected',
		async ({ color, variant, text, hover, pressed, ring }) => {
			await page.render(
				<>
					<DsButtonV3 color={color} variant={variant}>
						Plain
					</DsButtonV3>
					<DsButtonV3 color={color} variant={variant} selected>
						Pressed
					</DsButtonV3>
				</>,
			);

			const plain = page.getByRole('button', { name: 'Plain' });
			const textColor = tokenColor(text);

			await expect.element(plain).toHaveStyle({ color: textColor });
			await expect
				.element(page.getByRole('button', { name: 'Pressed' }))
				.toHaveStyle({ color: textColor, backgroundColor: tokenColor(pressed) });

			await plain.hover();
			await expect.element(plain).toHaveStyle({ color: textColor, backgroundColor: tokenColor(hover) });
			await plain.unhover();

			await tabIntoFrame();
			await expect.element(plain).toHaveFocus();
			await expect.element(plain).toHaveStyle({
				color: textColor,
				backgroundColor: tokenColor(hover),
				outlineColor: tokenColor(ring),
			});
		},
	);

	it('tiny with a label is as high as its icon', async () => {
		await page.render(
			<DsButtonV3 size="tiny" variant="secondary" icon="add" trailingIcon={TRAILING_ICON}>
				Create
			</DsButtonV3>,
		);

		expect(page.getByRole('button', { name: 'Create' }).element().getBoundingClientRect().height).toBe(16);
	});

	it('shows a 16px spinner in every size', async () => {
		await page.render(
			<>
				{buttonV3Sizes.map((size) => (
					<DsButtonV3 key={size} size={size} loading>
						{size}
					</DsButtonV3>
				))}
			</>,
		);

		for (const size of buttonV3Sizes) {
			const spinner = page.getByRole('button', { name: size }).element().querySelector('svg');

			expect(spinner && getComputedStyle(spinner).width).toBe('16px');
		}
	});
});

const REASON = 'You need edit access to delete this item';

// `color="light"` has no `primary-subtle`.
const colorVariantPairs = buttonV3Colors.flatMap((color) =>
	buttonV3Variants
		.filter((variant) => color !== 'light' || variant !== 'primary-subtle')
		.map((variant) => ({ color, variant })),
);

const DISABLED_LOOK = ['background-color', 'color', 'border-color', 'cursor'] as const;

const disabledLook = (element: Element) => {
	const style = getComputedStyle(element);

	return Object.fromEntries(DISABLED_LOOK.map((property) => [property, style.getPropertyValue(property)]));
};

describe('DsButtonV3 disabled inside DsTooltip', () => {
	it('stays focusable and is announced as disabled with the tooltip as its description', async () => {
		await page.render(
			<DsTooltip content={REASON}>
				<DsButtonV3 disabled>Delete</DsButtonV3>
			</DsTooltip>,
		);

		const button = page.getByRole('button', { name: 'Delete', disabled: true });

		await tabIntoFrame();

		await expect.element(button).toHaveFocus();
		await expect.element(page.getByRole('tooltip', { name: REASON })).toBeVisible();
		await expect.element(button).toHaveAttribute('aria-disabled', 'true');
		await expect.element(button).not.toHaveAttribute('disabled');
		await expect.element(button).toHaveAccessibleName('Delete');
		await expect.element(button).toHaveAccessibleDescription(REASON);
	});

	it('shows the tooltip on hover and hides it when the pointer leaves', async () => {
		await page.render(
			<DsTooltip content={REASON}>
				<DsButtonV3 disabled>Delete</DsButtonV3>
			</DsTooltip>,
		);

		const button = page.getByRole('button', { name: 'Delete' });

		await button.hover();
		await expect.element(page.getByRole('tooltip', { name: REASON })).toBeVisible();

		await button.unhover();
		await expect.element(page.getByRole('tooltip')).not.toBeInTheDocument();
	});

	it('shows the tooltip on keyboard focus and dismisses it on blur and Escape', async () => {
		await page.render(
			<>
				<DsTooltip content={REASON}>
					<DsButtonV3 disabled>Delete</DsButtonV3>
				</DsTooltip>
				<DsButtonV3>Next</DsButtonV3>
			</>,
		);

		const button = page.getByRole('button', { name: 'Delete' });
		const tooltip = page.getByRole('tooltip', { name: REASON });

		await tabIntoFrame();
		await expect.element(button).toHaveFocus();
		await expect.element(tooltip).toBeVisible();

		await userEvent.tab();
		await expect.element(page.getByRole('button', { name: 'Next' })).toHaveFocus();
		await expect.element(tooltip).not.toBeInTheDocument();

		await userEvent.tab({ shift: true });
		await expect.element(tooltip).toBeVisible();

		await userEvent.keyboard('{Escape}');
		await expect.element(tooltip).not.toBeInTheDocument();
		await expect.element(button).toHaveFocus();
	});

	it('ignores clicks, Enter and Space without submitting its form or reaching ancestors', async () => {
		const onClick = vi.fn();
		const onSubmit = vi.fn((event: FormEvent) => event.preventDefault());
		const onDocumentClick = vi.fn();

		document.addEventListener('click', onDocumentClick);
		onTestFinished(() => document.removeEventListener('click', onDocumentClick));

		await page.render(
			<form onSubmit={onSubmit}>
				<DsTooltip content={REASON}>
					<DsButtonV3 type="submit" disabled onClick={onClick}>
						Save
					</DsButtonV3>
				</DsTooltip>
			</form>,
		);

		const button = page.getByRole('button', { name: 'Save' });

		await tabIntoFrame();
		await expect.element(button).toHaveFocus();
		await userEvent.keyboard('{Enter}');
		await userEvent.keyboard(' ');
		await button.click({ force: true });

		expect(onClick).not.toHaveBeenCalled();
		expect(onSubmit).not.toHaveBeenCalled();
		expect(onDocumentClick).not.toHaveBeenCalled();
	});

	it('keeps its own aria-describedby alongside the tooltip', async () => {
		await page.render(
			<>
				<p id="delete-hint">Deleted items stay in the bin for 30 days</p>
				<DsTooltip content={REASON}>
					<DsButtonV3 disabled aria-describedby="delete-hint">
						Delete
					</DsButtonV3>
				</DsTooltip>
			</>,
		);

		await expect
			.element(page.getByRole('button', { name: 'Delete' }))
			.toHaveAccessibleDescription(`${REASON} Deleted items stay in the bin for 30 days`);
	});

	it('stays natively disabled while the tooltip is disabled', async () => {
		await page.render(
			<DsTooltip content={REASON} disabled>
				<DsButtonV3 disabled>Delete</DsButtonV3>
			</DsTooltip>,
		);

		await expect.element(page.getByRole('button', { name: 'Delete' })).toBeDisabled();
	});

	it('stays natively disabled when the tooltip wraps an element around it', async () => {
		await page.render(
			<DsTooltip content="Card details">
				<div>
					<DsButtonV3 disabled>Delete</DsButtonV3>
				</div>
			</DsTooltip>,
		);

		await expect.element(page.getByRole('button', { name: 'Delete' })).toBeDisabled();
	});

	it.each(colorVariantPairs)(
		'looks the same as a natively disabled $color $variant button',
		async ({ color, variant }) => {
			await page.render(
				<>
					<DsButtonV3 color={color} variant={variant} disabled>
						Native
					</DsButtonV3>
					<DsTooltip content={REASON}>
						<DsButtonV3 color={color} variant={variant} disabled>
							With tooltip
						</DsButtonV3>
					</DsTooltip>
				</>,
			);

			const native = page.getByRole('button', { name: 'Native' }).element();
			const withTooltip = page.getByRole('button', { name: 'With tooltip' }).element();

			expect(disabledLook(withTooltip)).toEqual(disabledLook(native));
		},
	);

	it('keeps disabled colors and shows a focus ring when focused from the keyboard', async () => {
		await page.render(
			<>
				<DsButtonV3 disabled>Native</DsButtonV3>
				<DsTooltip content={REASON}>
					<DsButtonV3 disabled>With tooltip</DsButtonV3>
				</DsTooltip>
			</>,
		);

		const withTooltipButton = page.getByRole('button', { name: 'With tooltip' });

		await tabIntoFrame();
		await expect.element(withTooltipButton).toHaveFocus();

		const native = getComputedStyle(page.getByRole('button', { name: 'Native' }).element());
		const withTooltip = getComputedStyle(withTooltipButton.element());

		expect(withTooltip.backgroundColor).toBe(native.backgroundColor);
		expect(withTooltip.color).toBe(native.color);
		expect(withTooltip.outlineStyle).toBe('solid');
	});
});
