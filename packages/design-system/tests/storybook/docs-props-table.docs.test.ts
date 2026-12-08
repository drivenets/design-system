import { globSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium, type Browser } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { getStorybookUrl } from './storybook-url';

const dirname = path.dirname(fileURLToPath(import.meta.url));
const packageRoot = path.resolve(dirname, '../../');

const TAB_TIMEOUT_MS = 60_000;
const PREVIEW_TIMEOUT_MS = 60_000;

const DOCGEN_CANARY = { storyId: 'components-avatar--default', component: 'DsAvatar' };

interface StorybookPreviewWindow {
	__STORYBOOK_PREVIEW__?: {
		storyStoreValue?: {
			loadStory: (options: { storyId: string }) => Promise<{
				component?: { __docgenInfo?: { displayName?: string } };
			}>;
		};
	};
}

interface TabbedDocs {
	docsId: string;
	component: string;
}

function findDocsWithSubcomponents(): TabbedDocs[] {
	return globSync('src/components/**/*.stories.tsx', {
		cwd: packageRoot,
		exclude: ['**/__screenshots__/**'],
	}).flatMap((file) => {
		const source = readFileSync(path.join(packageRoot, file), 'utf8');
		const title = /\btitle: '([^']+)'/.exec(source)?.[1];
		const component = /\bcomponent: (\w+)/.exec(source)?.[1];

		if (!/\bsubcomponents:/.test(source) || !title || !component) {
			return [];
		}

		return [{ docsId: `${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}--docs`, component }];
	});
}

describe('docs props table', () => {
	let browser: Browser;

	beforeAll(async () => {
		browser = await chromium.launch({ headless: true });
	});

	afterAll(async () => {
		await browser.close();
	});

	it('generates docgen data from component source', { timeout: PREVIEW_TIMEOUT_MS * 2 }, async () => {
		const page = await browser.newPage();

		try {
			await page.goto(`${getStorybookUrl()}/iframe.html?viewMode=story&id=${DOCGEN_CANARY.storyId}`);
			await page.waitForFunction(
				() => Boolean((window as StorybookPreviewWindow).__STORYBOOK_PREVIEW__?.storyStoreValue),
				undefined,
				{ timeout: PREVIEW_TIMEOUT_MS },
			);

			const documentedName = await page.evaluate(async (storyId) => {
				const store = (window as StorybookPreviewWindow).__STORYBOOK_PREVIEW__?.storyStoreValue;
				const story = await store?.loadStory({ storyId });

				return story?.component?.__docgenInfo?.displayName;
			}, DOCGEN_CANARY.storyId);

			expect(documentedName).toBe(DOCGEN_CANARY.component);
		} finally {
			await page.close();
		}
	});

	it.each(findDocsWithSubcomponents())(
		'$docsId names the first tab $component',
		{ timeout: TAB_TIMEOUT_MS * 2 },
		async ({ docsId, component }) => {
			const page = await browser.newPage();

			try {
				await page.goto(`${getStorybookUrl()}/iframe.html?viewMode=docs&id=${docsId}`);

				const firstTab = page.getByRole('tab').first();
				await firstTab.waitFor({ timeout: TAB_TIMEOUT_MS });

				expect(await firstTab.textContent()).toBe(component);
			} finally {
				await page.close();
			}
		},
	);
});
