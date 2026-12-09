<!-- cspell:ignore customfield -->

# Jira tickets

How the Design System team fills sprint, estimate and parent fields on `AR` tickets. Follow it whenever you create or plan a ticket.

## Sprint and estimate by issue type

| Issue type | Sprint fields           | Estimate field  |
| ---------- | ----------------------- | --------------- |
| Epic       | Planned Sprints, Sprint | Dev Initial SPs |
| Story      | Sprint only             | Story Points    |
| Bug        | Sprint only             | Story Points    |

Don't estimate a Bug when you create, triage or plan it, so the sprint's planned Story Points count stories only. Set its Story Points to `1` when its fix is done, at the move to `Pending Merge`.

## Field reference

| Field               | ID                  | Value                                                                                                                                                                                 |
| ------------------- | ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Sprint              | `customfield_10008` | A sprint on the `DAP Core` board (ID 1928) named `DAP <year> S<number>`, e.g. `DAP 2027 S18`. Ignore `DAP WF …` sprints. Set it with `createJiraIssue`'s `assignToSprint` (sprint ID) |
| Planned Sprints     | `customfield_18695` | Multi-select option `Sprint <number>`, the same number as the Sprint, e.g. `Sprint 18`                                                                                                |
| Dev Initial SPs     | `customfield_12170` | Number                                                                                                                                                                                |
| Story Points        | `customfield_10023` | Number                                                                                                                                                                                |
| Team                | `customfield_10200` | `DAP-Design-System` (`"0955dbd7-52ad-4809-a697-3bddddbeb1a3"`)                                                                                                                        |
| Prod_Target_Version | `customfield_11797` | Required on Epics, e.g. `["v26.3"]`                                                                                                                                                   |

## Bugs bucket

A new DS Bug goes under the current version's bugs bucket, the `AR` Epic named `DAP-Design-System v<version> - Bugs Bucket` (for example `DAP-Design-System v26.3 - Bugs Bucket`). A new bucket opens for each version and the old one moves to Dev-Done, so look it up when you file instead of reusing a key:

```
project = AR AND issuetype = Epic AND summary ~ "\"DAP-Design-System\" \"Bugs Bucket\"" AND statusCategory != Done ORDER BY created DESC
```

Take the first result. When the query returns none, leave the parent empty.
