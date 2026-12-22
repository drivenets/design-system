---
name: jira-epic
description: Creates a design-system feature request in Jira project AR as one Epic split into Stories that each ship on their own, scored with dap-ticket-scorer, with the Epic's Dev Initial SPs equal to the sum of its Stories' Story Points.
disable-model-invocation: true
---

<!-- cspell:ignore customfield -->

# Jira epic

In the DS team, **one feature request = one Epic**, split into **Stories that each ship on their own**. The Epic is what the roadmap and the sprint report track; its Stories are what people pick up and deliver, so several people can work on one Epic, and whoever starts an unassigned Story takes it. Field ids: [docs/agents/jira.md](../../../docs/agents/jira.md); DS values and lookup queries: [REFERENCE.md](REFERENCE.md).

| Field       | Epic                                                                   | Story                                                                       |
| ----------- | ---------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| Summary     | `DAP \| Design System \| <feature>`                                    | `DAP \| Design System \| <feature>: <slice>` (one-slice Epic: same as Epic) |
| Description | problem, outcome, scope, acceptance criteria, optional technical notes | the slice's goal, acceptance criteria, scope, its own technical notes       |
| Sprint      | Sprint; Planned Sprints (edit after create; Targeted Sprint follows)   | Sprint only, same as Epic                                                   |
| Estimate    | Dev Initial SPs = sum of its Stories' Story Points                     | Story Points from `dap-ticket-scorer`                                       |
| Parent      | Initiative, if the feature has one                                     | the Epic                                                                    |
| Assignee    | only if the user names one                                             | only if the user names one                                                  |
| Other       | Team, component, Epic Type, Prod_Target_Version, priority              | Team, component, Epic Type, priority                                        |

Several Epics that ship one larger goal go under an **Initiative**. Epics can't parent Epics.

## Inputs

Ask only for what is missing:

