import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { parseArgs } from 'node:util';

type PullRequest = {
	body: string;
	baseRefName: string;
	headRefOid: string;
};

const ROOT_DIR = path.resolve(import.meta.dirname, '../../');
const UPSTREAM_REPO = 'drivenets/design-system';
const UPSTREAM_REPO_PATTERN = /[:/]drivenets\/design-system(\.git)?$/;
const STAMP_PATTERN = /<!-- ds-review: patch=([0-9a-f]{40}) head=([0-9a-f]{7,40}) -->/;
const COMMENT_TAG = '<!-- ds-review-check -->';
const OUTPUT_MAX_BYTES = 256 * 1024 * 1024;

// Local and CI hashes must match: drop env and global config, and pin every setting or attribute that shapes the diff.
const PATCH_ENV = {
	...Object.fromEntries(Object.entries(process.env).filter(([key]) => !/^GIT_(CONFIG|DIFF_OPTS)/.test(key))),
	GIT_CONFIG_GLOBAL: '/dev/null',
	GIT_CONFIG_NOSYSTEM: '1',
};
const DIFF_ARGS = [
	'-c',
	'core.quotePath=true',
	'-c',
	'core.attributesFile=/dev/null',
	'-c',
	'core.bigFileThreshold=512m',
	'-c',
	'diff.renameLimit=1000',
	'-c',
	'diff.suppressBlankEmpty=false',
	'diff',
	'--text',
	'--no-ext-diff',
	'--no-color',
	'--no-textconv',
	'--no-relative',
	'--full-index',
	'--find-renames',
	'--diff-algorithm=myers',
	'--indent-heuristic',
	'--inter-hunk-context=0',
	'--submodule=short',
	'--src-prefix=a/',
	'--dst-prefix=b/',
	'--unified=3',
];

const { values } = parseArgs({
	options: {
		pr: { type: 'string' },
		base: { type: 'string' },
		check: { type: 'boolean', default: false },
	},
});

if (values.check) {
	check();
} else {
	stamp(values.pr, values.base);
}

function stamp(pr: string | undefined, baseOverride: string | undefined) {
	if (git('status', '--porcelain', '--untracked-files=no')) {
		fail('Commit your changes first: the stamp covers the committed diff only.');
	}

	const pullRequest = pr === undefined ? undefined : { id: pr, ...readPullRequest(pr) };

	if (pullRequest && pullRequest.headRefOid !== git('rev-parse', 'HEAD')) {
		fail(`Push first: your HEAD isn't the head of PR ${pullRequest.id}.`);
	}

	const baseBranch = baseOverride ?? pullRequest?.baseRefName ?? 'main';
	const marker = `<!-- ds-review: patch=${patchId(findBase(baseBranch), 'HEAD')} head=${git('rev-parse', '--short', 'HEAD')} -->`;

	if (!pullRequest) {
		console.log(marker);
		return;
	}

	const nextBody = STAMP_PATTERN.test(pullRequest.body)
		? pullRequest.body.replace(STAMP_PATTERN, marker)
		: `${pullRequest.body.trimEnd()}\n\n${marker}\n`;

	gh(['pr', 'edit', pullRequest.id, '-R', UPSTREAM_REPO, '--body-file', '-'], nextBody);
	console.log(`Stamped PR ${pullRequest.id}: ${marker}`);
}

function check() {
	const headSha = requireEnv('HEAD_SHA');
	const repo = requireEnv('GITHUB_REPOSITORY');
	const prNumber = requireEnv('PR_NUMBER');
	const [, stampedPatch, stampedHead = ''] = STAMP_PATTERN.exec(process.env.PR_BODY ?? '') ?? [];
	const fixHint = `Run \`/pr-prep\` (or the \`ds-review\` subagent), fix its findings, push, then \`pnpm review:stamp --pr ${prNumber}\`.`;

	// The workflow checks out the base branch tip, the same base the local stamp diffs against.
	const currentPatch = patchId(git('merge-base', 'HEAD', headSha), headSha);
	const isCurrent = stampedPatch === currentPatch;

	let message: string;

	if (!stampedPatch) {
		message = `🔴 **No review stamp.** This PR has no local \`ds-review\` stamp. ${fixHint}`;
	} else if (isCurrent) {
		message = `✅ **Reviewed locally.** The review stamp matches this exact diff (stamped at \`${stampedHead}\`).`;
	} else {
		message = `🔴 **Review out of date.** The review stamp is from \`${stampedHead}\`, and the diff changed after that (CI hash \`${currentPatch}\`, ${git('--version')}). ${fixHint}`;
	}

	console.log(message);

	try {
		upsertComment(repo, prNumber, `${COMMENT_TAG}\n${message}`);
	} catch (error) {
		if (process.env.HEAD_REPO === repo) {
			throw error;
		}

		// Fork PRs get a read-only token: the check result still counts.
		console.warn("Couldn't comment on the fork PR.");
	}

	if (!isCurrent) {
		process.exitCode = 1;
	}
}

function patchId(base: string, head: string) {
	const diff = execFileSync('git', [...DIFF_ARGS, base, head], {
		cwd: ROOT_DIR,
		env: PATCH_ENV,
		maxBuffer: OUTPUT_MAX_BYTES,
	});

	const id = execFileSync('git', ['patch-id', '--stable'], {
		cwd: ROOT_DIR,
		encoding: 'utf8',
		env: PATCH_ENV,
		input: diff,
		maxBuffer: OUTPUT_MAX_BYTES,
	}).split(' ')[0];

	return id || fail(`No changes between ${base} and ${head}.`);
}

function readPullRequest(pr: string) {
	return JSON.parse(
		gh(['pr', 'view', pr, '-R', UPSTREAM_REPO, '--json', 'body,baseRefName,headRefOid']),
	) as PullRequest;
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
	} catch (error) {
		fail(`Can't fetch ${upstream}/${baseBranch}:\n${error instanceof Error ? error.message : String(error)}`);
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
