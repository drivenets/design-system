---
name: jira-epic
description: Creates a design-system feature request in Jira project AR as one Epic plus its one mirroring Story, with the DS team fields, sprint, and matching Dev Initial SPs and Story Points.
disable-model-invocation: true
---

<!-- cspell:ignore customfield -->

# Jira epic

In the DS team, **one feature request = one Epic**. Every Epic gets **exactly one child Story** that mirrors it, so the work shows up both on the roadmap (Epic) and in the sprint (Story). Field ids: [docs/agents/jira.md](../../../docs/agents/jira.md); DS values and lookup queries: [REFERENCE.md](REFERENCE.md).

| Field       | Epic                                                      | Story                                |
| ----------- | --------------------------------------------------------- | ------------------------------------ |
| Summary     | `DAP \| Design System \| <feature>`                       | same as Epic                         |
| Description | problem, outcome, scope, optional technical notes         | same as Epic                         |
| Sprint      | Sprint + Planned Sprints                                  | Sprint only, same as Epic            |
| Estimate    | Dev Initial SPs = N                                       | Story Points = N (same N)            |
| Parent      | Initiative, if the feature has one                        | the Epic                             |
| Assignee    | only if the user names one                                | same as Epic                         |
| Other       | Team, component, Epic Type, Prod_Target_Version, priority | Team, component, Epic Type, priority |

Several Epics that ship one larger goal go under an **Initiative**. Epics can't parent Epics.

## Inputs

Ask only for what is missing:

- Feature name, and what it should achieve (problem, outcome, in/out of scope)
- Target sprint (default: the active DS sprint) or "backlog"
- Optional: parent Initiative key, Figma link, Epics this one blocks or is blocked by
- Optional: assignee (default: unassigned; don't assign the person running this skill unless they ask)
- Optional: technical notes (Figma nodes, affected `ds-*` components, props or variants, states, tokens, dependencies)

## Description

Lead with **Problem**, **Outcome** and **Scope**, written for product and management readers.

Add a **Technical notes** section after them when the Epic needs spec detail, and always when there's a Figma link. It holds what defines the work: Figma file and node links, affected `ds-*` components, proposed props or variants, states to cover, tokens, dependencies and breaking changes.

Leave out work-tracking detail: branch names, PRs, commits, file paths and fix notes. Those belong in the PR.

## Workflow

1. **Resolve values.** Get the cloudId. If the user named an assignee, resolve their account id (`lookupJiraAccountId`, or `atlassianUserInfo` when the runner asks to be assigned). Find the sprint id and the current `Prod_Target_Version` as described in [REFERENCE.md](REFERENCE.md#resolving-live-values). Never reuse a sprint id from memory without reading its name back.
2. **Check for duplicates.** Search AR for open DS Epics with a similar summary. If one exists, show it and stop unless the user says to continue.
3. **Preview.** Show both issues as a table (summary, type, parent, sprint, assignee, every custom field) plus the description. Create nothing until the user approves.
4. **Create the Epic** with `createJiraIssue` (`issueTypeName: "Epic"`, `contentFormat: "markdown"`). Set Sprint and Planned Sprints (`Sprint <number>`, the sprint's number), plus every Epic field in the table above. Pass `parent` only for an Initiative.
5. **Create the Story** with `parent` = the new Epic key, the same summary, description and Sprint, and no Planned Sprints.
6. **Fix the Story assignee.** A Jira rule auto-assigns any Story created with the DS component. With `editJiraIssue`, set it to the named assignee, or clear it (`assignee: null`) if none was named.
7. **Score.** Run the `dap-ticket-scorer` skill on the **Epic key** (scoring the key, not free text, picks up the Internal Epic Type and gives a truer number). If the scorer is not available, ask the user for a Fibonacci value (1, 2, 3, 5, 8, 13).
8. **Write the estimate to both issues**: Epic `customfield_12170` = N, Story `customfield_10023` = N. Bare numbers. Offer to post the scorer's explanation as a comment on the Epic.
9. **Links.** Add any `Blocks` links the user named (`createIssueLink`).
10. **Read back** both issues and report: keys, links, sprint name, assignee, N. Flag any field that didn't stick, and clear an assignee on either issue that nobody asked for.

## Checklist

- [ ] Epic and Story have identical summary, description and sprint
- [ ] Dev Initial SPs on the Epic equals Story Points on the Story
- [ ] Epic has Planned Sprints and `Prod_Target_Version`; the Story has neither
- [ ] Epic and Story have the same assignee: the named person, or nobody (not the auto-assigned one)
- [ ] Description has Problem, Outcome and Scope, plus Technical notes when there's a Figma link or spec detail; no branches, PRs, commits, file paths or fix notes
- [ ] Parent: Story → Epic; Epic → Initiative only when there is one
- [ ] Nothing was created before the user approved the preview

## Changing the estimate later

Rescore the Epic, then update **both** fields to the new N in the same step so they never drift apart.
