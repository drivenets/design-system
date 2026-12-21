import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import DsAccordion from '../ds-accordion';
import type { DsAccordionProps } from '../ds-accordion.types';

const CONTENT = 'Allocates compute, memory and storage.';

const Sections = (props: DsAccordionProps) => (
	<DsAccordion {...props}>
		<DsAccordion.Item value="resource-manager">
			<DsAccordion.Trigger>Resource manager</DsAccordion.Trigger>
			<DsAccordion.Content>First content</DsAccordion.Content>
		</DsAccordion.Item>
		<DsAccordion.Item value="scheduler">
			<DsAccordion.Trigger>Scheduler</DsAccordion.Trigger>
			<DsAccordion.Content>Second content</DsAccordion.Content>
		</DsAccordion.Item>
		<DsAccordion.Item value="telemetry">
			<DsAccordion.Trigger>Telemetry collector</DsAccordion.Trigger>
			<DsAccordion.Content>Third content</DsAccordion.Content>
		</DsAccordion.Item>
	</DsAccordion>
);

describe('DsAccordion', () => {
	it('opens and closes when the header is clicked', async () => {
		const onValueChange = vi.fn();
		await page.render(
			<DsAccordion onValueChange={onValueChange}>
				<DsAccordion.Item value="resource-manager">
					<DsAccordion.Trigger>Resource manager</DsAccordion.Trigger>
					<DsAccordion.Content>{CONTENT}</DsAccordion.Content>
				</DsAccordion.Item>
			</DsAccordion>,
		);

		const header = page.getByRole('button', { name: 'Resource manager' });
		await expect.element(header).toHaveAttribute('aria-expanded', 'false');
		await expect.element(page.getByText(CONTENT)).not.toBeInTheDocument();

		await header.click();
		await expect.element(header).toHaveAttribute('aria-expanded', 'true');
		await expect.element(page.getByText(CONTENT)).toBeVisible();
		expect(onValueChange).toHaveBeenLastCalledWith(['resource-manager']);

		await header.click();
		await expect.element(header).toHaveAttribute('aria-expanded', 'false');
		await expect.element(page.getByText(CONTENT)).not.toBeInTheDocument();
		expect(onValueChange).toHaveBeenLastCalledWith([]);
	});

	it('animates the content when it opens after the first render', async () => {
		await page.render(<Sections defaultValue={['scheduler']} />);

		const animationOf = (name: string) =>
			getComputedStyle(page.getByRole('region', { name }).element()).animationName;

		expect(animationOf('Scheduler')).toBe('none');

		await page.getByRole('button', { name: 'Resource manager' }).click();
		await expect.element(page.getByText('First content')).toBeVisible();

		expect(animationOf('Resource manager')).not.toBe('none');
	});

	it('toggles with Enter and Space', async () => {
		await page.render(<Sections />);

		const header = page.getByRole('button', { name: 'Resource manager' });
		await userEvent.tab();
		await expect.element(header).toHaveFocus();

		await userEvent.keyboard('{Enter}');
		await expect.element(header).toHaveAttribute('aria-expanded', 'true');

		await userEvent.keyboard(' ');
		await expect.element(header).toHaveAttribute('aria-expanded', 'false');
	});

	it('shows the content of the items in defaultValue on first render', async () => {
		await page.render(<Sections defaultValue={['scheduler']} />);

		await expect.element(page.getByText('Second content')).toBeVisible();
		await expect.element(page.getByText('First content')).not.toBeInTheDocument();
	});

	it('labels the content region with the header, including the end adornment', async () => {
		await page.render(
			<DsAccordion defaultValue={['resource-manager']}>
				<DsAccordion.Item value="resource-manager">
					<DsAccordion.Trigger endAdornment="1.0.4">Resource manager</DsAccordion.Trigger>
					<DsAccordion.Content>{CONTENT}</DsAccordion.Content>
				</DsAccordion.Item>
			</DsAccordion>,
		);

		await expect
			.element(page.getByRole('region', { name: 'Resource manager 1.0.4' }))
			.toHaveTextContent(CONTENT);
	});

	it('keeps other items open by default', async () => {
		await page.render(<Sections defaultValue={['scheduler']} />);

		await page.getByRole('button', { name: 'Resource manager' }).click();

		await expect.element(page.getByText('First content')).toBeVisible();
		await expect.element(page.getByText('Second content')).toBeVisible();
	});

	it('closes the open item when another one opens and multiple is false', async () => {
		const onValueChange = vi.fn();
		await page.render(
			<Sections multiple={false} defaultValue={['scheduler']} onValueChange={onValueChange} />,
		);

		await page.getByRole('button', { name: 'Resource manager' }).click();

		await expect.element(page.getByText('First content')).toBeVisible();
		await expect.element(page.getByText('Second content')).not.toBeInTheDocument();
		expect(onValueChange).toHaveBeenLastCalledWith(['resource-manager']);

		await page.getByRole('button', { name: 'Resource manager' }).click();
		await expect.element(page.getByText('First content')).not.toBeInTheDocument();
		expect(onValueChange).toHaveBeenLastCalledWith([]);
	});

	it('moves focus between headers with the arrow keys, Home and End', async () => {
		await page.render(<Sections />);

		const first = page.getByRole('button', { name: 'Resource manager' });
		const second = page.getByRole('button', { name: 'Scheduler' });
		const last = page.getByRole('button', { name: 'Telemetry collector' });

		await userEvent.tab();
		await expect.element(first).toHaveFocus();

		await userEvent.keyboard('{ArrowDown}');
		await expect.element(second).toHaveFocus();

		await userEvent.keyboard('{ArrowUp}');
		await expect.element(first).toHaveFocus();

		await userEvent.keyboard('{End}');
		await expect.element(last).toHaveFocus();

		await userEvent.keyboard('{Home}');
		await expect.element(first).toHaveFocus();
	});

	it('keeps arrow navigation inside the accordion that owns the focused header', async () => {
		await page.render(
			<DsAccordion defaultValue={['packages']}>
				<DsAccordion.Item value="packages">
					<DsAccordion.Trigger>Packages</DsAccordion.Trigger>
					<DsAccordion.Content>
						<DsAccordion>
							<DsAccordion.Item value="resource-manager">
								<DsAccordion.Trigger>Resource manager</DsAccordion.Trigger>
								<DsAccordion.Content>First content</DsAccordion.Content>
							</DsAccordion.Item>
							<DsAccordion.Item value="scheduler">
								<DsAccordion.Trigger>Scheduler</DsAccordion.Trigger>
								<DsAccordion.Content>Second content</DsAccordion.Content>
							</DsAccordion.Item>
						</DsAccordion>
					</DsAccordion.Content>
				</DsAccordion.Item>
				<DsAccordion.Item value="settings">
					<DsAccordion.Trigger>Settings</DsAccordion.Trigger>
					<DsAccordion.Content>Third content</DsAccordion.Content>
				</DsAccordion.Item>
			</DsAccordion>,
		);

		const packages = page.getByRole('button', { name: 'Packages' });
		const settings = page.getByRole('button', { name: 'Settings' });
		const resourceManager = page.getByRole('button', { name: 'Resource manager' });
		const scheduler = page.getByRole('button', { name: 'Scheduler' });

		await userEvent.tab();
		await expect.element(packages).toHaveFocus();

		await userEvent.keyboard('{ArrowDown}');
		await expect.element(settings).toHaveFocus();

		await userEvent.keyboard('{Home}');
		await expect.element(packages).toHaveFocus();

		await userEvent.tab();
		await expect.element(resourceManager).toHaveFocus();

		await userEvent.keyboard('{End}');
		await expect.element(scheduler).toHaveFocus();

		await userEvent.keyboard('{ArrowDown}');
		await expect.element(resourceManager).toHaveFocus();

		await userEvent.keyboard('{Enter}');
		await expect.element(page.getByText('First content')).toBeVisible();
		await expect.element(packages).toHaveAttribute('aria-expanded', 'true');
	});

	it('moves focus on from a disabled header with the arrow keys, Home and End', async () => {
		await page.render(
			<DsAccordion>
				<DsAccordion.Item value="resource-manager">
					<DsAccordion.Trigger>Resource manager</DsAccordion.Trigger>
					<DsAccordion.Content>First content</DsAccordion.Content>
				</DsAccordion.Item>
				<DsAccordion.Item value="scheduler" disabled>
					<DsAccordion.Trigger>Scheduler</DsAccordion.Trigger>
					<DsAccordion.Content>Second content</DsAccordion.Content>
				</DsAccordion.Item>
				<DsAccordion.Item value="telemetry">
					<DsAccordion.Trigger>Telemetry collector</DsAccordion.Trigger>
					<DsAccordion.Content>Third content</DsAccordion.Content>
				</DsAccordion.Item>
			</DsAccordion>,
		);

		const first = page.getByRole('button', { name: 'Resource manager' });
		const disabled = page.getByRole('button', { name: 'Scheduler', disabled: true });
		const last = page.getByRole('button', { name: 'Telemetry collector' });

		await userEvent.tab();
		await userEvent.keyboard('{ArrowDown}');
		await expect.element(disabled).toHaveFocus();

		await userEvent.keyboard('{ArrowDown}');
		await expect.element(last).toHaveFocus();

		await userEvent.keyboard('{ArrowUp}');
		await expect.element(disabled).toHaveFocus();

		await userEvent.keyboard('{ArrowUp}');
		await expect.element(first).toHaveFocus();

		await userEvent.keyboard('{ArrowDown}');
		await userEvent.keyboard('{End}');
		await expect.element(last).toHaveFocus();

		await userEvent.keyboard('{ArrowUp}');
		await userEvent.keyboard('{Home}');
		await expect.element(first).toHaveFocus();

		await userEvent.keyboard('{End}');
		await userEvent.keyboard('{Enter}');
		await expect.element(page.getByText('Third content')).toBeVisible();
	});

	it('keeps a disabled header focusable but does not toggle it', async () => {
		const onValueChange = vi.fn();
		await page.render(
			<DsAccordion onValueChange={onValueChange}>
				<DsAccordion.Item value="resource-manager" disabled>
					<DsAccordion.Trigger>Resource manager</DsAccordion.Trigger>
					<DsAccordion.Content>{CONTENT}</DsAccordion.Content>
				</DsAccordion.Item>
			</DsAccordion>,
		);

		const header = page.getByRole('button', { name: 'Resource manager', disabled: true });
		await expect.element(header).toHaveAttribute('aria-disabled', 'true');
		await expect.element(header).not.toHaveAttribute('disabled');

		await userEvent.tab();
		await expect.element(header).toHaveFocus();

		await userEvent.keyboard('{Enter}');
		await userEvent.keyboard(' ');
		await header.click({ force: true });

		await expect.element(header).toHaveAttribute('aria-expanded', 'false');
		await expect.element(page.getByText(CONTENT)).not.toBeInTheDocument();
		expect(onValueChange).not.toHaveBeenCalled();
	});

	it('keeps the content of a disabled open item visible', async () => {
		await page.render(<Sections disabled defaultValue={['resource-manager']} />);

		const header = page.getByRole('button', { name: 'Resource manager', disabled: true });
		await header.click({ force: true });

		await expect.element(header).toHaveAttribute('aria-expanded', 'true');
		await expect.element(page.getByText('First content')).toBeVisible();
		await expect
			.element(page.getByRole('button', { name: 'Scheduler' }))
			.toHaveAttribute('aria-disabled', 'true');
	});

	it('follows the value prop when controlled', async () => {
		const Controlled = () => {
			const [value, setValue] = useState<string[]>([]);

			return (
				<>
					<button type="button" onClick={() => setValue(['resource-manager'])}>
						Open from outside
					</button>
					<Sections value={value} onValueChange={setValue} />
				</>
			);
		};

		await page.render(<Controlled />);

		await page.getByRole('button', { name: 'Open from outside' }).click();
		await expect.element(page.getByText('First content')).toBeVisible();

		await page.getByRole('button', { name: 'Resource manager' }).click();
		await expect.element(page.getByText('First content')).not.toBeInTheDocument();
	});

	it('stays closed when the parent ignores onValueChange', async () => {
		await page.render(<Sections value={[]} />);

		const header = page.getByRole('button', { name: 'Resource manager' });
		await header.click();
		await expect.element(header).toHaveAttribute('aria-expanded', 'false');
	});

	it('passes other HTML attributes and handlers to every part', async () => {
		const onClick = vi.fn();
		const onKeyDown = vi.fn();
		await page.render(
			<DsAccordion data-testid="accordion" defaultValue={['resource-manager']}>
				<DsAccordion.Item value="resource-manager" data-testid="item">
					<DsAccordion.Trigger data-testid="trigger" onClick={onClick} onKeyDown={onKeyDown}>
						Resource manager
					</DsAccordion.Trigger>
					<DsAccordion.Content data-testid="content">First content</DsAccordion.Content>
				</DsAccordion.Item>
			</DsAccordion>,
		);

		await expect.element(page.getByTestId('accordion')).toBeInTheDocument();
		await expect.element(page.getByTestId('item')).toBeInTheDocument();
		await expect.element(page.getByTestId('content')).toHaveTextContent('First content');
		await expect.element(page.getByRole('region', { name: 'Resource manager' })).toBeVisible();

		const header = page.getByTestId('trigger');
		await expect.element(header).toHaveAccessibleName('Resource manager');

		await header.click();
		expect(onClick).toHaveBeenCalledOnce();
		await expect.element(header).toHaveAttribute('aria-expanded', 'false');

		await userEvent.keyboard('{Enter}');
		expect(onKeyDown).toHaveBeenCalledWith(expect.objectContaining({ key: 'Enter' }));
		await expect.element(header).toHaveAttribute('aria-expanded', 'true');
	});

	it('does not clip the open content once it has opened', async () => {
		await page.render(<Sections defaultValue={['resource-manager']} />);

		const content = page.getByRole('region', { name: 'Resource manager' });
		await expect.element(content).toBeVisible();
		expect(getComputedStyle(content.element()).overflow).toBe('visible');
	});
});
