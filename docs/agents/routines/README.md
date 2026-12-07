<!-- cspell:ignore Mmnk Wapw XRTMM -->

# Routines

Scheduled Claude Code sessions that do recurring Design System chores ([AR-100283](https://drivenets.atlassian.net/browse/AR-100283)). They run as local scheduled tasks in the owner's Claude desktop app, each run in its own git worktree of this repo ([Local runs](#local-runs)). Cloud scheduled tasks are turned off for the org, see [Cloud runs](#cloud-runs).

A Routine belongs to one person: it runs as that person and uses their usage, GitHub, Jira and Slack identity. Each Routine here keeps its instructions in this folder and its stored prompt only points to them, so anyone on the team can review a change in a PR, and recreate the Routine under their own account if the owner leaves.

## Current Routines

Schedules are in Europe/Warsaw time, the owner's computer time zone.

| Routine                                     | Schedule                             | What it does                                                                                                                        | Owner            | Status |
| ------------------------------------------- | ------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------- | ---------------- | ------ |
| [Flaky test tracker](flaky-test-tracker.md) | Mondays 07:58                        | Finds flaky tests in `PR Checks`, files Bugs under AR-58393, fixes clear cases, posts to Slack                                      | `@iromanchuk-dn` | on     |
| [Weekly release](weekly-release.md)         | Wednesdays 08:57                     | Merges the Release PR, waits for npm publish, posts the announcement and the DAP bump request                                       | `@iromanchuk-dn` | on     |
| [Request triage](request-triage.md)         | Hourly 07–18 (08–19 Israel), Sun–Fri | Triages DS Bug tickets, asks reporters for missing info, opens fix and feature PRs, follows them until merged and closes the ticket | `@iromanchuk-dn` | on     |

Status mirrors each instructions file's [Routine switch](#routine-switch).

## Routine switch

Every instructions file starts with YAML front matter holding its switch:

```yaml
---
enabled: true
---
```

The stored prompt reads it before following any instructions. Anything other than exactly `enabled: true` (`false`, a typo, a missing line) means off: the run ends at once without running, posting or changing anything.

To pause a Routine, anyone on the team opens a PR that sets `enabled: false` and updates its Status above. `docs/agents/routines/` has no code owners, so any teammate with write access can approve it. Runs read `main` of `drivenets/design-system`, so the pause applies from the next run once merged; a run already in progress finishes. Set it back to `true` the same way.

Every stored prompt starts with this check, with the Routine's name and file path filled in (the worktree guard comes first, so a run never touches the owner's own checkout; the missing-file line comes next, so a deleted file is reported instead of skipped silently):

```text
This is an unattended run: nobody watches this session, so never ask a question or wait for an answer.

If `git rev-parse --path-format=absolute --git-dir --git-common-dir` prints the same path twice, this session is not in its own git worktree: post one message to the Slack channel #design-system-ai-notifications saying "<Routine name>: the scheduled task is not set to run in a worktree, nothing was run", and stop.

Find the git remote whose URL points to drivenets/design-system (`git remote -v`), run `git fetch <that remote> main`, then `git switch --detach <that remote>/main`.

Read docs/agents/routines/<file>.md and the "Local runs" section of docs/agents/routines/README.md.

If <file>.md does not exist, post one message to the Slack channel #design-system-ai-notifications saying "<Routine name>: instructions file docs/agents/routines/<file>.md not found on main, nothing was run", and stop.

If its YAML front matter does not contain exactly `enabled: true`, end the session immediately: do not run anything, post anything or change anything.
```

Not a Routine: dependency updates. Dependabot already covers them (`.github/dependabot.yml`), see the decision on [AR-100283](https://drivenets.atlassian.net/browse/AR-100283).

## Local runs

Rules for every run, on top of its instructions file:

- **Worktree:** the run works only in its own worktree, which starts detached at `main` of `drivenets/design-system`. Never switch, commit or stash in another checkout. Branches for PRs start from that commit.
- **Setup:** the worktree has no `node_modules`. Run `pnpm install --frozen-lockfile` before the first `pnpm` command (`.claude/hooks/cloud-setup.sh` does nothing locally). Before browser tests or screenshots, run `pnpm --filter @drivenets/design-system exec playwright install chromium`, so the Chromium build matches the lockfile.
- **GitHub:** use `gh`, logged in as the owner. Push PR branches with `git push -u <drivenets remote> HEAD` and open PRs with `gh pr create -R drivenets/design-system --base main --head <branch>`. For Routines, this replaces the `origin` push in [`create-pr`](../../../.agents/skills/create-pr/SKILL.md) and the fork rule in [AGENTS.md](../../../AGENTS.md#git--prs), so teammates can push to the branch. Only the Request triage [Screenshots](request-triage.md#settings) branch goes to the owner's fork.
- **Docker:** visual tests (`storybook-visual`) need Docker Desktop running. When `docker info` fails, skip them and say so in the run's report.
- **Auto-fix:** after opening a PR, turn on Auto-fix for it with the app's PR tools, so the app wakes the session on CI failures, review comments and the merge. A wake-up only happens while the app is open; the next run's follow-up step covers what was missed.
- **Missed runs:** a run due while the computer is asleep or the app is closed starts at the next launch. Nothing else catches up, so the instructions must cope with a late or skipped run (the Weekly release skips a late run).

## Flaky test tracker

| Field        | Value                                                                                                                                |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------ |
| Task ID      | `flaky-test-tracker`                                                                                                                 |
| Title        | `Flaky test tracker (design-system)`                                                                                                 |
| Schedule     | `58 7 * * 1`                                                                                                                         |
| Folder       | The owner's checkout of `drivenets/design-system`, worktree on                                                                       |
| Connectors   | Atlassian (Jira), Slack. GitHub through `gh`.                                                                                        |
| Instructions | [flaky-test-tracker.md](flaky-test-tracker.md)                                                                                       |
| Output       | Jira Bugs under [AR-58393](https://drivenets.atlassian.net/browse/AR-58393), `claude/flaky-*` PRs, `#design-system-ai-notifications` |

Stored prompt: the [check](#routine-switch) with `Flaky test tracker` and `flaky-test-tracker.md`, then:

```text
Otherwise run the weekly flaky test tracker for the drivenets/design-system repository and follow the file exactly. It is the source of truth for what to scan, how to confirm, where to file Jira Bugs, when to open fix PRs, and what to post to Slack.
```

## Weekly release

| Field        | Value                                                                                                     |
| ------------ | --------------------------------------------------------------------------------------------------------- |
| Task ID      | `weekly-release`                                                                                          |
| Title        | `Weekly release (design-system)`                                                                          |
| Schedule     | `57 8 * * 3`                                                                                              |
| Folder       | The owner's checkout of `drivenets/design-system`, worktree on                                            |
| Connectors   | Slack. GitHub through `gh`.                                                                               |
| Instructions | [weekly-release.md](weekly-release.md)                                                                    |
| Output       | Merged Release PR, npm packages, `#dap-ask-design-system` announcement, `#design-system-ai-notifications` |

Stored prompt: the [check](#routine-switch) with `Weekly release` and `weekly-release.md`, then:

```text
Otherwise run the weekly Design System release for the drivenets/design-system repository and follow the file exactly. It is the source of truth for when to skip, how to release, what to post to Slack and what to report.
```

## Request triage

| Field        | Value                                                                                                                   |
| ------------ | ----------------------------------------------------------------------------------------------------------------------- |
| Task ID      | `request-triage`                                                                                                        |
| Title        | `Request triage (design-system)`                                                                                        |
| Schedule     | `0 7-18 * * 0-5`                                                                                                        |
| Model        | Opus 5.5 (`claude-opus-5-5`): in shadow tests Sonnet stopped after writing a failing test, Opus finished the fix        |
| Folder       | The owner's checkout of `drivenets/design-system`, worktree on                                                          |
| Connectors   | Atlassian (Jira), Figma, Slack. GitHub through `gh`; screenshots go to the owner's fork (`iromanchuk-dn/design-system`) |
| Instructions | [request-triage.md](request-triage.md)                                                                                  |
| Output       | Comments and `ds-bot*` labels on DS Bug tickets, `claude/ar-*` PRs labeled `ds-bot`, `#design-system-ai-notifications`  |

Stored prompt: the [check](#routine-switch) with `Request triage` and `request-triage.md`, then:

```text
Otherwise run the hourly request triage for the drivenets/design-system repository and follow the file exactly. It is the source of truth for which Jira tickets to pick up, what to ask reporters, what to implement and how to open PRs. Its Mode setting decides whether you may write anything.
```

Extra setup for this Routine: the owner needs a Figma Dev or Full seat in the Drivenets Figma org (a View seat allows only a few MCP calls a month), and the `ds-bot` label must exist in the GitHub repo (`gh label create ds-bot -R drivenets/design-system --description "Opened by the Request triage Routine"`). PR screenshots go to the owner's fork: put its name in the Screenshots setting of [request-triage.md](request-triage.md#settings). To test changes, set the Mode to `shadow` in a PR and use **Run now**: it processes only the shadow tickets and writes nothing.

## Creating or taking over a Routine

Do this when setting a Routine up for the first time, or when its owner leaves and someone else takes it over. The new owner needs:

- The Claude desktop app, open on a computer that is awake during the Routine's schedule.
- A checkout of `drivenets/design-system` with a remote that points to it, and `gh` logged in with write access to the repo.
- The Atlassian and Slack connectors (and Figma for Request triage) connected in the app.
- Membership in `#design-system-ai-notifications` (a private channel), so their Slack connector can post there.

Then, in the app's **Scheduled** list (or by asking Claude to create a scheduled task):

1. Task ID, title, schedule and stored prompt: copy them from the Routine's section above. Convert the schedule if the computer isn't on Europe/Warsaw time.
2. Folder: the checkout. Turn on **worktree**, so each run gets its own worktree; without it, the run stops at the worktree guard.
3. Permission mode: one that doesn't stop for approvals (Auto), since nobody answers them. Model: as the table says, else the default.
4. Save, then **Run now** once, approve any tool prompts the first run shows so later runs don't stop on them, and check the Slack message and any tickets it filed.
5. Update the Owner in this file in a PR. Tickets the Routine files are assigned to its owner automatically, so nothing else changes.

The previous owner should pause or delete their copy, so the Routine doesn't run twice.

## Changing a Routine

- **What it does:** edit its instructions file in a PR. The next run reads `main`, so the change applies once merged.
- **Schedule, title, model or prompt:** the owner edits the task in the app's Scheduled list, then updates the table here.
- **Pause:** anyone flips its [Routine switch](#routine-switch) in a PR. The owner can also pause the task in the app; note that here if it's longer than a week, since the repo switch won't show it.

## Cloud runs

Until 2026-11-30 the Routines ran as cloud scheduled tasks in the shared `design-system` [cloud environment](../cloud-environment.md) (trigger IDs `trig_01M5SrYsBEiQzf3oShPPK5hX`, `trig_01X45TtWapwQbXRTMM88H1rj`, `trig_01KF3kEy9z9exh4Mmnk6u7PP`). Cloud scheduled tasks were then turned off for the org, and they moved to local runs ([AR-122389](https://drivenets.atlassian.net/browse/AR-122389)). If they come back, the cloud setup is in this file's history; the instructions files still work in a cloud session.

## Limits

- A run is an unattended Claude session: it only does what the instructions allow, and everything it creates is a PR or a ticket for people to review. It never merges, except the Weekly release Routine, which approves and merges only the Release PR, and only when every required check is green.
- Runs use the owner's usage limits, and only happen while the owner's computer is awake and the app is open.
