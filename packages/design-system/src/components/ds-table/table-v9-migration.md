# Upgrading `DsTable` to TanStack Table v9

`DsTable` now runs on `@tanstack/react-table` v9. This guide lists every change you may need to make in your code, with a `before` → `after` example for each.

## Packages and tooling

### Use one major of `@tanstack/react-table`

If your app depends on `@tanstack/react-table` itself, upgrade it to `^9` too. With v8 and v9 side by side, types you import from `@tanstack/react-table` do not match `DsTable`'s. Tables you build with `useReactTable` must then follow TanStack's own v8 → v9 migration, which ships with the package in `node_modules/@tanstack/react-table/skills/migrate-v8-to-v9/SKILL.md`.

### Node and Jest

`@tanstack/react-table` v9 ships as ES modules only:

- Code that loads the CommonJS build of `@drivenets/design-system` with `require()` needs Node 20.19+ or 22.12+.
- Jest fails with `Cannot use import statement outside a module` until it transforms the TanStack packages. Vitest needs no change.

```js
// jest.config.js — after
transformIgnorePatterns: [
  '/node_modules/(?!(\\.pnpm/@tanstack\\+(react-table|table-core)@|@tanstack/(react-table|table-core)/))',
],
```

Projects on `ts-jest` also need a transform for ES module JavaScript on those files, such as `@swc/jest` or `babel-jest`.

## Column definitions

### Use the `Ds*` types instead of TanStack's

In v9, TanStack's types take the table's features as their first type argument. `@drivenets/design-system` exports a `Ds*` version of each type that already has `DsTable`'s features filled in, so you only pass your row type:

| TanStack v8                    | `@drivenets/design-system`       |
| ------------------------------ | -------------------------------- |
| `ColumnDef<TData, TValue>`     | `DsColumnDef<TData, TValue>`     |
| `CellContext<TData, TValue>`   | `DsCellContext<TData, TValue>`   |
| `HeaderContext<TData, TValue>` | `DsHeaderContext<TData, TValue>` |
| `Table<TData>`                 | `DsTableInstance<TData>`         |
| `TableState`                   | `DsTableState`                   |
| `Row<TData>`                   | `DsRow<TData>`                   |
| `Cell<TData, TValue>`          | `DsCell<TData, TValue>`          |
| `Column<TData, TValue>`        | `DsColumn<TData, TValue>`        |
| `Header<TData, TValue>`        | `DsHeader<TData, TValue>`        |
| `HeaderGroup<TData>`           | `DsHeaderGroup<TData>`           |
| `FilterFn<TData>`              | `DsFilterFn<TData>`              |
| `SortingFn<TData>`             | `DsSortFn<TData>`                |
| `ColumnHelper<TData>`          | `DsColumnHelper<TData>`          |
| `createColumnHelper<TData>()`  | `createDsColumnHelper<TData>()`  |

```tsx
// before
import type { CellContext, ColumnDef, Row } from '@tanstack/react-table';
import { createColumnHelper } from '@drivenets/design-system';

const columns: ColumnDef<Person>[] = [...];
const editCell = (info: CellContext<Person, string>) => ...;
const renderName = (row: Row<Person>) => row.original.name;
const columnHelper = createColumnHelper<Person>();

// after
import { createDsColumnHelper, type DsCellContext, type DsColumnDef, type DsRow } from '@drivenets/design-system';

const columns: DsColumnDef<Person>[] = [...];
const editCell = (info: DsCellContext<Person, string>) => ...;
const renderName = (row: DsRow<Person>) => row.original.name;
const columnHelper = createDsColumnHelper<Person>();
```

`ColumnDef` and `createColumnHelper` imported from `@drivenets/design-system` still work: they are deprecated aliases of `DsColumnDef` and `createDsColumnHelper`. The same names from `@tanstack/react-table` do not, because their first type argument is now the features.

### Build helper columns with `columnHelper.columns`