- Feature name, and what it should achieve (problem, outcome, in/out of scope)
- Target sprint (default: the active DS sprint) or "backlog"
- Optional: parent Initiative key, Figma link, Epics this one blocks or is blocked by
- Acceptance criteria (drafted from the outcome when not given; the user confirms them in the preview)
- Optional: assignee for the Epic or any Story (default: unassigned; don't assign the person running this skill unless they ask)
- Optional: technical notes (Figma nodes, affected `ds-*` components, props or variants, states, tokens, dependencies)

## Description

Lead with **Problem**, **Outcome** and **Scope**, written for product and management readers. The Epic also lists its **Acceptance criteria**; each one belongs to exactly one Story.

Add a **Technical notes** section after them when the work needs spec detail, and always when there's a Figma link. It holds what defines the work: Figma file and node links, affected `ds-*` components, proposed props or variants, states to cover, tokens, dependencies and breaking changes. Each Story carries the notes for its own slice.

Leave out work-tracking detail: branch names, PRs, commits, file paths and fix notes. Those belong in the PR.

## Splitting into Stories

Split the Epic into the fewest Stories where each one:

- delivers something a reviewer can see or test on its own, with its own acceptance criteria;
- fits one pull request, and merges without waiting for the others where possible (when one must follow another, name the earlier Story by its summary as "after <Story>" in its description, and link them with `Blocks` in step 11);
- scores 5 or less.

A feature that is one such slice gets one Story with the same summary and description as the Epic.

## Workflow

1. **Resolve values.** Get the cloudId. Resolve each named assignee's account id (`lookupJiraAccountId`, or `atlassianUserInfo` when the runner asks to be assigned). Find the sprint id and the current `Prod_Target_Version` as described in [REFERENCE.md](REFERENCE.md#resolving-live-values). Never reuse a sprint id from memory without reading its name back.
2. **Check for duplicates.** Search AR for open DS Epics with a similar summary. If one exists, show it and stop unless the user says to continue.
3. **Draft.** Write the Epic description, then split it into Stories as above.
4. **Preview.** Show the Epic and its Stories as one table (summary, type, parent, sprint, assignee, every custom field) plus each description. Story Points and Dev Initial SPs show as "scored after creation", and the preview says the Epic gets one scoring comment after scoring. Create nothing until the user approves.
5. **Create the Epic** with `createJiraIssue` (`issueTypeName: "Epic"`, `contentFormat: "markdown"`). Set Sprint with `assignToSprint`, plus every other Epic field in the table above except Planned Sprints. Pass `parent` only for an Initiative. Planned Sprints is not on the create screen, so Jira drops it there: right after create, set it with `editJiraIssue` (`customfield_18695: [{"value": "Sprint <number>"}]`, the sprint's number). A Jira automation then copies it into Targeted Sprint within about 30 s.
6. **Create the Stories** with `parent` = the new Epic key, each with its own summary and description, the Epic's Sprint, and no Planned Sprints.
7. **Fix the Story assignees.** A Jira rule auto-assigns any Story created with the DS component. With `editJiraIssue`, set each Story to its named assignee, or clear it (`assignee: null`) if none was named.
8. **Score each Story.** Run the `dap-product:dap-ticket-scorer` skill on every **Story key**. Don't score the Epic: the scorer rounds an Epic's total to the Fibonacci scale, but the Epic's estimate is the exact sum. When the scorer offers to post its findings as Jira comments, decline: step 10 posts them on the Epic.
   - `NOT_ENOUGH_DETAILS` → add the missing detail to that Story's description, preview the added detail, edit the Story once the user approves, and score it again. Still no score → ask the user for a value of 1, 2, 3 or 5.
   - 8 or more → that Story is too big. Draft a split of it into smaller Stories, preview them, edit the oversized Story into the first slice, and create the rest under the same Epic (steps 6–7 for the new ones only). Score them all. Never create a second Epic.
   - Scorer not available → ask the user for each Story's value (1, 2, 3 or 5).
9. **Write the estimates.** Each Story `customfield_10023` = its score; the Epic `customfield_12170` = the sum of its Stories' Story Points. Bare numbers.
10. **Post the scoring on the Epic.** Without asking (the approved preview covers it), add one comment to the Epic with `addCommentToJiraIssue` and `contentFormat: "markdown"`. It opens with the sum (`Dev Initial SPs = 2 + 5 + 3 = 10`), then gives each Story's key, summary and the comment block the scorer would post for it ("Offer to post findings to Jira"), component table included when present. A Story whose value the user set gets `<n>, set by the user, not scored` instead. Don't comment on the Stories.
11. **Links.** Add any `Blocks` links the user named, plus one from each earlier Story to the Story that must follow it (`createIssueLink`).
12. **Read back** the Epic and its Stories and report: keys, links, sprint name, the Epic's Planned Sprints and Targeted Sprint, assignees, each Story's Story Points, the Epic's Dev Initial SPs and the scoring comment's id. Flag any field that didn't stick, and clear an assignee that nobody asked for.

## Checklist

- [ ] The Epic description has Problem, Outcome, Scope and Acceptance criteria, plus Technical notes when there's a Figma link or spec detail; each Story covers one slice of it
- [ ] No branches, PRs, commits, file paths or fix notes in any description
- [ ] Every Story ships on its own and scores 5 or less
- [ ] Every Story has Story Points from the scorer (or from the user, and the report says so)
- [ ] Dev Initial SPs on the Epic equals the sum of its Stories' Story Points
- [ ] The Epic has one scoring comment with the sum and every Story's scorer block, or a note that the user set its value
- [ ] The Epic has `Prod_Target_Version`, plus Planned Sprints and Targeted Sprint when it has a Sprint; Stories have none of them, and share the Epic's Sprint
- [ ] Assignees are the named people, or nobody (not the auto-assigned one)
- [ ] Parent: Story → Epic; Epic → Initiative only when there is one
- [ ] Nothing was created before the user approved the preview

## Changing the estimate later

Whenever a Story is added or removed, or its Story Points change, set the Epic's Dev Initial SPs to the new sum of its Stories in the same step, so they never drift apart. Then add a new scoring comment on the Epic with the new sum and the changed Stories' blocks.
