---
name: drivenets-design-system-upgrade
description: Upgrade an app to a newer @drivenets/design-system version — find the upgrade notes for every version between the previous and the new one, apply them, and check that nothing new breaks. Use after bumping @drivenets/design-system, or when asked to upgrade, update or migrate the design system.
---

# Upgrade `@drivenets/design-system`

This skill ships inside `@drivenets/design-system`. Each release with breaking changes adds upgrade notes for that version under `versions/<version>/`, so the installed package always has the notes for every version up to itself.

Rules for the whole upgrade:

- Make the code compile and behave as before. Do not change what users see.
- Change only what the upgrade needs. Do not refactor, reformat or rename anything else.
- Use the repository's own package manager (the lockfile tells you which) and its own scripts for type check, lint and tests.
- Don't commit anything. Leave every change for the human to review.

**The installed package** is the `node_modules/@drivenets/design-system` folder of a project that depends on it. In a monorepo it is often not at the repository root but under the project, for example `libs/web/node_modules/@drivenets/design-system`. Paths below starting with `<package>/` are relative to that folder.

## 1. Find the two versions

1. **Previous version:** the version the app used before this upgrade, from the first of these that has it:
   - the user's request;
   - `@drivenets/design-system` in the `package.json` files or catalog (`pnpm-workspace.yaml`, `.yarnrc.yml`, …) at `HEAD`: `git show HEAD:<file>`. Use these, not the installed lockfile, which may already have the new version;
   - the version before the commit that bumped it (`git log -p` on those files).
2. **Not bumped yet?** If the user asked for a newer version (or "the latest") and it is not installed, first record a baseline (section 3, steps 2 and 3) for every project that depends on `@drivenets/design-system`: the notes that narrow the scope come with the new version. Then bump `@drivenets/design-system` in every `package.json` or catalog that pins it, and install. Then read this file again from `<package>/skills/drivenets-design-system-upgrade/SKILL.md`: the new version may have newer instructions.
3. **New version:** the `version` in `<package>/package.json`. In a monorepo, check each project that depends on the package; they should all have the same version.
4. If you cannot find the previous version, ask the user. If both versions are the same, say there is nothing to upgrade and stop.

## 2. Collect the upgrade notes

1. List the folders in `<package>/skills/drivenets-design-system-upgrade/versions/`. Each folder name is a version, such as `0.30.0`. Ignore `next`: it holds notes for a version that is not released yet.
2. Take every folder whose version is greater than the previous version and less than or equal to the new version. A folder equal to the previous version is already applied: skip it. For example, from `0.28.0` to `0.30.0` you apply `0.29.0` and `0.30.0`, not `0.28.0`. Sort them by semantic version, oldest first. Every `.md` file in those folders is one breaking change to apply.
3. Read `<package>/CHANGELOG.md` for the same range. Note every breaking change, removal or renamed prop that has no upgrade notes.
4. If no folder is in the range, say so. Still do section 5: the CHANGELOG can list changes that break the app.

Before you edit anything, read every notes file in the range fully. A notes file can name more packages to bump, tooling to change, and TanStack, Ark UI or other agent instructions to read.

## 3. Find the scope and record a baseline

1. Each notes file says how to find the code it affects. List the projects and files in scope for each.
2. Run the type check, lint and unit tests for every project in scope, and save the results per project. You must not add new failures. Failures that already exist are not yours to fix.
3. Run the baseline and the final check the same way, for example in serial or with a longer test timeout. A large suite run in parallel can time out under load, and timeouts then look like new failures. If a task runner skips tests because a dependent task fails at baseline, run the tests without task dependencies.
4. **If the new version is already installed**, the baseline already contains failures that the upgrade causes, such as test suites that no longer load. Record it anyway and say so in the report. Treat a baseline failure as yours when a notes file or the CHANGELOG range explains it.

When you compare two runs, compare errors by file and message, not by line, and expect messages to change when a notes file renames a type (`ColumnDef` → `DsColumnDef`). A test suite that starts loading again adds test names that were not in the baseline; they are not new failures unless they fail.

## 4. Apply the notes

Apply the notes files in version order, oldest first. Do each step of a file in every file in its scope before you go to the next file.

- Follow the steps and the `before` → `after` examples exactly. When this skill and a notes file disagree, the notes file wins.
- Search the whole repository for each rename, not only files that import `@drivenets/design-system`. Tests and mocks often read the old names from plain objects.
- **Types:** prefer removing an annotation or explicit generic to adding a cast. Do not add `as unknown as` or `any` in production code. If a test needs one, keep it local and say why in the report.
- **Tests:** do not weaken or delete an assertion to make it pass. Change only the API it uses.

### Mocks of `@drivenets/design-system`

A mock must export every name the code now imports, or tests fail with `X is not a function`. Mocks are `jest.mock` / `vi.mock` factories and shared mock modules (`__mocks__/`, `test-utils/…`); edit the factory for `@drivenets/design-system`, not a neighboring one. Prefer spreading the real module where the mock allows it:

```ts
// Vitest: a synchronous factory must become async
vi.mock('@drivenets/design-system', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@drivenets/design-system')>()),
  DsTable: MockDsTable,
}));

// Jest: type requireActual, or strict specs fail with an implicit `any`
jest.mock('@drivenets/design-system', () => ({
  ...jest.requireActual<Record<string, unknown>>('@drivenets/design-system'),
  DsTable: MockDsTable,
}));
```

Loading the real module needs the same Jest setup as the app's other specs that load it, for example the shared preset's polyfills such as `TextEncoder`. Projects with their own Jest preset (`preset: 'ts-jest'`) do not get the shared one; add the setup there.

## 5. Fix what else broke

Run the type check, lint and unit tests for every project in scope, and compare them with the baseline.

- Fix every new failure that an applied notes file explains.
- For a new failure that no notes file explains, find its cause in the CHANGELOG range (section 2.3) and the installed types and JSDoc. Fix it when the fix is clear and keeps behavior the same. When it is not, for example a removed feature with no replacement or a change users would see, don't guess: list it in the report.

## 6. Verify

1. Type check, lint and unit tests: no new failures compared with the baseline.
2. Search for the leftovers each notes file lists. Fix every hit, or say in the report why it stays.
3. If the repository has a build, build at least one app that uses each changed component.

## 7. Report

Leave all changes uncommitted. Finish with a short report:

- the previous and the new version, and the notes files you applied;
- packages and lock files changed;
- the number of files changed for each notes file;
- baseline vs final type check, lint and test results per project, and whether the baseline was recorded before or after the bump;
- every behavior change a notes file asked you to check, with file and line, and what you did;
- every cast (`as unknown as`, `any`) you added, with file and reason;
- breaking changes from the CHANGELOG with no notes, and what you did about each;
- anything you could not migrate, and why.
