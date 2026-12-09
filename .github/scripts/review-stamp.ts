import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { parseArgs } from 'node:util';

const ROOT_DIR = path.resolve(import.meta.dirname, '../../');
const UPSTREAM_REPO = 'drivenets/design-system';
const UPSTREAM_REPO_PATTERN = /[:/]drivenets\/design-system(\.git)?$/;
const STAMP_PATTERN = /<!-- ds-review: patch=([0-9a-f]{40}) head=([0-9a-f]{7,40}) -->/;
const COMMENT_TAG = '<!-- ds-review-check -->';
const OUTPUT_MAX_BYTES = 256 * 1024 * 1024;

// Pinned so local git config (prefixes, diff algorithm, renames) can't change the hash CI computes.
const DIFF_ARGS = [
	'diff',
	'--no-ext-diff',
	'--no-color',
	'--no-textconv',
	'--no-relative',
	'--find-renames',
	'--diff-algorithm=myers',
	'--indent-heuristic',
	'--src-prefix=a/',
	'--dst-prefix=b/',
	'--unified=3',
];

const { values } = parseArgs({
	options: {
		pr: { type: 'string' },
		base: { type: 'string', default: 'main' },
		check: { type: 'boolean', default: false },
	},
});

if (values.check) {
	check();
} else {
	stamp(values.base, values.pr);
}

function stamp(baseBranch: string, pr: string | undefined) {
	if (git('status', '--porcelain', '--untracked-files=no')) {
		fail('Commit your changes first: the stamp covers the committed diff only.');
	}

	const marker = `<!-- ds-review: patch=${patchId(findBase(baseBranch), 'HEAD')} head=${git('rev-parse', '--short', 'HEAD')} -->`;

	if (!pr) {
		console.log(marker);
		return;
	}

	const body = gh(['pr', 'view', pr, '-R', UPSTREAM_REPO, '--json', 'body', '-q', '.body']);
	const nextBody = STAMP_PATTERN.test(body)
		? body.replace(STAMP_PATTERN, marker)
		: `${body.trimEnd()}\n\n${marker}\n`;

	gh(['pr', 'edit', pr, '-R', UPSTREAM_REPO, '--body-file', '-'], nextBody);
	console.log(`Stamped PR ${pr}: ${marker}`);
}

function check() {
	const baseSha = requireEnv('BASE_SHA');
	const headSha = requireEnv('HEAD_SHA');
	const repo = requireEnv('GITHUB_REPOSITORY');
	const prNumber = requireEnv('PR_NUMBER');
	const [, stampedPatch, stampedHead = ''] = STAMP_PATTERN.exec(process.env.PR_BODY ?? '') ?? [];
	const fixHint = `Run \`/pr-prep\` (or the \`ds-review\` subagent), fix its findings, push, then \`pnpm review:stamp --pr ${prNumber}\`.`;

	let message: string;

	if (!stampedPatch) {
		message = `🔴 **No local review.** This PR has no \`ds-review\` stamp. ${fixHint}`;
	} else if (stampedPatch === patchId(git('merge-base', baseSha, headSha), headSha)) {
		message = `✅ **Reviewed locally.** \`ds-review\` ran on this exact diff (stamped at \`${stampedHead}\`).`;
	} else {
		message = `🔴 **Review out of date.** \`ds-review\` ran at \`${stampedHead}\`, and the diff changed after that. ${fixHint}`;
	}

	upsertComment(repo, prNumber, `${COMMENT_TAG}\n${message}`);
	console.log(message);
}

function patchId(base: string, head: string) {
	const diff = execFileSync('git', [...DIFF_ARGS, base, head], {
		cwd: ROOT_DIR,
		encoding: 'utf8',
		maxBuffer: OUTPUT_MAX_BYTES,
	});

	const id = execFileSync('git', ['patch-id', '--stable'], {
		cwd: ROOT_DIR,
		encoding: 'utf8',
		input: diff,
		maxBuffer: OUTPUT_MAX_BYTES,
	}).split(' ')[0];

	return id || fail(`No changes between ${base} and ${head}.`);
}

function upsertComment(repo: string, prNumber: string, body: string) {
	const existingId = gh([
		'api',
		`repos/${repo}/issues/${prNumber}/comments`,
		'--paginate',
		'--jq',
		`.[] | select(.user.login == "github-actions[bot]" and (.body | startswith("${COMMENT_TAG}"))) | .id`,
	]).split('\n')[0];

	if (existingId) {
		gh(['api', '-X', 'PATCH', `repos/${repo}/issues/comments/${existingId}`, '-f', `body=${body}`]);
	} else {
		gh(['api', `repos/${repo}/issues/${prNumber}/comments`, '-f', `body=${body}`]);
	}
}

function findBase(baseBranch: string) {
	const upstream =
		git('remote', '-v')
			.split('\n')
			.map((line) => line.split(/\s+/))
			.find(
				([, url, kind]) => kind === '(fetch)' && url !== undefined && UPSTREAM_REPO_PATTERN.test(url),
			)?.[0] ?? fail(`No git remote points at ${UPSTREAM_REPO}. Add one, then rerun.`);

	try {
		git('fetch', '-q', upstream, baseBranch);
	} catch {
		fail(`Can't fetch ${upstream}/${baseBranch}. Check the --base branch name.`);
	}

	return git('merge-base', 'HEAD', `${upstream}/${baseBranch}`);
}

function requireEnv(name: string) {
	return process.env[name] || fail(`Missing ${name}.`);
}

function git(...args: string[]) {
	return execFileSync('git', args, {
		cwd: ROOT_DIR,
		encoding: 'utf8',
		stdio: 'pipe',
		maxBuffer: OUTPUT_MAX_BYTES,
	}).trim();
}

function gh(args: string[], input?: string) {
	return execFileSync('gh', args, {
		cwd: ROOT_DIR,
		encoding: 'utf8',
		input,
		maxBuffer: OUTPUT_MAX_BYTES,
	}).trim();
}

function fail(message: string): never {
	console.error(message);
	process.exit(1);
}
