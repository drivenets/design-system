import { describe, expect, it } from 'vitest';
import { getManifestComponents } from './components-manifest';

// An entry with a docgen `error` has no props, so the DS MCP `docs-show` tool can't show its API.
const components = await getManifestComponents();

describe('components manifest', () => {
	it.each(components.map((component) => [component.id, component] as const))(
		'%s has no docgen error',
		(_id, component) => {
			expect(component.error).toBeUndefined();
		},
	);
});
