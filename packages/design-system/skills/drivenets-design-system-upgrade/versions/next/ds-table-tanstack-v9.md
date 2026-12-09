# `DsTable` runs on TanStack Table v9

`DsTable` now runs on `@tanstack/react-table` v9 instead of v8. Some TypeScript types and a few runtime behaviors change. `@drivenets/design-system` exports a `Ds*` version of each TanStack type with `DsTable`'s features filled in, so most changes are renames.

## Scope

Find the files that:

- import `DsTable`, `DsTableApi`, `DsDataTableProps`, `ColumnDef` or `createColumnHelper` from `@drivenets/design-system`;
- import anything from `@tanstack/react-table` or `@tanstack/table-core`.

They fall in two groups, which migrate differently:

- **A. `DsTable` code:** columns, cells and state you pass to `DsTable`. See [Migrate `DsTable` code](#migrate-dstable-code).
- **B. Your own TanStack tables:** code that calls `useReactTable`, `getCoreRowModel`, `flexRender` and so on itself, and does not render `DsTable`. See [Migrate your own TanStack tables](#migrate-your-own-tanstack-tables).

## Packages and tooling

### Use one major of `@tanstack/react-table`

If the app depends on `@tanstack/react-table` itself, set it to `^9` wherever it is pinned, and install. With v8 and v9 side by side, types you import from `@tanstack/react-table` do not match `DsTable`'s.

### Jest

`@tanstack/react-table` v9 and `@tanstack/table-core` ship as ES modules only. Every Jest project that loads the real `@drivenets/design-system`, not only projects with tables, fails with `Cannot use import statement outside a module` until Jest transforms them. Add both packages to the `transformIgnorePatterns` exception, in the shared Jest preset if there is one. With pnpm, the pattern must also match the `.pnpm/@tanstack+react-table@…` path:

```js
// jest.config.js — after
transformIgnorePatterns: [
  '/node_modules/(?!(\\.pnpm/@tanstack\\+(react-table|table-core)@|@tanstack/(react-table|table-core)/))',
],
```

- Projects that use their own preset (`preset: 'ts-jest'`) do not get the shared one. Add the pattern there, plus a transform for ES module JavaScript on those files, such as `@swc/jest` or `babel-jest`, because a `.tsx?`-only transform does not touch them.
- Loading the real package may need the shared preset's polyfills, such as `TextEncoder`, in those projects too.
- Vitest needs no change.

### Node

Code that loads the CommonJS build of `@drivenets/design-system` with `require()` (Node scripts, SSR, tools) needs Node 20.19+ or 22.12+. Check the Node version in CI and `engines`, and report it if it is older.

## Migrate `DsTable` code

Prefer `@drivenets/design-system` exports over `@tanstack/react-table` imports in `DsTable` code.

### Use the `Ds*` types instead of TanStack's

In v9, TanStack's types take the table's features as their first type argument. Use the `Ds*` types with the same type arguments, without a features argument:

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

`ColumnDef` and `createColumnHelper` imported from `@drivenets/design-system` still compile as deprecated aliases of `DsColumnDef` and `createDsColumnHelper`. Replace them too. The same names from `@tanstack/react-table` do not work with `DsTable`.

### Build helper columns with `columnHelper.columns`

Column types are now strict about the cell value type, so an array of `accessor` columns with different value types no longer fits `DsColumnDef<Person>[]`. Wrap the array in `columnHelper.columns`, and drop the annotation:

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

- Do not annotate a `columnHelper.columns([...])` result, or the return type of a function that returns it. `ColumnDef<T, never>[]` annotations do not accept display columns either.
- Remove explicit generics on the component (`<DsTable<Row, string> …>`) and let the props infer them.
- Elsewhere, `ColumnDef<T, any>[]` → `DsColumnDef<T>[]` where it compiles. Keep `any` only where a narrower type does not compile.

### Rename `sortingFn` to `sortFn`

Rename the column option everywhere in the repository, including tests that read `column.sortingFn` from plain column arrays, mocks, and shared option objects spread into columns:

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

TypeScript does not flag every case, for example names in spread option objects or `as` casts. Search every `sortFn:`, `sortingFn:` and `filterFn:` with a string value.

### Type your own `meta` keys locally

`column.meta` on a `DsColumnDef` is typed by `DsTable` only, so keys added by augmenting TanStack's `ColumnMeta` (or `ColumnDefBase`) no longer type-check. They still reach the table at runtime. Remove the augmentation and extend `DsColumnMeta`:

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

Keep this fix type-only. A new runtime helper exported from app code breaks every `jest.mock` / `vi.mock` factory of that module that does not export it.

### Rename `VisibilityState` to `ColumnVisibilityState`

```tsx
// before
import type { VisibilityState } from '@tanstack/react-table';

const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});

// after
import type { ColumnVisibilityState } from '@tanstack/react-table';

const [columnVisibility, setColumnVisibility] = useState<ColumnVisibilityState>({});
```

`SortingState` and `ColumnFiltersState` keep their names.

### Constrain generic row types

Generic code that passes an unconstrained row type to `DsDataTableProps`, `DsTableApi`, `DsColumnDef` or `Action` no longer type-checks. Constrain it with `TData extends { id: string }` for anything that reaches `DsTable` props, or `TData extends RowData` (from `@tanstack/react-table`) for column types:

```tsx
// before
type MyTableApi<TData> = DsTableApi<TData>;

// after
type MyTableApi<TData extends { id: string }> = DsTableApi<TData>;
```

`DsColumnDef` is strict about the row type too. If row actions or column arrays are typed with a wider row, such as `(row: { id: string }) => …`, `DsTable` infers that wider type as the row and the columns no longer fit. Type them with the real row type.

### The table instance (`onTableCreated`, and `table`, `column`, `row` in cell and header contexts)

Read state from `table.store.state`, and pin columns to `start` and `end`:

```tsx
// before
table.getState().sorting;
table.getState().columnSizingInfo;
column.pin('left');
table.getState().columnPinning.left;
table.getLeftVisibleLeafColumns();

// after
table.store.state.sorting;
table.store.state.columnResizing;
column.pin('start');
table.store.state.columnPinning.start;
table.getStartVisibleLeafColumns();
```

`right` becomes `end` the same way. `DsTable`'s own `stickyColumns` prop does not change.

`getState()` calls are easy to miss: they can hide behind a local type for the table (for example `type SortableTable = { getState(): … }`), and a plain search also finds every store with a `getState()`, such as zustand. Check each hit that reads table state, including code that receives the table from `onTableCreated`.

The instance only has the APIs of the features `DsTable` registers: column sizing, resizing, visibility, pinning, ordering and filtering, and row sorting, expanding and selection. Pagination, row pinning, faceting, global filtering and grouping APIs no longer exist on it. Replace such calls with `DsTable` props or your own code.

### Tests

- Update tests and `DsTable` mocks that read column options or instance APIs: `column.sortingFn` → `column.sortFn`, `getState()`, `'left'` pinning, and so on.
- Add `createDsColumnHelper` and any other new name to mocks of `@drivenets/design-system`.
- If a `DsTable` test in jsdom renders no rows after the upgrade, the row virtualizer measures 0. Tests that stub `offsetHeight` / `offsetWidth` for this must also stub `clientHeight` / `clientWidth` with the same values.
- Tests that build a raw TanStack table to check `DsTable` column definitions can pass `dsTableFeatures` (exported by `@drivenets/design-system`) as the table's features, so the columns type-check as they do in `DsTable`.
- In tests, narrow a `DsColumnDef` union with `'accessorKey' in column` instead of a cast.

## Migrate your own TanStack tables

Code that calls `useReactTable` itself follows TanStack's own v8 → v9 migration. TanStack ships it as agent instructions. Read both fully, with the reference files they link, before you edit:

- `node_modules/@tanstack/react-table/skills/migrate-v8-to-v9/SKILL.md`
- `node_modules/@tanstack/table-core/skills/migrate-v8-to-v9/SKILL.md`

In short: `useReactTable` → `useTable` with an explicit `tableFeatures({...})` and row-model slots, `getState()` → `table.state` / `table.store.state`, `sortingFn` → `sortFn`, `left` / `right` pinning → `start` / `end`. Keep each table's sorting, filtering, selection, pagination and output the same. The type checker does not show these:

- Register a feature for every API the table calls. For example, `row.getVisibleCells()` needs `columnVisibilityFeature`, and sorting needs `rowSortingFeature` plus a `sortedRowModel`.
- v9 resets expanded rows whenever `data` changes; v8 did this only for grouped tables. If a table must keep rows expanded across data updates, set `autoResetExpanded: false`.
- Options of a feature the table does not register, such as `manualPagination` or `pageCount` without `rowPaginationFeature`, no longer type-check. Register the feature if the table uses it. Remove the options only if nothing reads them.

Do not use `useLegacyTable` from `@tanstack/react-table/legacy` unless a full migration is not possible. If you use it, say so in the report.

## Behavior changes types do not catch

Search for these, and fix or report each hit:

- A string `sortFn` / `filterFn` name outside the registered lists: sorting falls back to basic, and filtering on that column stops working.
- `onColumnFiltersChange` passed without `columnFilters`: `DsTable` now applies the filters itself; before, it did not filter. Check that the screen expects this.
- `onSortingChange` now fires only when sorting really changes. Check code that counts calls or expects a call with the same value.
- `expandAllRows()` with a per-row `expandable` function no longer expands rows that the function excludes.

## Leftovers

Search `DsTable` code for: `ColumnDef<`, `CellContext<`, `createColumnHelper`, `VisibilityState`, `sortingFn`, `getState()` on a table, `pin('left'`, `pin('right'`, `getLeft`, `getRight`, and string `filterFn` / `sortFn` names outside the registered lists.
