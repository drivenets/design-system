---
'@drivenets/design-system': minor
---

Run `DsTable` on `@tanstack/react-table` v9 and export `dsTableFeatures` with `Ds*` types bound to it. Migration guide: `src/components/ds-table/table-v9-migration.md`.

- `ColumnDef<T>` from `@tanstack/react-table` → `DsColumnDef<T>`; likewise `CellContext` → `DsCellContext`, `Row` → `DsRow`, `Table` → `DsTableInstance`, `Column` → `DsColumn`
- `createColumnHelper<T>()` → `createDsColumnHelper<T>()`
- `sortingFn` → `sortFn`
- `sortingFn: 'textCaseSensitive'` → `sortFn: sortFn_textCaseSensitive` for any name other than `alphanumeric`, `text`, `datetime`, `basic` (filters: other than `includesString`, `inNumberRange`, `equals`, `arrIncludes`, `inDateRange`, `weakEquals`)
- `VisibilityState` → `ColumnVisibilityState`
- `table.getState()` → `table.store.state`
- `column.pin('left' | 'right')` → `column.pin('start' | 'end')`
- `@tanstack/react-table` `^8` → `^9` in apps that depend on it directly
- Jest: add `@tanstack/react-table` and `@tanstack/table-core` to the `transformIgnorePatterns` exceptions (any Jest project that imports `@drivenets/design-system`)
- `require()` of the CommonJS build needs Node 20.19+ or 22.12+
- `declare module '@tanstack/react-table' { interface ColumnMeta … }` → `interface MyColumnMeta extends DsColumnMeta`
- `ColumnDef<T, any>[]` of `columnHelper.accessor(...)` columns → `columnHelper.columns([...])`
