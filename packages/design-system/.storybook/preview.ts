import type { Preview } from '@storybook/react-vite';
import type { ArgTypesEnhancer } from 'storybook/internal/types';
import { addons } from 'storybook/preview-api';
import '../src/styles/styles.scss';
import { registerStoryChunkReload } from './chunk-reload';
import { lightTheme } from './themes';

if (import.meta.env.PROD) {
	void addons.ready().then((channel) => {
		registerStoryChunkReload({ channel });
	});
}

// Autodocs labels the props table tab with the function name, which is minified in production.
const nameComponentsForDocs: ArgTypesEnhancer = ({ component, subcomponents, argTypes }) => {
	const documentedSubcomponents = (subcomponents ?? {}) as Record<string, unknown>;

	for (const documented of [component, ...Object.values(documentedSubcomponents)]) {
		const displayName = (documented as { displayName?: string } | undefined)?.displayName;

		if (typeof documented === 'function' && displayName) {
			Object.defineProperty(documented, 'name', { value: displayName });
		}
	}

	return argTypes;
};

const UNRESOLVED_TYPE = /^unknown(\[number\])?$/;

// react-docgen reports types it cannot follow across files as `unknown`.
const hideUnresolvedTypes: ArgTypesEnhancer = ({ argTypes }) => {
	const resolved = { ...argTypes };

	for (const [name, argType] of Object.entries(argTypes)) {
		const summary = argType.table?.type?.summary;

		if (!summary || !UNRESOLVED_TYPE.test(summary)) {
			continue;
		}

		const options = (argType.options ?? []).map((option) =>
			typeof option === 'string' ? `'${option}'` : String(option),
		);
		const type = options.length ? { summary: options.join(' | ') } : undefined;

		resolved[name] = { ...argType, table: { ...argType.table, type } };
	}

	return resolved;
};

const CALLBACK_PROP = /^on[A-Z]/;

const CONTROL_BY_VALUE_TYPE: Partial<Record<string, 'boolean' | 'number' | 'text'>> = Object.freeze({
	boolean: 'boolean',
	number: 'number',
	string: 'text',
});

// Storybook would later give a JSON editor to props whose type react-docgen could not resolve.
const replaceFallbackControls: ArgTypesEnhancer = ({ argTypes, initialArgs }) => {
	const repaired = { ...argTypes };

	for (const [name, argType] of Object.entries(argTypes)) {
		const isResolved = argType.type?.name !== undefined && argType.type.name !== 'other';

		if (isResolved || argType.control !== undefined) {
			continue;
		}

		if (CALLBACK_PROP.test(name)) {
			repaired[name] = { ...argType, control: { disable: true } };
			continue;
		}

		const value: unknown = initialArgs[name];
		const controlType = CONTROL_BY_VALUE_TYPE[typeof value];

		if (controlType) {
			repaired[name] = { ...argType, control: { type: controlType } };
		}
	}

	return repaired;
};

const extractComponentDescription = (component?: { __docgenInfo?: { description?: string } }) =>
	(component?.__docgenInfo?.description ?? '')
		.replace(/^@summary\s+/, '')
		.replaceAll(/\{@link (\S+?)\}/g, '`$1`');

const preview: Preview = {
	tags: ['autodocs'],
	argTypesEnhancers: [nameComponentsForDocs, hideUnresolvedTypes, replaceFallbackControls],
	parameters: {
		// Render function props (e.g. onClick spies) as a stable placeholder in
		// Autodocs "Show code". Avoids leaking minified names/spy internals that
		// vary per production build.
		jsx: {
			functionValue: () => '() => {}',
		},
		docs: {
			theme: lightTheme,
			extractComponentDescription,
		},
		options: {
			storySort: {
				order: [
					'Overview',
					'Guidelines',
					['Colors', 'Typography', 'Layouts', 'Forms', 'Token Migration'],
					'Components',
					'*',
				],
			},
		},
		controls: {
			matchers: {
				color: /(background|color)$/i,
				date: /Date$/i,
			},
		},

		a11y: {
			// 'todo' - show a11y violations in the test UI only
			// 'error' - fail CI on a11y violations
			// 'off' - skip a11y checks entirely
			test: 'todo',
		},
	},
};

export default preview;