In v9, column types are strict about the cell value type, so an array of `accessor` columns with different value types no longer fits `DsColumnDef<Person>[]`. Wrap the array in `columnHelper.columns`:

```tsx
// before
const columns: ColumnDef<Person, any>[] = [
  columnHelper.accessor('name', { header: 'Name' }),
  columnHelper.accessor('age', { header: 'Age' }),
];

// after
const columns = columnHelper.columns([
  columnHelper.accessor('name', { header: 'Name' }),
  columnHelper.accessor('age', { header: 'Age' }),
]);
```

### Rename `sortingFn` to `sortFn`

```tsx
// before
{ accessorKey: 'name', sortingFn: 'alphanumeric' }

// after
{ accessorKey: 'name', sortFn: 'alphanumeric' }
```

### Pass sort and filter functions you name directly

`DsTable` registers only these names:

- **Sort:** `alphanumeric`, `text`, `datetime`, `basic`
- **Filter:** `includesString`, `inNumberRange`, `equals`, `arrIncludes`, `inDateRange`, `weakEquals`

Any other name, such as `textCaseSensitive` or `arrIncludesSome`, is not registered. A sort with an unregistered name falls back to basic sorting, and a filter with an unregistered name filters nothing. Import the function and pass it instead:

```tsx
// before
{ accessorKey: 'name', sortingFn: 'textCaseSensitive', filterFn: 'arrIncludesSome' }

// after
import { filterFn_arrIncludesSome, sortFn_textCaseSensitive } from '@tanstack/react-table';

{ accessorKey: 'name', sortFn: sortFn_textCaseSensitive, filterFn: filterFn_arrIncludesSome }
```

### Your own `ColumnMeta` keys are no longer typed

`column.meta` on a `DsColumnDef` is typed by `DsTable` only, so keys you added by augmenting TanStack's `ColumnMeta` (or `ColumnDefBase`) no longer type-check. They still reach the table at runtime. Type them locally by extending `DsColumnMeta`:

```tsx
// before
declare module '@tanstack/react-table' {
  interface ColumnMeta<TData, TValue> {
    defaultVisible?: boolean;
  }
}

// after
import type { DsColumnMeta } from '@drivenets/design-system';

interface MyColumnMeta extends DsColumnMeta {
  defaultVisible?: boolean;
}

{ accessorKey: 'name', meta: { defaultVisible: false } as MyColumnMeta }
const defaultVisible = (column.columnDef.meta as MyColumnMeta | undefined)?.defaultVisible;
```

## State types

### Rename `VisibilityState` to `ColumnVisibilityState`

```tsx
// before
import type { VisibilityState } from '@tanstack/react-table';

const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});

// after
import type { ColumnVisibilityState } from '@tanstack/react-table';

const [columnVisibility, setColumnVisibility] = useState<ColumnVisibilityState>({});
```

### Constrain generic row types

Generic code that passes an unconstrained row type to `DsDataTableProps`, `DsTableApi`, or `DsColumnDef` no longer type-checks. Constrain it the way `DsTable` does:

```tsx
// before
type MyTableApi<TData> = DsTableApi<TData>;

// after
type MyTableApi<TData extends { id: string }> = DsTableApi<TData>;
```

## The table instance (`info.table` in cell and header callbacks)

### Pin columns to `start` and `end`

```tsx
// before
column.pin('left');
table.getState().columnPinning.left;
table.getLeftVisibleLeafColumns();

// after
column.pin('start');
table.store.state.columnPinning.start;
table.getStartVisibleLeafColumns();
```

`right` becomes `end` the same way.

### Read state from `table.store.state`

```tsx
// before
table.getState().sorting;
table.getState().columnSizingInfo;

// after
table.store.state.sorting;
table.store.state.columnResizing;
```

### Only `DsTable`'s features are available

The instance only has the APIs of the features `DsTable` registers:

- column sizing, resizing, visibility, pinning, ordering, and filtering
- row sorting, expanding, and selection

APIs from other TanStack features, such as pagination, row pinning, faceting, global filtering, and grouping, no longer exist on it.
