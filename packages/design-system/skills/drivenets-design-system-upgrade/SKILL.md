---
name: drivenets-design-system-upgrade
description: Upgrade an app to a newer @drivenets/design-system version — find the upgrade notes for every version between the previous and the installed one, apply them, and check that nothing new breaks. Use after bumping @drivenets/design-system, or when asked to upgrade, update or migrate the design system.
---

# Upgrade `@drivenets/design-system`

This skill ships inside `@drivenets/design-system`. Each release with breaking changes adds upgrade notes for that version under `versions/<version>/`, so the installed package always has the notes for every version up to itself.

Rules for the whole upgrade:

- Make the code compile and behave as before. Do not change what users see.
- Change only what the upgrade needs. Do not refactor, reformat or rename anything else.
- Use the repository's own package manager (the lockfile tells you which) and its own scripts for type check, lint and tests.
- Don't commit anything. Leave every change for the human to review.

## 1. Find the two versions

1. **Installed version:** the `version` in `node_modules/@drivenets/design-system/package.json`. In a monorepo, check each project that depends on the package; they should all have the same version.
2. **Previous version:** the version the app used before this upgrade, from the first of these that has it:
   - the user's request;
   - the version of `@drivenets/design-system` in the lockfile, `package.json` or catalog at `HEAD` (`git show HEAD:<file>`), if the bump is not committed yet;
   - the version before the commit that bumped it (`git log -p` on the lockfile).
3. **Not bumped yet?** If the installed version is still the previous one and the user asked for a newer version (or "the latest"), bump `@drivenets/design-system` in every `package.json` or catalog that pins it, and install. Then read this file again from `node_modules`: the new version may have newer instructions.
4. If you cannot find the previous version, ask the user. If both versions are the same, say there is nothing to upgrade and stop.

## 2. Collect the upgrade notes

1. List the folders in `node_modules/@drivenets/design-system/skills/drivenets-design-system-upgrade/versions/`. Each folder name is a version (`0.30.0`). Ignore `next`: it holds notes for a version that is not released yet.
2. Take every folder whose version is newer than the previous version and not newer than the installed version. Sort them by semantic version, oldest first. Every `.md` file in those folders is one breaking change to apply.
3. Read `node_modules/@drivenets/design-system/CHANGELOG.md` for the same range. Note every breaking change, removal or renamed prop that has no upgrade notes.
4. If no folder is in the range, say so. Still do section 5: the CHANGELOG can list changes that break the app.

Before you edit anything, read every notes file in the range fully. A notes file can name more packages to bump, tooling to change, and TanStack, Ark UI or other agent instructions to read.

## 3. Find the scope and record a baseline

1. Each notes file says how to find the code it affects. List the projects and files in scope for each.
2. Run the type check, lint and unit tests for every project in scope, and save the results per project. You must not add new failures. Failures that already exist are not yours to fix.
3. Run the baseline and the final check the same way, for example in serial or with a longer test timeout. A large suite run in parallel can time out under load, and timeouts then look like new failures.

## 4. Apply the notes

Apply the notes files in version order, oldest first. Do each step of a file in every file in its scope before you go to the next file.

- Follow the steps and the `before` → `after` examples exactly. When this skill and a notes file disagree, the notes file wins.
- **Mocks:** a `jest.mock` / `vi.mock` factory or shared mock of `@drivenets/design-system` must export every name the code now imports, or tests fail with `X is not a function`. Prefer spreading the real module where the mock allows it; a synchronous `vi.mock` factory must become async for this:

  ```ts
  vi.mock('@drivenets/design-system', async (importOriginal) => ({
    ...(await importOriginal<typeof import('@drivenets/design-system')>()),
    DsTable: MockDsTable,
  }));
  ```

- **Tests:** do not weaken or delete an assertion to make it pass. Change only the API it uses.
- **Types:** prefer removing an annotation or explicit generic to adding a cast. Do not add `as unknown as` or `any` in production code. If a test needs one, keep it local and say why in the report.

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

- the previous and the installed version, and the notes files you applied;
- packages and lock files changed;
- the number of files changed for each notes file;
- baseline vs final type check, lint and test results per project;
- every behavior change a notes file asked you to check, with file and line, and what you did;
- every cast (`as unknown as`, `any`) you added, with file and reason;
- breaking changes from the CHANGELOG with no notes, and what you did about each;
- anything you could not migrate, and why.
