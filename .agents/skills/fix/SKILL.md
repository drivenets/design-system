---
name: fix
description: Fast path for a small bug or adjustment in the design system — regression test, minimal fix, verify. Lightweight sibling to implement, with no ticket file. Use when the user reports a bug, says something is off/broken, or asks for a small tweak to an existing component. Load it before reading the code, in plan mode too.
---

# Fix (small bug / adjustment)

The fast path for small changes to **existing** code. No ticket file, no plan gate, no grilling. One vertical slice: pin the bug, fix it, prove it stays fixed.

For net-new features or ticket-driven work, use [implement](../implement/SKILL.md) instead. For pure style/cleanup with no behavior change, use [deslop](../deslop/SKILL.md).

## Step 0 — Restate

One line: expected vs actual (bug) or before vs after (adjustment). Name the component/file. If you can't state it crisply, ask — don't guess.

Visible bug or adjustment → capture the broken state now, before any edit, and upload it ([create-pr screenshots](../create-pr/SCREENSHOTS.md)). Report the URLs with the fix for the PR.

## Step 1 — Reproduce

- Behavior bug with an unclear cause → escalate to [diagnose](../diagnose/SKILL.md) (reproduce → minimize → hypothesize → instrument), then come back.
- Obvious repro (visual off-by, wrong prop default, clear logic slip) → skip `diagnose`, go straight to Step 2.

## Step 2 — Regression test first (do not skip)

Write ONE failing test that pins the bug via the public interface ([tdd](../tdd/SKILL.md), [browser-tests](../browser-tests/SKILL.md) for interaction). It must fail for the right reason **before** you touch the fix. A fix without a test that would have caught the bug is not done.

Exception: pure style-only adjustment with no behavioral contract (e.g. a token/spacing tweak) — a `*.browser.test.tsx` may not apply; say so explicitly and rely on Step 4 + visual check instead.

## Step 3 — Minimal fix

Smallest change that turns the test green. No refactoring past the bug, no drive-by "while I'm here" edits (open a separate `fix` for those). Root cause, not a patch over the symptom.

## Step 4 — Verify (do not skip)

`ds-verifier` subagent (readonly) — lint, typecheck, tests on **changed paths only** per [AGENTS.md#code-quality-checkers](../../../AGENTS.md#code-quality-checkers). Never mark done while red.

## Step 5 — Wrap

- Changeset: patch-level, one user-facing sentence ("Fix X in Ds{Name}") — [AGENTS.md](../../../AGENTS.md#comments--changesets). Remind the user to run `pnpm changelog` if none exists.
- [pr-prep](../pr-prep/SKILL.md) — full checks and the `ds-review` subagent (the one review step). Fix its findings and re-run it.
- Leave changes uncommitted (per repo branch rules) unless the user asks to commit; open the PR with [create-pr](../create-pr/SKILL.md).
- Report: bug → test → fix in one block, plus checker results.

## Done when

- [ ] A test fails before the fix and passes after (or style-only exception stated)
- [ ] Fix is minimal and addresses root cause
- [ ] `ds-verifier` is green on changed paths
- [ ] `pr-prep` passes, with `ds-review` findings resolved or deferred with a reason
- [ ] Patch changeset added (or gap reported)
