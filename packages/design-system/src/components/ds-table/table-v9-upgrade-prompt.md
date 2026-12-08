# AI prompt: upgrade your app to `DsTable` on TanStack Table v9

Copy everything below the line into your AI coding agent (Claude Code, Cursor, Codex…) from the root of your repository. Replace `<DS_VERSION>` with the `@drivenets/design-system` version that ships TanStack Table v9.

---

Upgrade this repository to `@drivenets/design-system@<DS_VERSION>`. In that version `DsTable` runs on `@tanstack/react-table` v9 instead of v8, which breaks some TypeScript types and a few runtime behaviors. Make the code compile and behave as before. Do not change what users see.

## 1. Find the scope

1. Find every `package.json` and catalog (`pnpm-workspace.yaml`, `.yarnrc.yml`…) that pins `@drivenets/design-system` or `@tanstack/react-table`.
2. List the projects and files that touch tables:
   - import `DsTable`, `DsTableApi`, `DsDataTableProps`, `ColumnDef`, or `createColumnHelper` from `@drivenets/design-system`
   - import anything from `@tanstack/react-table` or `@tanstack/table-core`
3. Separate two groups, because they migrate differently:
   - **A. `DsTable` code:** columns, cells, and state you pass to `DsTable`.
   - **B. Your own TanStack tables:** code that calls `useReactTable`, `getCoreRowModel`, `flexRender`, etc. itself and does not render `DsTable`.
4. Record a baseline before you change anything: run the type check, lint, and unit tests for the projects in scope, and save the error counts. You must not add new failures; failures that already exist are not yours to fix. A large test suite run in parallel can time out under CPU load; run the baseline and the final check the same way (for example in serial, or with a longer test timeout) so timeouts do not look like new failures.

## 2. Bump the packages

1. Set `@drivenets/design-system` to `<DS_VERSION>`.
2. Set `@tanstack/react-table` to the same major that `@drivenets/design-system` depends on (`^9`) wherever you pin it, so your imports and `DsTable` use one copy. Do not leave v8 and v9 side by side.
3. Install, and update the lockfile with the repository's package manager.
4. **Jest only:** `@tanstack/react-table` v9 and `@tanstack/table-core` ship as ESM only. Every Jest project that loads the real `@drivenets/design-system` (not only projects with tables) fails with `Cannot use import statement outside a module` until you add both packages to the `transformIgnorePatterns` exception, in the shared Jest preset if there is one. With pnpm, the pattern must match the `.pnpm/@tanstack+react-table@…` path as well. Projects on `ts-jest` also need a transform that handles ESM JavaScript for those files (for example `@swc/jest` or `babel-jest`). Projects that do not use the shared preset need the same changes in their own config, and may also need the preset's polyfills (such as `TextEncoder`). Vitest needs no change.
5. **Node:** code that loads the CommonJS build of `@drivenets/design-system` with `require()` (Node scripts, SSR, tools) needs Node 20.19+ or 22.12+. Check the Node version in CI and `engines`, and report it if it is older.
6. If the new `@drivenets/design-system` version also changes components other than `DsTable`, and that breaks a test, it is out of scope for this task. Do not fix it; list it in the report.

## 3. Read the migration guide

