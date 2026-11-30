import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';
import { beforeAll, describe, expect, it } from 'vitest';

const packageRoot = path.resolve(__dirname, '..');
const skillDir = path.join(packageRoot, 'skills/drivenets-design-system');
const skillDocs = ['SKILL.md', 'setup.md'];

const readSkillDoc = (name: string) => fs.readFileSync(path.join(skillDir, name), 'utf8');

const resolveModule = (fromFile: string, specifier: string) => {
	const base = path.resolve(path.dirname(fromFile), specifier.replace(/\.(js|ts|tsx)$/, ''));
	const candidates = [`${base}.ts`, `${base}.tsx`, path.join(base, 'index.ts'), path.join(base, 'index.tsx')];
	const resolved = candidates.find((candidate) => fs.existsSync(candidate));

	if (!resolved) {
		throw new Error(`Cannot resolve '${specifier}' from ${fromFile}`);
	}

	return resolved;
};

const isExported = (statement: ts.Statement) =>
	ts.canHaveModifiers(statement) &&
	(ts.getModifiers(statement) ?? []).some((modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword);

// Parses barrels without a type checker: a full program over the package is too slow under CI coverage.
const collectExports = (file: string, names = new Set<string>()) => {
	const source = ts.createSourceFile(file, fs.readFileSync(file, 'utf8'), ts.ScriptTarget.Latest);

	for (const statement of source.statements) {
		if (ts.isExportDeclaration(statement)) {
			const clause = statement.exportClause;

			if (clause && ts.isNamedExports(clause)) {
				clause.elements.forEach((element) => names.add(element.name.text));
			} else if (clause) {
				names.add(clause.name.text);
			} else if (statement.moduleSpecifier && ts.isStringLiteral(statement.moduleSpecifier)) {
				collectExports(resolveModule(file, statement.moduleSpecifier.text), names);
			}
		} else if (isExported(statement)) {
			if (ts.isVariableStatement(statement)) {
				statement.declarationList.declarations.forEach(
					(declaration) => ts.isIdentifier(declaration.name) && names.add(declaration.name.text),
				);
			} else if (
				(ts.isFunctionDeclaration(statement) ||
					ts.isClassDeclaration(statement) ||
					ts.isInterfaceDeclaration(statement) ||
					ts.isTypeAliasDeclaration(statement) ||
					ts.isEnumDeclaration(statement)) &&
				statement.name
			) {
				names.add(statement.name.text);
			}
		}
	}

	return names;
};

describe('drivenets-design-system agent skill', () => {
	let packageExports: Set<string>;

	beforeAll(() => {
		packageExports = collectExports(path.join(packageRoot, 'src/index.ts'));
	});

	it.each(skillDocs)('%s names only components the package exports', (name) => {
		const componentNames = new Set(readSkillDoc(name).match(/\bDs[A-Z]\w*/g));
		const unknown = [...componentNames].filter((componentName) => !packageExports.has(componentName));

		expect(unknown).toEqual([]);
	});

	it('setup.md points the AGENTS.md block at the shipped SKILL.md', () => {
		const skillPath = /node_modules\/@drivenets\/design-system\/(\S+\/SKILL\.md)/.exec(
			readSkillDoc('setup.md'),
		)?.[1];

		expect(skillPath).toMatch(/\/SKILL\.md$/);
		expect(fs.existsSync(path.join(packageRoot, skillPath ?? ''))).toBe(true);
	});

	it('the README and the Storybook Overview give the same setup prompt, pointing at the shipped setup.md', () => {
		const readme = fs.readFileSync(path.join(packageRoot, 'README.md'), 'utf8');
		const overview = fs.readFileSync(path.join(packageRoot, 'src/stories/overview.mdx'), 'utf8');

		const readmePrompt = /## AI coding agents[\s\S]*?```text\n([\s\S]*?)\n```/.exec(readme)?.[1];
		const overviewPrompt = /export const agentSetupPrompt = `([\s\S]*?)`;/.exec(overview)?.[1];
		const setupPath = /node_modules\/@drivenets\/design-system\/(\S+\/setup\.md)/.exec(
			readmePrompt ?? '',
		)?.[1];

		expect(readmePrompt).toBeDefined();
		expect(overviewPrompt).toBe(readmePrompt);
		expect(setupPath).toMatch(/\/setup\.md$/);
		expect(fs.existsSync(path.join(packageRoot, setupPath ?? ''))).toBe(true);
	});
});
