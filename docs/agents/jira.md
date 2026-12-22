<!-- cspell:ignore customfield -->

# Jira tickets

How the Design System team fills sprint, estimate, parent and status on `AR` tickets. Follow it whenever you create, plan or work on a ticket.

## Sprint and estimate by issue type

| Issue type | Sprint fields           | Estimate field  |
| ---------- | ----------------------- | --------------- |
| Epic       | Planned Sprints, Sprint | Dev Initial SPs |
| Story      | Sprint only             | Story Points    |
| Bug        | Sprint only             | Story Points    |

Don't estimate a Bug when you create, triage or plan it, so the sprint's planned Story Points count stories only. Set its Story Points to `1` when its fix is done, at the move to `Pending Merge`.

## Epic and its Stories

Each DS Epic, bugs buckets and Maintenance Epics aside, is split into child Stories that each ship on their own, in the Epic's Sprint. The Epic's Dev Initial SPs is the sum of its Stories' Story Points: whenever a Story is added or removed, or its Story Points change, update the Epic in the same step. Create the Stories with the Epic; a one-slice Epic has one Story with its title and description. Bucket Epics (the [bugs bucket](#bugs-bucket)) hold Bugs instead, and a Maintenance Epic has one Story that every maintenance PR of its sprint shares.

## Field reference

| Field               | ID                  | Value                                                                                                                                                                                 |
| ------------------- | ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Sprint              | `customfield_10008` | A sprint on the `DAP Core` board (ID 1928) named `DAP <year> S<number>`, e.g. `DAP 2027 S18`. Ignore `DAP WF …` sprints. Set it with `createJiraIssue`'s `assignToSprint` (sprint ID) |
| Planned Sprints     | `customfield_18695` | Multi-select option `Sprint <number>`, the same number as the Sprint, e.g. `Sprint 18`. Not on the Epic create screen: set it with an edit after create                               |
| Targeted Sprint     | `customfield_18931` | Single-select option `Sprint <number>`. A Jira automation copies it from Planned Sprints. Required on Epics before `Dev-Done`                                                         |
| Dev Initial SPs     | `customfield_12170` | Number                                                                                                                                                                                |
| Story Points        | `customfield_10023` | Number                                                                                                                                                                                |
| Team                | `customfield_10200` | `DAP-Design-System` (`"0955dbd7-52ad-4809-a697-3bddddbeb1a3"`)                                                                                                                        |
| Prod_Target_Version | `customfield_11797` | Required on Epics, e.g. `["v26.3"]`                                                                                                                                                   |

## Status flow

Move a ticket as its work moves. From `getTransitionsForJiraIssue`, pick the transition whose target status (`to.name`) matches: transition names and IDs differ between workflows (the one into `In Review` is named `Review`).

| When                                                    | Bug             | Story         | Story's Epic                           |
| ------------------------------------------------------- | --------------- | ------------- | -------------------------------------- |
| Work starts                                             | `In Progress`   | `In Progress` | `In Development`                       |
| PR opened                                               | `In Review`     | `In Review`   | stays                                  |
| PR approved by a person with write access, checks green | `Pending Merge` | stays         | stays                                  |
| PR merged                                               | `Closed`        | `Dev-Done`    | `Dev-Done` once no child is still open |

A Maintenance Story (summary contains `| Maintenance | DAP <year> S<number>`) is shared by every maintenance PR in its sprint: skip this table and the Sprint edit for it and its Epic, and say so.

- Story's Epic: move it only when the Story is in that row's status (moved now or already there). `In Development` only from `To Do`, when any of its Stories starts, and only when the Epic's Sprint (`customfield_10008`) includes the current [sprint](routines/request-triage.md#settings); `Dev-Done` only from `In Development`, when `parent = <epic> AND statusCategory != Done` returns nothing, passing no fields (Fix versions and Targeted Sprint must be filled first; see the Epic `Dev-Done` rule below). An Epic already in that status needs nothing. Otherwise leave the Epic and say so. Never move a Bug's parent: Bugs sit in [bucket Epics](#bugs-bucket).
- Each move to `In Progress` or `In Review` also sets the ticket's Sprint (`customfield_10008`) to the current [sprint](routines/request-triage.md#settings): set it with `editJiraIssue` right after the transition, since no transition screen has the field. This is the one value you replace. No sprint or more than one matches → leave it and say so.
- Bug `In Progress` requires Affects versions and Components; `Pending Merge` requires Affects versions, Fix versions and Story Points. When the ticket has none, pass the current [version](routines/request-triage.md#settings), the `Design System` component, and Story Points `1`. Look the version up again at each move: a PR can stay open for days.
- Bug `Closed`: pass no resolution; the transition sets it. A Bug merged while still in `In Review` goes through `Pending Merge` first.
- Story `Dev-Done` has no transition screen: set Story Points with an edit first. A Story with no Story Points → leave the status and say so.
- Epic `Dev-Done` requires Fix versions and Targeted Sprint. Empty Fix versions → set the current [version](routines/request-triage.md#settings) with an edit first. Empty Targeted Sprint → add the `Sprint <number>` option of the latest `DAP <year> S<number>` sprint in the Epic's Sprint to Planned Sprints, keeping the options it already has, then read Targeted Sprint back after about 30 s. No such sprint, the option already in Planned Sprints, or Targeted Sprint still empty → leave the status and say so.
- PR closed without merging → leave the status and say so.
- Never replace other values a ticket already has. Other issue types, a ticket already past this step or in another status, or a transition that asks for fields you can't fill → leave the status and say so.

## Bugs bucket

A new DS Bug goes under the current version's bugs bucket, the `AR` Epic named `DAP-Design-System v<version> - Bugs Bucket` (for example `DAP-Design-System v26.3 - Bugs Bucket`). A new bucket opens for each version and the old one moves to Dev-Done, so look it up when you file instead of reusing a key:

```
project = AR AND issuetype = Epic AND summary ~ "\"DAP-Design-System\" \"Bugs Bucket\"" AND statusCategory != Done ORDER BY created DESC
```

Take the first result. When the query returns none, leave the parent empty.
