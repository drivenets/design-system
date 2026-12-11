---
name: jira-epic
description: Creates a design-system feature request in Jira project AR as one Epic with a clear description, split into Stories that each ship on their own, scored with dap-ticket-scorer, with the Epic's Dev Initial SPs equal to the sum of its Stories' Story Points.
disable-model-invocation: true
---

<!-- cspell:ignore customfield -->

# Jira epic

In the DS team, **one feature request = one Epic**, split into **Stories that each ship on their own**. The Epic is what the roadmap and the sprint report track; its Stories are what people pick up and deliver, so several people can work on one Epic. Field ids: [docs/agents/jira.md](../../../docs/agents/jira.md); DS values and lookup queries: [REFERENCE.md](REFERENCE.md).

| Field       | Epic                                                                | Story                                          |
| ----------- | ------------------------------------------------------------------- | ---------------------------------------------- |
| Summary     | `DAP \| Design System \| <feature>`                                 | `DAP \| Design System \| <feature>: <slice>`   |
| Description | problem, outcome, scope, acceptance criteria                        | the slice's goal, acceptance criteria, scope   |
| Sprint      | Sprint + Planned Sprints                                            | Sprint only, same as Epic                      |
| Estimate    | Dev Initial SPs = sum of its Stories' Story Points                  | Story Points from `dap-ticket-scorer`          |
| Parent      | Initiative, if the feature has one                                  | the Epic                                       |
| Other       | Team, component, Epic Type, Prod_Target_Version, priority, assignee | Team, component, Epic Type, priority, assignee |

Several Epics that ship one larger goal go under an **Initiative**. Epics can't parent Epics.

## Inputs

Ask only for what is missing:

- Feature name, and what it should achieve (problem, outcome, in/out of scope)
- Target sprint (default: the active DS sprint) or "backlog"
- Optional: parent Initiative key, Figma link, Epics this one blocks or is blocked by
- Optional: Epic assignee (default: the person running this skill). Stories stay unassigned unless the user names someone: whoever starts a Story takes it.

Write every description for product and management readers: problem, expected outcome, scope, acceptance criteria. No branch names, file paths or implementation notes.

## Splitting into Stories

Split the Epic into the fewest Stories where each one:

- delivers something a reviewer can see or test on its own, with its own acceptance criteria;
- fits one pull request, and can be merged without waiting for the others (note any real order as "after <Story>" in its description);
- scores 5 or less. A Story that scores 8 or more gets split again.

A feature that is one such slice gets one Story with the same summary and description as the Epic.

## Workflow

1. **Resolve values.** Get the cloudId and the runner's account id (`atlassianUserInfo`). Find the sprint id and the current `Prod_Target_Version` as described in [REFERENCE.md](REFERENCE.md#resolving-live-values). Never reuse a sprint id from memory without reading its name back.
2. **Check for duplicates.** Search AR for open DS Epics with a similar summary. If one exists, show it and stop unless the user says to continue.
3. **Draft.** Write the Epic description, then split it into Stories as above. Every Epic acceptance criterion belongs to exactly one Story.
4. **Preview.** Show the Epic and its Stories as one table (summary, type, parent, sprint, assignee, every custom field) plus each description. Create nothing until the user approves.
5. **Create the Epic** with `createJiraIssue` (`issueTypeName: "Epic"`, `contentFormat: "markdown"`). Set Sprint and Planned Sprints (`Sprint <number>`, the sprint's number), plus every Epic field in the table above. Pass `parent` only for an Initiative.
6. **Create the Stories** with `parent` = the new Epic key, each with its own summary and description, the Epic's Sprint, and no Planned Sprints.
7. **Fix the Story assignees.** A Story created with the DS component is auto-assigned by a Jira rule. Set each one back to the intended assignee, or clear it, with `editJiraIssue`.
8. **Score each Story.** Run the `dap-product:dap-ticket-scorer` skill on every **Story key**. Don't score the Epic: the scorer rounds an Epic's total to the Fibonacci scale, but the Epic's estimate is the exact sum. A Story that scores `NOT_ENOUGH_DETAILS` gets a clearer description and is scored again; if it still can't be scored, ask the user for a Fibonacci value (1, 2, 3, 5, 8, 13). A Story that scores 8 or more goes back to step 3 to be split. If the scorer is not available, ask the user for each Story's value.
9. **Write the estimates.** Each Story `customfield_10023` = its score; the Epic `customfield_12170` = the sum of its Stories' Story Points. Bare numbers. Offer to post each scorer explanation as a comment on its Story.
10. **Links.** Add any `Blocks` links the user named (`createIssueLink`).
11. **Read back** the Epic and its Stories and report: keys, links, sprint name, each Story's Story Points and the Epic's Dev Initial SPs. Flag any field that didn't stick.

## Checklist

- [ ] The Epic description covers problem, outcome, scope and acceptance criteria; each Story covers one slice of it
- [ ] Every Story ships on its own and scores 5 or less
- [ ] Every Story has Story Points from the scorer (or from the user, and the report says so)
- [ ] Dev Initial SPs on the Epic equals the sum of its Stories' Story Points
- [ ] The Epic has Planned Sprints and `Prod_Target_Version`; Stories have neither, and share the Epic's Sprint
- [ ] Story assignees are the intended people (or empty), not the auto-assigned one
- [ ] Parent: Story → Epic; Epic → Initiative only when there is one
- [ ] Nothing was created before the user approved the preview

## Changing the estimate later

Adding or removing a Story, or scoring one again, changes the Epic's total. In the same step, set the Story's Story Points and set the Epic's Dev Initial SPs to the new sum of its Stories, so they never drift apart.
