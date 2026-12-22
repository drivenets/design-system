---
'@drivenets/design-system': minor
---

Let `DsFiltersBar` group parts offer operators other than `=` with `operators`; each part's value now holds its operator.

- `{ name: 'backup' }` → `{ name: { operator: '=', value: 'backup' } }`
