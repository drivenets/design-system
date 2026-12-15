import { existsSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';

const DESIGN_SYSTEM_PACKAGE = '@drivenets/design-system';
const DEPENDENCY_FIELDS = ['dependencies', 'devDependencies', 'peerDependencies', 'optionalDependencies'];
// The repo root holds the lockfile; installs above it belong to other projects or to nobody.
const REPO_ROOT_MARKERS = [
	'.git',
	'pnpm-lock.yaml',
	'package-lock.json',
	'npm-shrinkwrap.json',
	'yarn.lock',
	'bun.lock',
	'bun.lockb',
];

export interface ManifestsSourceOptions {
	manifestsDir?: string | undefined;
	manifestsUrl?: string | undefined;
	/**
	 * Where to look for the installed design system. The nearest `package.json` must list it, and it is looked up in
	 * `node_modules` from that project up to its repo root.
	 */
	projectDir: string;
}

export interface ManifestsSource {
	manifestsDir?: string | undefined;
	manifestsUrl?: string | undefined;
	/**
	 * Tells agents which design-system version the docs describe.
	 */
	note?: string | undefined;
}

export function resolveManifestsSource(opts: ManifestsSourceOptions): ManifestsSource {
	if (opts.manifestsDir) {
		return { manifestsDir: opts.manifestsDir };
	}

	if (opts.manifestsUrl) {
		return { manifestsUrl: opts.manifestsUrl };
	}

	const installed = findInstalledDesignSystem(opts.projectDir);

	if (installed && existsSync(join(installed.manifestsDir, 'components.json'))) {
		return {
			manifestsDir: installed.manifestsDir,
			note: `Docs match ${DESIGN_SYSTEM_PACKAGE} ${installed.version} installed in this project.`,
		};
	}

	const fallbackNote = installed
		? `the project has ${DESIGN_SYSTEM_PACKAGE} ${installed.version}, so some components or props may not exist in that version.`
		: `${DESIGN_SYSTEM_PACKAGE} wasn't found in this project, so some components or props may not exist in the version it uses.`;

	return { note: `Docs come from unreleased main on GitHub Pages; ${fallbackNote}` };
}

function findInstalledDesignSystem(startDir: string) {
	const projectDir = findUp(resolve(startDir), (dir) => existsSync(join(dir, 'package.json')));

	if (!projectDir) {
		return undefined;
	}

	const projectPackage = readPackageJson(join(projectDir, 'package.json'));

	if (!DEPENDENCY_FIELDS.some((field) => DESIGN_SYSTEM_PACKAGE in Object(projectPackage?.[field]))) {
		return undefined;
	}

	const repoRoot =
		findUp(projectDir, (dir) => REPO_ROOT_MARKERS.some((marker) => existsSync(join(dir, marker)))) ??
		projectDir;

	for (let dir = projectDir; ; dir = dirname(dir)) {
		const packageDir = join(dir, 'node_modules', DESIGN_SYSTEM_PACKAGE);
		const installed = readPackageJson(join(packageDir, 'package.json'));

		if (installed) {
			return { version: String(installed.version), manifestsDir: join(packageDir, 'manifests') };
		}

		if (dir === repoRoot) {
			return undefined;
		}
	}
}

function findUp(startDir: string, matches: (dir: string) => boolean): string | undefined {
	for (let dir = startDir; ; dir = dirname(dir)) {
		if (matches(dir)) {
			return dir;
		}

		if (dirname(dir) === dir) {
			return undefined;
		}
	}
}

function readPackageJson(path: string): Record<string, unknown> | undefined {
	try {
		return JSON.parse(readFileSync(path, 'utf8')) as Record<string, unknown>;
	} catch {
		// Missing or broken: a half-finished install shouldn't stop the server, since the hosted docs still work.
		return undefined;
	}
}
