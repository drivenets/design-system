import fs from 'node:fs';
import path from 'node:path';

const packageDir = path.join(import.meta.dirname, '../../packages/design-system');
const versionsDir = path.join(packageDir, 'skills/drivenets-design-system-upgrade/versions');
const nextDir = path.join(versionsDir, 'next');

const notes = fs.existsSync(nextDir) ? fs.readdirSync(nextDir).filter((file) => file.endsWith('.md')) : [];

if (notes.length === 0) {
	console.log('No upgrade notes in versions/next.');
	process.exit(0);
}

const { version } = JSON.parse(fs.readFileSync(path.join(packageDir, 'package.json'), 'utf-8')) as {
	version: string;
};
const versionDir = path.join(versionsDir, version);

fs.mkdirSync(versionDir, { recursive: true });

for (const file of notes) {
	const target = path.join(versionDir, file);

	if (fs.existsSync(target)) {
		throw new Error(`Upgrade notes ${version}/${file} already exist.`);
	}

	fs.renameSync(path.join(nextDir, file), target);
	console.log(`Moved upgrade notes ${file} to versions/${version}.`);
}

if (fs.readdirSync(nextDir).length === 0) {
	fs.rmdirSync(nextDir);
}
