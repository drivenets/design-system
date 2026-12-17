<!-- cspell:ignore customfield -->

# Epic and Story values

Sprint, Planned Sprints, estimate, Team and Prod_Target_Version ids are in [docs/agents/jira.md](../../../docs/agents/jira.md). This file adds the rest of what a DS Epic and its Stories need.

## Fields

| Field     | Id                  | Value                                               | Epic | Story |
| --------- | ------------------- | --------------------------------------------------- | ---- | ----- |
| Component | `components`        | `[{"id": "13563"}]` (DS - Design System)            | yes  | yes   |
| Epic Type | `customfield_11693` | `{"id": "10889"}` (Internal)                        | yes  | yes   |
| Priority  | `priority`          | `{"name": "Medium"}` unless the user says otherwise | yes  | yes   |

Issue types: Initiative (level 2) → Epic (level 1) → Story (level 0). Pass `parent` as the key.

Team is not listed by the create-metadata call, but create fails with "Field 'Team' must be populated!" without it. An Epic create fails with "Field 'Prod_Target_Version' must be populated!" without that.

## Resolving live values

**Active sprint id:**

```
project = AR AND component = "DS - Design System" AND sprint in openSprints() ORDER BY updated DESC
```

Request `fields: ["customfield_10008"]` and take the entry with `state: "active"` and `boardId: 1928`. For a later sprint use `futureSprints()` and match the name.

JQL `sprint = "<name>"` returns empty even for a sprint that doesn't exist, so it can't prove a sprint exists. If the target sprint isn't on board 1928 yet, leave Sprint and Planned Sprints unset (backlog) and tell the user to set them once the sprint exists.

**Prod_Target_Version:** copy it from the most recently created DS Epic:

```
project = AR AND issuetype = Epic AND component = "DS - Design System" AND "Prod_Target_Version[Labels]" is not EMPTY ORDER BY created DESC
```

**Duplicate check:**

```
project = AR AND issuetype = Epic AND component = "DS - Design System" AND statusCategory != Done AND summary ~ "<key words>"
```

## Example

A one-slice feature: Epic [AR-122716](https://drivenets.atlassian.net/browse/AR-122716) (Dev Initial SPs 3, parent Initiative AR-122714) → Story [AR-74962](https://drivenets.atlassian.net/browse/AR-74962) (Story Points 3). Same summary, same sprint `DAP 2027 S18`. An Epic with Stories of 1, 2 and 2 Story Points gets Dev Initial SPs 5.
