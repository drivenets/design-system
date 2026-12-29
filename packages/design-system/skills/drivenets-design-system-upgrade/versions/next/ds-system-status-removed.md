# `DsSystemStatus` is removed

`DsSystemStatus` and its types are no longer exported. Use `DsStatusBadgeV2` instead.

## Scope

Find the files that import any of these from `@drivenets/design-system`:

- `DsSystemStatus`
- `DsSystemStatusProps`
- `SystemStatus`
- `systemStatuses`

Also search for `<DsSystemStatus` in tests, mocks and page objects, and for `SystemStatus` values kept in plain objects, such as status maps in utils.

## Replace the component

Render `DsStatusBadgeV2` with a `phase` instead of a `status`. Map each status to the phase with the same meaning:

| `status`      | `phase`            |
| ------------- | ------------------ |
| `healthy`     | `result-succeeded` |
| `neutral`     | `active`           |
| `error`       | `result-failed`    |
| `in-progress` | `execution`        |
| `pending`     | `pending`          |
| `alert`       | `result-warning`   |
| `disabled`    | `not-started`      |

`label` is required. Where `DsSystemStatus` had no `label`, pass the text it showed by default, in sentence case: `Healthy`, `Neutral`, `Error`, `In progress`, `Pending`, `Alert`, `Disabled`.

```tsx
// before
<DsSystemStatus status="healthy" />
<DsSystemStatus status="in-progress" label="Deploying" className={styles.status} />

// after
<DsStatusBadgeV2 phase="result-succeeded" label="Healthy" />
<DsStatusBadgeV2 phase="execution" label="Deploying" className={styles.status} />
```

The badge looks different: a pill with the phase icon instead of a box with a dot, and the label in sentence case instead of upper case. This is expected. Do not restyle it to look like `DsSystemStatus`. Report every `className` that overrode `DsSystemStatus` styles, with file and line, so the owner can check the screen.

If `disabled` stands for something other than "not started yet", pick the gray phase that fits: `temporary`, `in-review` or `deprecated`. Report each place you did not use `not-started`.

## Replace the types

| Before                | After                  |
| --------------------- | ---------------------- |
| `SystemStatus`        | `StatusBadgeV2Phase`   |
| `systemStatuses`      | `statusBadgeV2Phases`  |
| `DsSystemStatusProps` | `DsStatusBadgeV2Props` |

Code that stores `SystemStatus` values, such as a map from an API status to a `SystemStatus`, must return the matching phase from the table above.

## Leftovers

After the migration, searching for `DsSystemStatus`, `SystemStatus` and `systemStatuses` finds nothing.
