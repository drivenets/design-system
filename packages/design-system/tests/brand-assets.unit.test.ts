import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import packageJson from '../package.json' with { type: 'json' };

const brandDir = './src/assets/brand';

const pngSizes = {
	'dap-favicon-dark-blue-16.png': 16,
	'dap-favicon-dark-blue-32.png': 32,
	'dap-favicon-white-16.png': 16,
	'dap-favicon-white-32.png': 32,
};

const svgFiles = ['dap-favicon-dark-blue.svg', 'dap-favicon-white.svg'];

function readPngSize(file: string) {
	const header = fs.readFileSync(path.join(brandDir, file));

	return { width: header.readUInt32BE(16), height: header.readUInt32BE(20) };
}

describe('Brand assets', () => {
	it('publishes src/assets under the ./assets/* export', () => {
		expect(packageJson.exports['./assets/*']).toBe('./src/assets/*');
		expect(packageJson.files).toContain('./src');
	});

	it('ships only the expected brand files', () => {
		expect(fs.readdirSync(brandDir).toSorted()).toEqual([...Object.keys(pngSizes), ...svgFiles].toSorted());
	});

	it.each(Object.entries(pngSizes))('%s is %ipx square', (file, size) => {
		expect(readPngSize(file)).toEqual({ width: size, height: size });
	});

	it.each(svgFiles)('%s is a 32px viewBox SVG', (file) => {
		const svg = fs.readFileSync(path.join(brandDir, file), 'utf-8');

		expect(svg).toMatch(/^<svg [^>]*viewBox="0 0 32 32"/);
	});
});
