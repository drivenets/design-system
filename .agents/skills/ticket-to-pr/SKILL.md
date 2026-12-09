---
name: ticket-to-pr
description: Take one Jira ticket or markdown ticket all the way to an open pull request — clarify gaps up front, plan, build, verify, review and fix in a loop until green, then open the PR and watch CI. The single entry point for ticket work, so every PR goes through the same gates. Use when the user says "ticket to PR", "ship AR-1234", "take this ticket to a PR", or gives a Jira key or tasks/*.md and wants a PR at the end.
---

# Ticket to PR

One flow every developer runs the same way. It only chains existing skills — read each linked skill **fully** before the step that uses it, and don't restate its rules here. **All questions happen in Step 1.** After the go-ahead, run to the PR without stopping unless a step below says to stop.

## Input

A Jira key (`AR-1234`), a Jira URL, or a path to a markdown ticket. Nothing given → ask for it.

## Step 1 — Intake and clarify (the only interactive step)

1. Load the ticket: a file → read it; a Jira key → fetch it with the Atlassian MCP (description, attachments, Figma links); no MCP → ask the user to paste it.
2. Check it has: a goal, observable acceptance criteria, scope and out-of-scope, a design source for visual work, and a size (small fix or feature).
3. Any gap or contradiction → [grill-me](../grill-me/SKILL.md) on the gaps only: one question at a time, each with your recommended answer. Answer from the codebase or the DS MCP instead of asking when you can.
4. Write `tasks/<KEY>-<slug>.md` with [to-plan](../to-plan/SKILL.md). A file that already has **Steps** and **Skills per step** stays as it is.
5. Restate in one block: goal, acceptance criteria, route (below), branch name. Get one go-ahead — the last question of the run.

| Ticket                                       | Route                              |
| -------------------------------------------- | ---------------------------------- |
| Small bug or tweak to existing code          | [fix](../fix/SKILL.md)             |
| Feature, new component, anything with a plan | [implement](../implement/SKILL.md) |

## Step 2 — Branch

Branch off upstream `main` per [AGENTS.md#git--prs](../../../AGENTS.md#git--prs). On a branch for this key already → keep it. Unrelated uncommitted changes → stop and ask.

## Step 3 — Build

Run the route's skill through its **Verify** step (`implement` Steps 0b–4, `fix` Steps 0–4), before screenshots included. Its "leave uncommitted" and "open the PR when asked" lines don't apply: this run is the ask.

## Step 4 — Gates (identical for every PR)

Run [pr-prep](../pr-prep/SKILL.md): `pnpm agent:check --full`, the `ds-review` subagent, the changeset wording. The review is **always** the `ds-review` subagent in a fresh context, never a self-review in this context — that is what makes reviews comparable across developers.

- Fix every review finding. Defer one only with a reason, and put the reason in the PR's "Notes for reviewers".
- Any red → fix → re-run Step 4.

**Loop limits:** at most 3 rounds. The same failure twice → [diagnose](../diagnose/SKILL.md) before the next attempt. Still red after round 3 → stop and report what fails and what was tried.

**Never get green by weakening a check:** no skipped or deleted tests, no removed assertions, no new `eslint-disable` / `@ts-expect-error`, no lowered thresholds, no updated visual baselines the ticket didn't ask for.

## Step 5 — Commit

`type(scope): description [KEY]` per [AGENTS.md#git--prs](../../../AGENTS.md#git--prs). Later fixes are new commits — no amend, squash or force-push.

## Step 6 — Open the PR

[create-pr](../create-pr/SKILL.md): its gates are already green from Step 4; screenshots, template body, ready for review.

## Step 7 — CI loop

```bash
gh pr checks <pr-url> --watch
gh run view <run-id> --log-failed   # on a red job
```

Red → fix → Step 4 → new commit → push → `pnpm review:stamp --pr <number>`. Same loop limits as Step 4. The Review Stamp check comments ✅ only when the stamp matches the pushed diff. Reviewer comments are out of scope; pick them up later with [get-pr-comments](../get-pr-comments/SKILL.md).

## Report

PR URL · acceptance criterion → test · gate results · anything deferred or not verified (for example visual tests without the Playwright server).

## Done when

- [ ] Every acceptance criterion maps to a passing test (or `fix`'s style-only exception is stated)
- [ ] `pr-prep` is all PASS, with `ds-review` findings fixed or deferred with a reason
- [ ] PR is open with before/after screenshots when the diff changes what renders
- [ ] CI is green, or the run stopped at a loop limit and said why
