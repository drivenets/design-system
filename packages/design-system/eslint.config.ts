import baseConfig from '../../eslint.config.base';
import { defineConfig } from 'eslint/config';
import { fixupPluginRules } from '@eslint/compat';
import _react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import storybook from 'eslint-plugin-storybook';
import internal from '@drivenets/eslint-plugin-internal';

// Fix `eslint-plugin-react` to be compatible with ESLint 10.
// Waiting until https://github.com/jsx-eslint/eslint-plugin-react/pull/3979 is merged.
const react = fixupPluginRules(_react);

export default defineConfig(
	...baseConfig,

	{
		name: 'react/recommended',
		..._react.configs.flat.recommended,
		plugins: { react },
	},
	{
		name: 'react/jsx-runtime',
		..._react.configs.flat['jsx-runtime'],
		plugins: { react },
	},

	{
		name: 'react-hooks/recommended',
		...reactHooks.configs.flat.recommended,
	},

	jsxA11y.flatConfigs.recommended,

	storybook.configs['flat/recommended'],

	{
		name: 'design-system/storybook-main-overrides',
		files: ['.storybook/main.ts'],
		rules: {
			// The rule reads a subpath addon as a package name.
			'storybook/no-uninstalled-addons': [
				'error',
				{ ignore: ['@github-ui/storybook-addon-performance-panel/react'] },
			],
		},
	},

	{
		name: 'design-system/storybook-visual-setup-overrides',
		files: ['.storybook/vitest.visual.setup.ts'],
		rules: {
			// Fontsource 6 types every CSS subpath with one shared `index.d.css.ts`, so each weight import reads as a duplicate.
			'import-x/no-duplicates': 'off',
		},
	},

	{
		name: 'design-system/general-overrides',
		settings: {
			react: {
				version: 'detect',
			},
		},
		rules: {
			// We're using TypeScript instead.
			'react/prop-types': 'off',

			'react/jsx-no-useless-fragment': 'error',

			'react/jsx-pascal-case': 'error',

			// The default is set to `warn`, but we're strict.
			'react-hooks/exhaustive-deps': 'error',

			// Temporarily turning off some React Compiler rules that are failing:
			'react-hooks/incompatible-library': 'off',
			'react-hooks/set-state-in-effect': 'off',
			'react-hooks/refs': 'off',

			// We have deprecated components in the codebase.
			'@typescript-eslint/no-deprecated': 'off',
		},
	},

	{
		name: 'design-system/source-overrides',
		files: ['**/*.?(m)[tj]s?(x)'],
		ignores: ['**/*.stories.ts?(x)'],
		rules: {
			'no-console': 'error',

			'react/button-has-type': 'error',
		},
	},

	internal.configs.recommended,
);
