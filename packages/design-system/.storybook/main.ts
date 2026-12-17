import type { StorybookConfig } from '@storybook/react-vite';
import type { Plugin, PluginOption } from 'vite';
import { fileURLToPath } from 'node:url';
import { vitePluginDesignSystem } from '@drivenets/vite-plugin-design-system';
import remarkGfm from 'remark-gfm';

// @ts-expect-error - See https://storybook.js.org/docs/faq#extensionless-imports-in-storybook-main-config
import { reactCompilerRolldownPlugin } from '../rolldown/react-compiler-rolldown-plugin.ts';

// @ts-expect-error - See https://storybook.js.org/docs/faq#extensionless-imports-in-storybook-main-config
import { createChunkReloadNoticeHead } from './create-chunk-reload-notice-head.ts';

// @ts-expect-error - See https://storybook.js.org/docs/faq#extensionless-imports-in-storybook-main-config
import { createFontLinksHtml } from './create-font-links-html.ts';

const DOCGEN_PLUGIN_NAME = 'storybook:react-docgen-plugin';

function isDocgenPlugin(plugin: PluginOption | undefined): plugin is Plugin {
	return (
		typeof plugin === 'object' && plugin !== null && 'name' in plugin && plugin.name === DOCGEN_PLUGIN_NAME
	);
}

// A react-docgen crash on one file would otherwise fail the whole Storybook build.
function skipFilesDocgenCannotParse(plugin: Plugin) {
	const { transform } = plugin;

	if (typeof transform !== 'function') {
		return;
	}

	plugin.transform = async function (code, id, options) {
		try {
			return await transform.call(this, code, id, options);
		} catch (error) {
			this.warn(`react-docgen skipped ${id}: ${String(error)}`);

			return null;
		}
	};
}

const config: StorybookConfig = {
	stories: ['../src/**/!(*.docs).mdx', '../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
	storySorts: [
		{
			order: [
				'Overview',
				'Guidelines',
				['Colors', 'Typography', 'Layouts', 'Forms', 'Token Migration'],
				'Components',
				'*',
			],
		},
	],
	addons: [
		'@storybook/addon-vitest',
		'@storybook/addon-a11y',
		{
			name: '@storybook/addon-docs',
			options: {
				mdxPluginOptions: {
					mdxCompileOptions: {
						remarkPlugins: [remarkGfm],
					},
				},
			},
		},
		'@storybook/addon-mcp',
		'@github-ui/storybook-addon-performance-panel/react',
	],
	framework: '@storybook/react-vite',
	// Docs, Show code and the MCP manifest are built on react-docgen output; server docgen changes all three.
	features: { docgenServer: false },
	previewAnnotations: (entries = []) =>
		process.env.DS_VISUAL_TESTS && process.env.VITEST
			? [...entries, fileURLToPath(new URL('vitest.visual.setup.ts', import.meta.url))]
			: entries,
	managerHead: (head = '') => `${head}\n${createFontLinksHtml()}\n${createChunkReloadNoticeHead()}`,
	previewHead: (head = '') => `${head}\n${createChunkReloadNoticeHead()}`,
	viteFinal: async (viteConfig, { configType }) => {
		if (!Array.isArray(viteConfig.plugins)) {
			viteConfig.plugins = [];
		}

		// Visual tests load pinned fonts instead of the plugin's Google Fonts links.
		if (!process.env.DS_VISUAL_TESTS) {
			viteConfig.plugins.push(vitePluginDesignSystem());
		}

		const docgenIndex = viteConfig.plugins.findIndex(isDocgenPlugin);
		const docgenPlugin = viteConfig.plugins[docgenIndex];

		if (isDocgenPlugin(docgenPlugin)) {
			skipFilesDocgenCannotParse(docgenPlugin);
		}

		// react-docgen cannot read compiled components, so the compiler goes right after it.
		viteConfig.plugins = [
			...viteConfig.plugins.slice(0, docgenIndex + 1),
			await reactCompilerRolldownPlugin(),
			...viteConfig.plugins.slice(docgenIndex + 1),
		];

		// https://github.github.com/storybook-addon-performance-panel/docs/setup#react-profiling-in-production
		if (configType === 'PRODUCTION') {
			viteConfig.resolve ??= {};
			viteConfig.resolve.alias ??= {};
			(viteConfig.resolve.alias as Record<string, string>)['react-dom/client'] = 'react-dom/profiling';
		}

		return viteConfig;
	},
};

export default config;
