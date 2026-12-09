import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import DsAccordion from '../ds-accordion';

const CONTENT = 'Allocates compute, memory and storage.';

describe('DsAccordion', () => {
	it('opens and closes when the header is clicked', async () => {
		const onOpenChange = vi.fn();
		await page.render(
			<DsAccordion title="Resource manager" onOpenChange={onOpenChange}>
				{CONTENT}
			</DsAccordion>,
		);

		const header = page.getByRole('button', { name: 'Resource manager' });
		await expect.element(header).toHaveAttribute('aria-expanded', 'false');
		await expect.element(page.getByText(CONTENT)).not.toBeInTheDocument();

		await header.click();
		await expect.element(header).toHaveAttribute('aria-expanded', 'true');
		await expect.element(page.getByText(CONTENT)).toBeVisible();
		expect(onOpenChange).toHaveBeenLastCalledWith(true);

		await header.click();
		await expect.element(header).toHaveAttribute('aria-expanded', 'false');
		await expect.element(page.getByText(CONTENT)).not.toBeInTheDocument();
		expect(onOpenChange).toHaveBeenLastCalledWith(false);
	});

	it('toggles with Enter and Space', async () => {
		await page.render(<DsAccordion title="Resource manager">{CONTENT}</DsAccordion>);

		const header = page.getByRole('button', { name: 'Resource manager' });
		await userEvent.tab();
		await expect.element(header).toHaveFocus();

		await userEvent.keyboard('{Enter}');
		await expect.element(header).toHaveAttribute('aria-expanded', 'true');

		await userEvent.keyboard(' ');
		await expect.element(header).toHaveAttribute('aria-expanded', 'false');
	});

	it('shows the content on first render with defaultOpen', async () => {
		await page.render(
			<DsAccordion title="Resource manager" defaultOpen>
				{CONTENT}
			</DsAccordion>,
		);

		await expect.element(page.getByText(CONTENT)).toBeVisible();
	});

	it('labels the content region with the title', async () => {
		await page.render(
			<DsAccordion title="Resource manager" defaultOpen>
				{CONTENT}
			</DsAccordion>,
		);

		await expect.element(page.getByRole('region', { name: 'Resource manager' })).toHaveTextContent(CONTENT);
	});

	it('does not toggle while disabled', async () => {
		const onOpenChange = vi.fn();
		await page.render(
			<DsAccordion title="Resource manager" disabled onOpenChange={onOpenChange}>
				{CONTENT}
			</DsAccordion>,
		);

		const header = page.getByRole('button', { name: 'Resource manager', disabled: true });
		await expect.element(header).toHaveAttribute('aria-disabled', 'true');

		await header.click({ force: true });
		await expect.element(header).toHaveAttribute('aria-expanded', 'false');
		expect(onOpenChange).not.toHaveBeenCalled();
	});

	it('follows the open prop when controlled', async () => {
		const Controlled = () => {
			const [open, setOpen] = useState(false);

			return (
				<>
					<button type="button" onClick={() => setOpen(true)}>
						Open from outside
					</button>
					<DsAccordion title="Resource manager" open={open} onOpenChange={setOpen}>
						{CONTENT}
					</DsAccordion>
				</>
			);
		};

		await page.render(<Controlled />);

		await page.getByRole('button', { name: 'Open from outside' }).click();
		await expect.element(page.getByText(CONTENT)).toBeVisible();

		await page.getByRole('button', { name: 'Resource manager' }).click();
		await expect.element(page.getByText(CONTENT)).not.toBeInTheDocument();
	});

	it('stays closed when the parent ignores onOpenChange', async () => {
		await page.render(
			<DsAccordion title="Resource manager" open={false}>
				{CONTENT}
			</DsAccordion>,
		);

		const header = page.getByRole('button', { name: 'Resource manager' });
		await header.click();
		await expect.element(header).toHaveAttribute('aria-expanded', 'false');
	});

	it('includes the end adornment in the header and keeps accordions independent', async () => {
		await page.render(
			<>
				<DsAccordion title="Resource manager" endAdornment="1.0.4">
					First content
				</DsAccordion>
				<DsAccordion title="Scheduler" defaultOpen>
					Second content
				</DsAccordion>
			</>,
		);

		await page.getByRole('button', { name: 'Resource manager 1.0.4' }).click();

		await expect.element(page.getByText('First content')).toBeVisible();
		await expect.element(page.getByText('Second content')).toBeVisible();
	});
});