Read `node_modules/@drivenets/design-system/src/components/ds-table/table-v9-migration.md` fully (in a monorepo it may be under a project's `node_modules`). It has a `before` → `after` example for each change below. Follow it when this prompt and the guide disagree.

## 4. Migrate group A (`DsTable` code)

Apply each step to every file in scope. Prefer `@drivenets/design-system` exports over `@tanstack/react-table` imports in `DsTable` code.

1. **Types.** Replace TanStack types with the `Ds*` types from `@drivenets/design-system`:
   `ColumnDef` → `DsColumnDef`, `CellContext` → `DsCellContext`, `HeaderContext` → `DsHeaderContext`, `Table` → `DsTableInstance`, `TableState` → `DsTableState`, `Row` → `DsRow`, `Cell` → `DsCell`, `Column` → `DsColumn`, `Header` → `DsHeader`, `HeaderGroup` → `DsHeaderGroup`, `FilterFn` → `DsFilterFn`, `SortingFn` → `DsSortFn`, `ColumnHelper` → `DsColumnHelper`. Keep the same type arguments, without the features argument. `ColumnDef` imported from `@drivenets/design-system` still compiles as a deprecated alias of `DsColumnDef`; replace it too.
2. **Column helper.** `createColumnHelper<T>()` (from either package) → `createDsColumnHelper<T>()`. When an array mixes `columnHelper.accessor(...)` columns with different value types, wrap it: `columnHelper.columns([...])`, and drop annotations such as `ColumnDef<T, any>[]`.
3. **`any` value types.** `ColumnDef<T, any>[]` → `DsColumnDef<T>[]` where it compiles. Keep `any` only where a narrower type does not compile, and do not add new `any`.
4. **Sorting.** Rename the column option `sortingFn` → `sortFn`, including in tests, mocks, and shared option objects spread into columns.
5. **Named sort and filter functions.** `DsTable` registers only these string names:
   - sort: `alphanumeric`, `text`, `datetime`, `basic`
   - filter: `includesString`, `inNumberRange`, `equals`, `arrIncludes`, `inDateRange`, `weakEquals`

   For any other name, import the function from `@tanstack/react-table` and pass it instead of the string: `'textCaseSensitive'` → `sortFn_textCaseSensitive`, `'arrIncludesSome'` → `filterFn_arrIncludesSome`, and so on (`sortFn_*` / `filterFn_*`). An unregistered sort name falls back to basic sorting; an unregistered filter name filters nothing. TypeScript does not flag every case (for example names in spread option objects or `as` casts), so search for every `sortFn:`, `sortingFn:`, and `filterFn:` with a string value.

6. **State types.** `VisibilityState` → `ColumnVisibilityState` (from `@tanstack/react-table`). `SortingState` and `ColumnFiltersState` keep their names.
7. **Column `meta`.** `meta` is typed with `DsTable`'s own keys only. Remove any `declare module '@tanstack/react-table'` augmentation of `ColumnMeta` or `ColumnDefBase`. If code reads custom `meta` keys, keep them working at runtime and type them locally: `interface MyMeta extends DsColumnMeta { … }` (`DsColumnMeta` from `@drivenets/design-system`), then `meta: { … } as MyMeta` and `column.columnDef.meta as MyMeta | undefined`. Keep this fix type-only: a new runtime helper exported from app code breaks every `jest.mock` / `vi.mock` factory of that module that does not export it.
8. **Generic code.** Generic helpers or wrappers that pass an unconstrained `TData` to `DsDataTableProps`, `DsTableApi`, `DsColumnDef`, or `Action` must constrain it: `TData extends { id: string }` for anything that reaches `DsTable` props, or `TData extends RowData` (from `@tanstack/react-table`) for column types.
9. **Table instance** (`onTableCreated`, `cell` / `header` context `table`, `column`, `row`):
   - `table.getState().x` → `table.store.state.x`; `columnSizingInfo` → `columnResizing`.
   - Column pinning sides: `'left'` → `'start'`, `'right'` → `'end'` (`column.pin('start')`, `columnPinning.start`, `getStartVisibleLeafColumns()`). `DsTable`'s own `stickyColumns` prop is not part of this change.
   - Pagination, row pinning, faceting, global filter, and grouping APIs no longer exist on the instance. Replace such calls with `DsTable` props or your own code.
10. **Tests and mocks.** Update unit tests and `DsTable` mocks that read column options or instance APIs (`column.sortingFn` → `column.sortFn`, `getState()`, `'left'` pinning, …). Do not weaken or delete an assertion to make it pass; change only the API name it uses.
    - Mocks of `@drivenets/design-system` (`jest.mock` / `vi.mock` factories, shared mock files) must also export every new name the code now imports, such as `createDsColumnHelper`. Otherwise tests fail with `createDsColumnHelper is not a function`. Prefer spreading the real module where the mock already allows it. A synchronous `vi.mock` factory must become async for this:

      ```ts
      vi.mock('@drivenets/design-system', async (importOriginal) => ({
        ...(await importOriginal<typeof import('@drivenets/design-system')>()),
        DsTable: MockDsTable,
      }));
      ```

    - If a `DsTable` test in jsdom renders no rows after the upgrade, the row virtualizer measures 0. Tests that stub `offsetHeight` / `offsetWidth` for this must also stub `clientHeight` / `clientWidth` with the same values.
    - Tests that build a raw TanStack table to check `DsTable` column definitions can pass `dsTableFeatures` (exported by `@drivenets/design-system`) as the table's features, so the columns type-check as they do in `DsTable`.
11. **Type inference.** Prefer removing a type annotation to adding a cast:
    - Do not annotate a `columnHelper.columns([...])` result, or the return type of a function that returns it; let it infer. `ColumnDef<T, never>[]` annotations do not accept display columns either.
    - Remove explicit generics on the component (`<DsTable<Row, string> …>`); let the props infer them.
    - In tests, narrow a `DsColumnDef` union with `'accessorKey' in column` instead of casting.
    - Do not add `as unknown as` or `any` in production code. If you need one in a test, keep it local and say why in the report.

Change only what the upgrade needs. Do not refactor, reformat, or rename anything else.

## 5. Migrate group B (your own TanStack tables)

Code that uses `useReactTable` directly must follow TanStack's own v9 migration. TanStack ships it as agent instructions; read both fully, with the reference files they link, before you edit:

- `node_modules/@tanstack/react-table/skills/migrate-v8-to-v9/SKILL.md`
- `node_modules/@tanstack/table-core/skills/migrate-v8-to-v9/SKILL.md`

In short: `useReactTable` → `useTable` with an explicit `tableFeatures({...})` and row-model slots, `getState()` → `table.state` / `table.store.state`, `sortingFn` → `sortFn`, `left` / `right` pinning → `start` / `end`. Keep each table's behavior the same: sorting, filtering, selection, pagination, and what it renders. Two things the type checker does not show:

- Register a feature for every API the table calls. For example, `row.getVisibleCells()` needs `columnVisibilityFeature`, and sorting needs `rowSortingFeature` plus a `sortedRowModel`.
- v9 resets expanded rows whenever `data` changes (v8 did this only for grouped tables). If a table must keep rows expanded across data updates, set `autoResetExpanded: false`.
- Table options of a feature you do not register (for example `manualPagination` or `pageCount` without `rowPaginationFeature`) no longer type-check. Register the feature if the table uses it; remove the options only if nothing reads them.

Do not leave `useLegacyTable` from `@tanstack/react-table/legacy` in place unless a full migration is not possible; if you use it, say so in the report.

## 6. Check behavior changes that types do not catch

Search for these and fix or report each hit:

- A string `sortFn` / `filterFn` name outside the registered lists (step 4.5): sorting falls back to basic, and filtering on that column stops working.
- `onColumnFiltersChange` passed without `columnFilters`: `DsTable` now applies the filters itself (before, it did not filter). Check this is what the screen expects.
- `onSortingChange` now fires only when sorting really changes. Check code that counts calls or expects a call with the same value.
- `expandAllRows()` with a per-row `expandable` function no longer expands rows that the function excludes.

## 7. Verify

1. Run the type check, lint, and unit tests for every project in scope. Compare with the baseline: no new errors, and fix every error that the upgrade caused.
2. Search again for leftovers in `DsTable` code: `ColumnDef<`, `CellContext<`, `createColumnHelper`, `VisibilityState`, `sortingFn`, `getState()`, `pin('left'`, `pin('right'`, `getLeft`, `getRight`, and string `filterFn` / `sortFn` names outside the registered lists.
3. If the repository has a build for these projects, build at least one app that renders `DsTable`.

## 8. Report

Leave all changes uncommitted for review. Finish with a short report:

- packages and lock files changed
- number of files changed per step above
- baseline vs final type check, lint, and test results per project
- every behavior change from step 6 that you found, with file and line, and what you did
- every cast (`as unknown as`, `any`) you added, with file and reason
- failures outside `DsTable` that the new version caused (step 2.6)
- anything you could not migrate, and why
