---
'@drivenets/design-system': minor
---

Remove the deprecated `DsSystemStatus` component; use `DsStatusBadgeV2` instead.

- `<DsSystemStatus status="healthy" />` → `<DsStatusBadgeV2 phase="result-succeeded" label="Healthy" />`
- `SystemStatus`, `systemStatuses`, `DsSystemStatusProps` → `StatusBadgeV2Phase`, `statusBadgeV2Phases`, `DsStatusBadgeV2Props`
