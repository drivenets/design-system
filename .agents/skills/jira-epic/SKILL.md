---
name: jira-epic
description: Creates a design-system feature request in Jira project AR as one Epic plus its one mirroring Story, with the DS team fields, sprint, and matching Dev Initial SPs and Story Points.
disable-model-invocation: true
---

<!-- cspell:ignore customfield -->

# Jira epic

In the DS team, **one feature request = one Epic**. Every Epic gets **exactly one child Story** that mirrors it, so the work shows up both on the roadmap (Epic) and in the sprint (Story). Field ids: [docs/agents/jira.md](../../../docs/agents/jira.md); DS values and lookup queries: [REFERENCE.md](REFERENCE.md).

| Field       | Epic                                                                | Story                                          |
| ----------- | ------------------------------------------------------------------- | ---------------------------------------------- |
| Summary     | `DAP \| Design System \| <feature>`                                 | same as Epic                                   |
| Description | problem, outcome, scope                                             | same as Epic                                   |
| Sprint      | Sprint + Planned Sprints                                            | Sprint only, same as Epic                      |
| Estimate    | Dev Initial SPs = N                                                 | Story Points = N (same N)                      |
| Parent      | Initiative, if the feature has one                                  | the Epic                                       |
| Other       | Team, component, Epic Type, Prod_Target_Version, priority, assignee | Team, component, Epic Type, priority, assignee |

Several Epics that ship one larger goal go under an **Initiative**. Epics can't parent Epics.

## Inputs

Ask only for what is missing:

- Feature name, and what it should achieve (problem, outcome, in/out of scope)
- Target sprint (default: the active DS sprint) or "backlog"
- Optional: parent Initiative key, Figma link, Epics this one blocks or is blocked by
- Optional: assignee (default: the person running this skill)

Write the description for product and management readers: problem, expected outcome, scope. No branch names, file paths or implementation notes.

## Workflow

1. **Resolve values.** Get the cloudId and the runner's account id (`atlassianUserInfo`). Find the sprint id and the current `Prod_Target_Version` as described in [REFERENCE.md](REFERENCE.md#resolving-live-values). Never reuse a sprint id from memory without reading its name back.
2. **Check for duplicates.** Search AR for open DS Epics with a similar summary. If one exists, show it and stop unless the user says to continue.
3. **Preview.** Show both issues as a table (summary, type, parent, sprint, assignee, every custom field) plus the description. Create nothing until the user approves.
4. **Create the Epic** with `createJiraIssue` (`issueTypeName: "Epic"`, `contentFormat: "markdown"`). Set Sprint and Planned Sprints (`Sprint <number>`, the sprint's number), plus every Epic field in the table above. Pass `parent` only for an Initiative.
5. **Create the Story** with `parent` = the new Epic key, the same summary, description and Sprint, and no Planned Sprints.
6. **Fix the Story assignee.** A Story created with the DS component is auto-assigned by a Jira rule. Set it back to the intended assignee with `editJiraIssue`.
7. **Score.** Run the `dap-ticket-scorer` skill on the **Epic key** (scoring the key, not free text, picks up the Internal Epic Type and gives a truer number). If the scorer is not available, ask the user for a Fibonacci value (1, 2, 3, 5, 8, 13).
8. **Write the estimate to both issues**: Epic `customfield_12170` = N, Story `customfield_10023` = N. Bare numbers. Offer to post the scorer's explanation as a comment on the Epic.
9. **Links.** Add any `Blocks` links the user named (`createIssueLink`).
10. **Read back** both issues and report: keys, links, sprint name, N. Flag any field that didn't stick.

## Checklist

- [ ] Epic and Story have identical summary, description and sprint
- [ ] Dev Initial SPs on the Epic equals Story Points on the Story
- [ ] Epic has Planned Sprints and `Prod_Target_Version`; the Story has neither
- [ ] Story assignee is the intended person, not the auto-assigned one
- [ ] Parent: Story → Epic; Epic → Initiative only when there is one
- [ ] Nothing was created before the user approved the preview

## Changing the estimate later

Rescore the Epic, then update **both** fields to the new N in the same step so they never drift apart.
