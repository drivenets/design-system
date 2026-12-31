# @drivenets/design-system

## 0.35.0

### Minor Changes

- 3a34717: Use `DsCommentIndicator` directly inside `DsTooltip` or a popover trigger, and pass it any button attribute.
- 3a34717: Find comments and messages in tests by `data-comment-id` and `data-message-id`, and pass `data-*` attributes to `DsCommentsDrawer`, `DsCommentCard`, `DsCommentBubble`, `DsCommentThread` and `DsThreadItem`.
- 3a34717: Pass `ref` and `data-*` attributes to `DsDrawer`.
- a5e82e5: Show your own content below the last row of an infinite scroll `DsTable` with `infiniteScroll.loadingComponent`, in place of the built-in loading row.
- 9b114ba: Name the `DsTable` row expand button "Expand row" / "Collapse row" (was "chevron_right") and expose its expanded state; override the names, also per row, through `expandRow` and `collapseRow` in `locale`.
- da55384: Add `enableSortingRemoval` to `DsTable`; set it to `false` so header clicks only switch between ascending and descending.

### Patch Changes

- 3a34717: Show the actions of `DsCommentCard` and `DsCommentsDrawer` cards on keyboard focus, and let screen readers reach them. `className` and `style` now apply to a `<div>` around the button; `ref` still points to the button.
- 3a34717: Fix `DsCommentsDrawer` ignoring `ref`, now typed as `Ref<HTMLDivElement>`.
- 98835d0: Update dependencies

## 0.34.0

### Minor Changes

- 200a8d3: Translate `DsCommentBubble`, `DsCommentThread` and `DsThreadItem` with `locale` and `formatTimestamp`.
- 200a8d3: Limit `DsCommentBubble` with `maxHeight`, show `sending` and `readOnly` states, choose editable messages with `canModifyMessage`, and get the click in `onClose`.
- 200a8d3: Show a `title` and `subtitle` on `DsCommentCard`, add actions with `slots.actions`, and keep actions visible with `actionsVisibility`.
- 200a8d3: Choose which messages of `DsCommentThread` can be edited with `canModifyMessage`, and scroll its first message with the replies by setting `pinInitialMessage={false}`.
- 200a8d3: Set the `title`, `width`, `overflow` and `actionsVisibility` of `DsCommentsDrawer`, add card actions with `renderCardActions`, and clear the search in one click.
- 200a8d3: Translate `DsCommentsDrawer`, except the date fields' calendar and buttons, and `DsCommentCard` with `locale` and `formatTimestamp`.
- 1b91cf6: Add `DsCodeChip`, an inline chip that marks a stored expression as a variable or a literal and lets the user switch between them.
- 200a8d3: Pass any CSS `width` to `DsPopover.Panel`, and read what was clicked from `event.detail.target` in `onInteractOutside`.
- 5a1ab9c: Add `rowSelection` and `defaultRowSelection` to `DsTable` to control the row selection or preselect rows on mount.
- 75a3f0c: Show a loading row at the bottom of a virtualized `DsTable` while `infiniteScroll.isLoadingMore` is `true`; pass a next-page flag such as `isFetchingNextPage`.
- d017a55: Update `DsToast` to the V2 design, with an inline action in the minimal layout and an `info` style for toasts created without `variant`.

### Patch Changes

- 5a1ab9c: Fix `aria-label`, `aria-labelledby` and `aria-describedby` on `DsCheckbox` not reaching screen readers.
- 200a8d3: Fix the message editor of `DsCommentBubble` and `DsThreadItem` having no accessible name.
- 200a8d3: Fix `DsCommentBubble` reopening or closing the wrong message editor, or keeping its resolve button pending, after switching threads.
- 200a8d3: Fix `DsCommentCard` calling `onClick` when its menu is used.
- 200a8d3: Fix the resolve button of `DsCommentCard`, `DsCommentBubble` and `DsThreadItem` growing while its action is pending.
- 200a8d3: Fix `DsCommentsDrawer` filter chips disappearing in a narrow drawer.
- 200a8d3: Remove the `DsCommentsDrawer` header button that did nothing, and show the resolved toggle only when `onShowResolvedChange` is passed.
- 200a8d3: Fix the `DsCommentsDrawer` date filter matching the wrong days outside UTC.
- 5a1ab9c: Give the `DsTable` selection checkboxes accessible names, localizable through the `selectAllRows` and `selectRow` keys of `locale`.

## 0.33.0

### Minor Changes

- 1c9f467: Mute resolved `DsCommentCard`s and highlight the selected one with `selected` (or `selectedCommentId` on `DsCommentsDrawer`).
- 1c9f467: Edit comments from the `DsCommentCard`, `DsCommentBubble` and `DsCommentsDrawer` menus, open a message editor with `editingMessageId` on `DsCommentBubble` or `editing` on `DsThreadItem`, and keep unsaved edits when saving fails.
- 1c9f467: Show `DsCommentBubble` menu items and `DsCommentsDrawer` card menu items and resolve buttons only when their callback is passed.
- 1c9f467: Unresolve comments and messages in `DsCommentCard`, `DsCommentBubble`, `DsThreadItem` and `DsCommentsDrawer`, with a tooltip and a pending state on the resolve button.
- 935f6ef: Add the `special-layout-*`, `special-order-*` and `special-canvas-*` icons to `DsIcon`.
- f4211f8: Add `DsAccordion`, a list of header rows that each show or hide the content below them.
- e111f3d: Click the field, subfield or operator in the `DsFiltersBar` query builder path to change that step without starting over; name these buttons through `locale.builder`.
- 129473a: Show each filled part of a group field as its own segment, such as `Depth = Direct`, in the `DsFiltersBar` chip.
- 95a26c3: Click a part of a group chip in `DsFiltersBar` to edit the group with that part selected in the query builder.
- 880312a: Let `DsFiltersBar` group parts offer operators other than `=` with `operators`; each part's value now holds its operator.

  - `{ name: 'backup' }` → `{ name: { operator: '=', value: 'backup' } }`

- 0633213: Lay out the parts of a `DsFiltersBar` group field in the filters dialog with `renderParts`, and size that dialog with `slotProps.conditions.dialog`.
- 831b3d8: Add `disabled` to `DsSelectOption` to show an option in `DsSelect` that cannot be picked.
- 0ada000: Add `reserveMessageSpace` to `DsFormControl` to keep room for one line of message under the control, so showing or clearing a message doesn't move the layout.

### Patch Changes

- 84edc6d: Fix a disabled `DsCommentCard` showing hover styles and actions.
- bfcbf67: Update dependencies
- 40812bc: Match the `--background-light-*`, `--background-secondary-subtle-light-*` and `--border-light` tokens, and the light primary `DsButtonV3`, to the DAP design.
- da453fe: Update Radix, Zag, TanStack Virtual and cachified dependencies.
- 743e77e: Match `DsSegmentGroup` border color and `small` size height to the design.
- 8399910: Fix `DsThreadItem` layout to show the avatar in the header and highlight the row on hover.
- 626370c: Show `contains` and `does not contain` in words in `DsFiltersBar` chips and operator menus.
- 57dc0d6: Fix multiline string props showing as invalid JSX in agent docs code snippets.

## 0.32.0

### Minor Changes

- b42d1ef: Add `DsContentIndication`, a status dot that shows whether a content area is empty, valid or has an error.
- 5768e7c: Add `DsSelectionSummary`, a row that shows a label, the number of selected values, a button that opens the full list, and the selected values as `DsTag` children.
- 55cc3eb: Add `initialSorting` to `DsTable` to start with a saved sort, and `setSorting` and `getSorting` to the `DsTable` `ref` API to set or read the sort of a mounted table.
- 868e4ca: Add `getDisabledReason` to `DsFiltersBar` fields to disable a field's filters dialog tab with a tooltip saying why, and keep a disabled `DsVerticalTabs.Tab` wrapped in `DsTooltip` focusable so its tooltip can explain why.
- efe52a0: Show a filter icon on the `DsFiltersBar` add button when the filters view is the only view

### Patch Changes

- 5108f21: Update dependencies
- 07031e4: Update dependencies

## 0.31.0

### Minor Changes

- 7764688: Run `DsTable` on `@tanstack/react-table` v9 and export `dsTableFeatures` with `Ds*` types bound to it. Upgrade notes: `skills/drivenets-design-system-upgrade/`.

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

- 7764688: Ship a `drivenets-design-system-upgrade` agent skill that applies the upgrade notes of every version between the one you upgraded from and the installed one.

## 0.30.0

### Minor Changes

- 5ad53cf: Ship the Storybook docs manifests in `manifests/`, so AI agents read the docs for the version you installed.
- 5ad53cf: Ship `docs/llms.txt` with a Markdown page per component and guideline, so AI agents without the MCP server can read the docs for the version you installed.
- d710818: Ship a `drivenets-design-system` agent skill and setup guide, so app teams can set up their coding agents with one prompt from the README.
- 30291d7: Add `--dap-icons-*` color tokens (`0`, `50`–`950`, `grey`) for DAP state and menu icons
- 721ab4c: Add `DsCanvasControl`, a vertical toolbar for the icon-only actions of a canvas, diagram or map.
- 8c93156: Add `DsDapHeaderLogo`, the white DAP mark and wordmark lockup for the top bar.
- 491b782: Add `DsDapIcon`, the DAP brand mark in dark blue or white at 16 or 32 px.
- 7998999: Add `renderOption` and `isOptionDisabled` to `DsFiltersBar` enum fields, and `normalizeDraft` to `DsFiltersBar`, to draw custom option rows and apply rules across fields while the filters dialog or query builder is open.
- a7be0aa: Add a `group` field type to `DsFiltersBar`: one filter made of parts that always go together.
- dc3b2a8: Load the options of a `DsFiltersBar` enum field from the server as the user types with the new `loadOptions`, and read each selected option's `label` and `data` from the condition's `options`.
- 9209fbe: Add a `tree` field type to `DsFiltersBar`.
- 89ab614: `DsFiltersBar` wrap-up:

  - Add `slotProps.search.applyMode: 'change'` to apply the search as the user types, after `applyDelay`.
  - Show the checked nodes of a tree field when its panel opens: their parent branches start expanded.
  - Fix chips with an operator menu being taller than other chips, and match the operator menu button and the query builder part boxes to the design.

- 9e78196: Add `DsListItemControl`, a list row with an icon, a title and a description, and `DsListItemControlGroup` to reorder rows by drag or keyboard.
- 2ed4ddb: Add `DsNetGenLogo`, the NetGen AI companion's brand mark, in color and greyscale tones.
- 20f285d: Lay out `DsRadioGroup` items in a row with `orientation="horizontal"`.
- 9866ad4: Add a `badge` prop to `DsTextInput` that pins a short text or icon marker to the start edge of the field.
- 13b3f76: Remove the advanced view and the Advanced query from `DsFiltersBar`.
- 830045f: `DsFiltersBar` search now holds one applied search in its field instead of adding search chips, and `slotProps.search.scopes` lets users pick where the text is searched.
- c7f6e63: Overriding a `--z-index-*` tier token now moves the overlays of `DsModal`, `DsDialog`, `DsDrawer`, `DsTooltip`, `DsChipGroup`, `DsSelect`, `DsDropdownMenu`, `DsDateInput`, `DsDatePicker`, `DsTimePicker`, `DsTable` and `DsTree` with it.

### Patch Changes

- c955b81: Fix the `DsDatePicker` calendar stretching to the width of a wide input.
- 8fc0d7c: Match the `DsDrawer.CloseTrigger` hover and focus states to the design, and add a `locale.close` prop for its accessible name.
- 8ff7fd1: Fix `DsFiltersBar` search scope rows not spanning the full width of their popover.
- 8ff7fd1: Mark search matches in `DsFiltersBar` tree options with the same highlight as the `DsTable` column picker.
- a2e8041: Show the props of `DsCard`, `DsSegmentGroup`, `DsStack`, `DsTabs` and `DsTree` in the DS MCP `docs-show` output.
- 63f1023: Fix the `DsModal` header and footer dividers to span the full width in the `border` color, as in Figma.
- 1a9193a: Match the `DsModal.CloseTrigger` and `DsModal.FullScreenTrigger` hover and focus states to the design, and add a `locale.close` prop for the close button's accessible name.
- 77dc9bf: Fix small `DsSegmentGroup` being 2 px taller than the design.
- bf13475: Fix `DsTag` medium and small sizes being 2 px taller than the design.
- 1c685c6: Show the `DsTree.Sortable` drop line in the primary action color, matching Figma's only insertion indicator state.

## 0.29.0

### Minor Changes

- 9f025fa: Give a `DsBulkActions.Item`, its menu entries and a `DsDropdownMenu.Item` an accessible name other than the visible label with the new `aria-label` prop.
- dc325ba: Add `DsCable`, a line for one cable between two locations on a map.
- 368f1a1: Add `rowSize="auto"` to `DsTable` so rows grow to fit wrapped or multi-line cell content.
- d1855b0: Add `DsTechnology`, a line that shows the network technology and lifecycle stage of a service path.

### Patch Changes

- bb01a77: Fix screen readers announcing a `DsButtonV3` without `selected` as a toggle button.
- f208a7f: Fix `DsStepper` step labels and connector lines not lining up with the center of the step indicator.
- 88ce255: Fix `DsTable` columns without a `size` widening the table past its container when they hold long content.
- b66c003: Fix `DsToast` `actions` so footer buttons line up on the right with even spacing, without a wrapper.
- bb01a77: Match the `DsToast` close button's hover and focus states to the design.
- 48cf303: Fix the selected `DsVerticalTabs.Tab` so it shows the blue background and blue right border from the design.
- 2f6b7d3: Update dependencies
- cff8d68: Update dependencies

## 0.28.0

### Minor Changes

- 3cecbf9: Add `DsBreadcrumbBack`, a standalone back crumb for drawer and modal drill-down headers.
- b4c82b5: Add `stickyUtilityColumns` to `DsTable` to let the expander, select, reorder and row actions columns scroll with the content.

### Patch Changes

- 95b10e8: Fix the `DsBreadcrumb` dropdown crumb to show a chevron instead of a drop-down triangle, matching the design.
- 15710a6: Match `DsBreadcrumb` item hover, keyboard focus and pressed states to the design, and stop a mouse click from leaving a focus outline.

## 0.27.0

### Minor Changes

- d8d0c38: Add a search field to the `DsTable` Columns popup (`columnDisplay`), with new `clearSearch` and `noMatchingColumns` locale strings.
- 0bc1a60: Add `DsPinDevices` component
- b43e06a: Add the `--z-index-popover` CSS custom property, so `DsPopover.Panel` and the `DsTable` column filter popover can open above `DsDrawer` and `DsModal`.
- a0c2136: Add `--z-index-popover`, `--z-index-drawer`, `--z-index-modal`, `--z-index-dropdown` and `--z-index-tooltip` tokens so apps can stack their own overlays against the design system's tiers.

### Patch Changes

- 9fc5955: Bump `@ark-ui/react` to 5.40.0 and `@zag-js/*` to 1.47.0.

  - Fix `DsCheckbox` mounted with `checked="indeterminate"` being announced as unchecked by assistive technology

- b390d34: Show the full `DsKeyValuePair` value in a tooltip on hover when it is truncated.
- 2caad9a: Fix `DsStepper` to match the design: in the horizontal stepper only the current step's line is highlighted and pending labels use the main text color, error steps use a neutral line, step descriptions use the secondary text color, and `DsNextStepButton` shows a trailing arrow.
- 5ec047e: Fix `DsTable` cells showing an icon beside wrapping text being cut to one line in Safari; cells with their own block or flex layout no longer get the two-line clamp, but text, spans and links still do.
- 5ed0772: Fix the `DsTooltip` arrow being a different color from the tooltip body.
- d8d0c38: Fix `DsTree.Root` with `typeahead={false}` still moving focus when a letter is typed.
  Fix `DsTree.Sortable` sizing the drop space below the list from root nodes that render nothing.
- fe8d556: Fix `BREAKPOINT_LG` being `NaN` in 0.9.0 through 0.26.0, so responsive props such as `DsStack` `direction` now switch at the `lg` breakpoint.
- 2835841: Fix `DsPopover`, `DsDropdownMenu`, `DsDatePicker`, `DsDateRangePicker`, `DsDateInput`, `DsTimePicker`, `DsCodeInput` and `DsTable` column filter popups being unreachable by screen readers inside `DsModal` and `DsDialog`.

## 0.26.0

### Minor Changes

- 2115db7: Add a tags mode to `DsAutocomplete` (`multiple`) for picking existing options or creating new ones as removable tags.
- 102842d: Add drag-and-drop sorting to `DsTree` with `DsTree.Sortable`, and to the `DsTable` Columns popup with `reorderableColumns`.
- 1ed0d8e: Add `DsMapPin` component

### Patch Changes

- fe93a92: Fix the `DsTag` delete button being hidden until the tag is hovered or focused.

## 0.25.0

### Minor Changes

- 120cd46: Stop static `DsStatusBadgeV2` badges from acting as screen reader live regions, and accept `aria-live` for badges that update in place.
- 98906e9: Add `slotProps.input` to `DsTextInput` to set ARIA attributes and `role` on its `<input>`.

### Patch Changes

- 1515343: Fix `DsTable` throwing on mount in jsdom tests, and stop its row actions from briefly overflowing the table while the icon font loads.
- 3fc7cfd: Fix low-contrast dropzone text in `DsFileUpload`, and make its select-file button the dropzone's only keyboard and screen-reader control.
- 13c549d: Darken `--font-action` and `--font-action-hover` to meet AA text contrast on `--background-page`.
- 3d2d3a7: Fix the required asterisk in `DsFormControl` sitting too close to the label text.
- b0297ff: Fix `DsIllustration` and `DsEmptyState` illustrations showing a white tile on non-white surfaces.
- 15540a8: Fix screen readers not announcing the highlighted `DsSelect` option while typing in its search field or after reopening a multi-select with chips.
- 14fe429: Fix `DsSelect` failing the axe `aria-required-children` check when it shows the search input or the multi-select chips.

## 0.24.0

### Minor Changes

- 4d93895: Show a `DsTooltip` on a disabled `DsButtonV3` on hover and keyboard focus, so it can explain why the button is unavailable.
- 0a2f456: Add sticky columns to `DsTable`, set with `stickyColumns` or from the `columnDisplay` Columns button.

  - `DsTable` now scrolls both ways in one container, with a sticky header, so the vertical scrollbar stays at the visible right edge.
  - A virtualized `DsTable` takes its height from its parent; without a bounded height it collapses to zero height.
  - The row actions column is narrower, matching Figma.
  - The `columnDisplay` Columns button and popup match Figma.

- 6daf328: Add `state` (`'disabled'` or `'comingSoon'`) and `tooltip` to `DsMainMenu` utility links, so a link can be listed as unavailable with an explanation.
- ad16bf5: Add `columnDisplay` to `DsTable`: a Columns button in the header that shows and hides columns.
- a15a2bf: Add `getExpandedRowIds()` to the `DsTable` API, so the expanded rows can be saved and restored with `expandRows()`.

### Patch Changes

- 3e83c6f: Fix keyboard selection in `DsSelect` search mode: arrow keys, Home, End and Enter now only reach options that match the search.

## 0.23.1

### Patch Changes

- be3f954: Fix `DsAutocomplete` options being unreachable by screen readers inside `DsModal` and `DsDialog`, and `DsSelect` options becoming unreachable after a `DsModal` is closed and reopened.
- d93e4b2: Cap `DsToast` height at 400px so long descriptions scroll
- e6afe56: Fix `DsTable` empty state drifting off-center when columns overflow horizontally; it now stays centered in the visible area while scrolling
- f25561a: Fix `DsSelect` search input scrolling out of view when the dropdown opens with a selected option further down the list, and keyboard-highlighted options being hidden behind it.

## 0.23.0

### Minor Changes

- f9f81df: Add full screen mode to `DsModal`
- 5eab0a1: Add the query builder view to `DsFiltersBar`.
- e9735a8: Add the pinned filters row to `DsFiltersBar`.
- 9fce9f3: Add `DsFiltersBar` component
- ffc55a9: Update vertical `DsTabs` to the V2 design, and add `selectedCount` and `pinned` to `DsTabs.Tab`.
- 383e4e3: Add the collapsed summary and the expand/collapse button to "DsFiltersBar"

### Patch Changes

- 9ca69b9: Update ark-ui to 5.39.3 and zag-js to 1.45.0 (unpinned). Fixes menu items not selecting on click without a prior hover.
- 907898d: Fix `DsTable` row actions getting clipped

## 0.22.0

### Minor Changes

- 5431dd1: Add the search field and search chips to "DsFiltersBar"
- 328dee3: Make `DsPopover` and `DsTooltip` controllable and composable on a shared trigger
- 96d963a: Add nested submenus (`children`) and reason tooltips on disabled items to `secondaryRowActions` in `DsTable`.

### Patch Changes

- 70dec90: Downgrade ark-ui to 5.37.2 and zag-js to 1.41.2 (the versions ark-ui 5.37.2 ships with), pinned.

## 0.21.0

### Minor Changes

- da76266: Add query parsing, validation, and syntax help to "DsFiltersBar.Query"

### Patch Changes

- 9c4c26e: Fix `DsCheckbox` size to match Figma
- f386344: Fix `DsDrawer` flashing its close animation on mount.
- da76266: Fix a second click reopening "DsPopover" when it opens on hover

## 0.20.0

### Minor Changes

- f8644e0: Add "DsCodeInput" component
- a38954b: Add `size` (`'medium' | 'large'`) and an `actions` slot to `DsCheckbox`.
- b4c98c2: Add an `invalid` state and `aria-describedby` to "DsCodeInput"
- f066e7e: Add `DsPinToggle` component.
- 46174bf: Add `operator-filter` and `query-filter` variants to `DsTag`, plus `shape`, `warning` and `onExpandClick` props
- 0eaff5f: Add hover triggering to `DsPopover`

### Patch Changes

- 1f0f795: Add "special-adv-filters" (Advanced Filters) to `DsIcon`
- ac4f55e: Add "DsSavedFilters" component
- 825f18d: Add "DsPopover" Anchor and focus events
- b2ee079: Update `DsSegmentGroup` styles
- d38dd57: Fix "DsFormControl" so `hideLabel` keeps the accessible name, and so its message is announced and linked to `DsFormControl.CodeInput`. `DsCodeInput` accepts `aria-describedby` for that link.
- 42f0da6: Update dependencies
- 7677183: Update dependencies
- 225f1c7: Update dependencies
- 225f1c7: Give the colliding `Components/Table/Filters` story files unique titles (`Filters`, `Search`, `Filters Panel`) so every file reaches the MCP component manifest, and keep the full-toolbar showcase stories out of the manifest
- aa8f499: Fix `DsToggle` losing its `aria-label` accessible name when it has no `label` or `children`.
- 205b07f: Fix an open `DsTooltip` swallowing clicks on elements it overlaps.
- c52efbd: Fix `DsTree.Branch`, `DsTree.BranchControl` and `DsTree.BranchText` dropping injected props.
- 2f6872c: Update dependencies
- f651ade: Update dependencies

## 0.19.0

### Minor Changes

- abb60cc: Add `DsTopBarNavigation` and `DsBotButton` components.
- 921a215: Add `DsBulkActions` component.
- fc668ce: Add "DsEmptyState" component
- 2e837cf: Add `DsMainMenu` component

### Patch Changes

- b70812a: Fix redundant space in the right side of DsTable's header
- dbd7d20: Fix `DsDropdownMenu.Item` dropping injected props so a wrapping `DsTooltip` (via `asChild`) now opens on hover.
- fc16288: Add `DsIllustration` component
- 60e42b9: Change default color for `secondary` and `tertiary` variants in `DsButtonV3`
- 813242e: Add text ellipsis for column headers in "DsTable"
- 9c2e00d: Update dependencies
- a64fea0: Add `interactive`, `openDelay`, and `closeDelay` props to `DsTooltip`.
- 2938451: Configurable width for select, expand, reorder `DsTable` columns

## 0.18.1

### Patch Changes

- bf09024: Change `DsTagFilter` to match new design.

## 0.18.0

### Minor Changes

- 2a9b357: Add Blue-grad tokens (`--blue-grad-1`, `--blue-grad-2`, `--blue-radial-grad`).
- 33b48af: Add `DsSlider` component
- a836822: Align `DsAutocomplete`, `DsSelect`, and `DsTextInput` to a shared set of field heights (large 40px, default 36px, small 28px).
- 9a06e07: Add "Column Resizing" to "DsTable"
- a767a43: Add `highEmphasis` prop to `DsButtonV3`.
- bad768f: Add rebranding to the `DsWorkspaceHeader` (stories, colors).

### Patch Changes

- ef0175b: Add support for live and async validation in `DsTable`
- 0241a35: Fix virtual table height by filling parent element height
- aaa55a3: Switch heading typography to the Poppins font across the type scale and load Poppins via the Google Fonts loader
- 599a230: Change `DsButtonV3` to match new designs (Figma DsButtonV4)

## 0.17.0

### Minor Changes

- 8b835ec: `DsTree.Root`: expose `focusedValue`, `defaultFocusedValue`, and `onFocusChange` so consumers can control which node holds keyboard focus.

### Patch Changes

- 2aa3a9a: Add optional `controls` prop and make header background grey in `DsTable`.
- 70aebb1: Update dependencies
- f0e35ba: Fix `.d.ts` issues due to TS 7 changes in https://github.com/microsoft/typescript-go/issues/3970
- 81252b2: Fix `DsFormControl.NumberInput` not forwarding `id` to the underlying input.

## 0.16.0

### Minor Changes

- 3f14f7f: Add `DsSiteNode` component
- 2348729: add code connect for `DsDrawer`, `DsDropdownMenu`, `DsPanel`, `DsPopover`, `DsToast`, `DsTooltip`
- c6f9521: Remove deprecated tokens
- c8cba46: Add text ellipsis props (`truncate`, `tooltip`, `tooltipContent`) to `DsTypography`
- 702c564: Migrate `DsTooltip` from Radix to Ark UI and add `placement`, `disabled`, and `getAnchorRect` props (with `TooltipPlacement` / `TooltipAnchorRect` types) for virtual anchor positioning

### Patch Changes

- a2f02db: fix `anchorRef` prop type in `DsDialog` component
- 44e9a51: Add Code Connect to `DsDivider`, `DsAvatarGroup`, `DsAvatar`, `DsBreadcrumb`, `DsKeyValuePair`, `DsStepper`
- 0aaa7db: Add `DsUserCard` — an avatar + name/subtitle identity header.
  Add an `align` prop (`'end' | 'stretch'`) to `DsDropdownMenu.Actions` so one slot covers both the right-aligned button row and full-width footer actions like logout.
- 5a0f7a5: re-export `createColumnHelper` and the `ColumnDef` type from `@tanstack/react-table`
- d6c114b: sync tokens with Figma variables

## 0.15.0

### Minor Changes

- b9bf892: Add an `onOpenAutoFocus` prop to `DsDrawer`. Call `event.preventDefault()` to stop the drawer from stealing focus on open, keeping the caret where it was (e.g. in a text input that triggered the drawer) for type-ahead / popover patterns.

### Patch Changes

- b9bf892: Fix `DsDrawer` intercepting pointer events while closed. A closed (or closing) drawer stays mounted and transformed; for inset/offset drawers this could land the invisible content over neighboring UI and swallow its clicks. Closed-state content is now `pointer-events: none`, so a closed drawer is fully click-through regardless of docked position, while open drawers (including during the open animation) stay interactive.
- f672a7c: Add `DsProgressTaskBar` component
- 99099bc: Add a `loading` prop to `DsTable`
- c429032: Add `ColumnDef.editDisabled` to `DsTable` for locking individual editable cells.

## 0.14.0

### Minor Changes

- c075421: Change `DsPopover` by adding new components, and preserving old API.
- 261991f: Add `key-value` variant and optional `value` prop (only accessible in `key-value` variant) to `DsTag`.
- cfd37ce: Scrollbars now auto-hide and only show on hover. At rest the thumb is subtle (10px); on hover it widens (12px) and darkens for clearer affordance, with rounded corners and a semi-transparent track.

### Patch Changes

- 0537552: Sync tokens with Figma variables
- 0671c4e: Update dependencies
- 1b5d16a: Fix wrong tokens in `DsButtonV3` for `light` color.
- 2a36ac1: Add grouping functionality to `DsTable`
- 7b82a7a: Fix virtualized `DsTable` briefly flashing its empty state when the `data` prop changes.

## 0.13.0

### Minor Changes

- 1c3f97b: Rename `DsWorkspace` to `DsWorkspaceLayout`.
  Add extended layout compound parts (`Body`, `SideMenu`, `LeftPanel`). `Content` now always applies content-area spacing — visual change for existing simple-shell consumers.
- 86c0781: Add inline editing to `DsTable`

### Patch Changes

- fab30fb: Add "hideLabel" prop to "DsFormControl" component
- f58b04d: Fix a big body scroll lock issue on drawer/modal close.
- 556aacd: Update `DsTable` scroll, use thin scrollbar for header
- d637626: Add column filtering functionality to `DsTable`

## 0.12.1

### Patch Changes

- aa6d1e5: Add `DsCatalogLayout` component

## 0.12.0

### Minor Changes

- ba113ed: Add `DsStatusBadgeV2` component.
  Deprecate `DsStatusBadge` component.
- c7579a1: Add `infiniteScroll` prop to `DsTable`, letting it handle viewport/scroll and auto-fill pagination while consumers manage data and loading state.

### Patch Changes

- 665acbc: Update styling for `DsKeyValuePair` component
- 8b3a7fb: Fix `DsAutocomplete` placeholder color
- de59a6c: Style fixes for `DsDropdownMenu`

## 0.11.1

### Patch Changes

- ae315b6: Improve release process

## 0.11.0

### Minor Changes

- 8723a60: Migrate DS codebase to new tokens

### Patch Changes

- c4d5afd: Add `variant` prop to `DsDropdownMenuItem`
- a3d191b: Fix `DsTable` row selection

## 0.10.0

### Minor Changes

- dcd7756: sync Figma tokens with codebase

### Patch Changes

- c37cc37: Add `DsWorkspace` component
- a602f56: Add `color` prop to `DsTypography` component
- 631fc17: Update `DsCheckbox` component and use ark.
  Add `DsCheckboxGroup` and `useCheckboxSelectAll` hook for handling nested checkboxes.
- ec1986b: Add `onBlur` property to `DsDatePicker` and `DsTimePicker`
- 4b3efb5: Add targeted JSDoc to component props for AI manifest quality
- 14dd00f: Update `DsRadioGroup` component and use ark.
- ec5df4e: Improve build process
- 661081f: Make `gutter`, `margin` props for `DsGrid` responsive. Make `colSpan`, `rowSpan` props for `DsGridItem` responsive.
- 1e65136: Add "special-leading-icon" to `DsIcon`
- 9793e54: Set correct `z-index` for `DsTimePicker` dropdown
- e314e15: Add `color` prop to `DsIcon`
- c925bf0: Fix `DsSelect` broken spacing in small size

## 0.9.1

### Patch Changes

- d0bf909: Update dependencies
- b2d1512: Make `DsButtonV3` `size` prop responsive
- e1a2b8d: Add `hidden` prop to `RowActions` in `DsTable` component

## 0.9.0

### Minor Changes

- 30c4bfd: Add `DsStack` layout component
- 43d78e2: Add `DsSplitButton` component
- d1e3b36: Add responsive prop support at 1440px breakpoint with CSS-first styling and `useResponsiveValue` hook for JS conditional rendering
- bbfff67: Add the `DsButtonV3` component

### Patch Changes

- dece9c6: fix wrong border color of disabled `DsButtonV3`
- 4973d40: fix styles of input based components in disabled state
- 6b4f32a: fix border-color of input based components in disabled state
- f45a048: Add `width` (responsive), `style` props to DsPanel
- 6995a02: Align clear button behavior across `DsDatePicker` and `DsTimePicker` components
- 2ec99f0: fix focus styles of `DsButtonV3`
- 492b04c: Fix `DsTable` bulk action hides table data
- 4863637: Update dependencies
- 22bd508: Make `columns` prop in `DsDrawer` responsive
- 1676f6d: Improve build process

## 0.8.0

### Minor Changes

- 73e3010: Add `DsDatePicker` component
- 1fa6a48: Deprecated `DsDateInput` component
- 27151fc: Add `DsKeyValuePair` component
- 5cd65b4: Add `DsTimePicker` component
- ad3aad4: Add `DsDateRangePicker` component

### Patch Changes

- 0335e72: Capitalize only the first word in `DsStatusBadge`
- 6dc2bbe: Fix font size in `DsDropdownMenu` item
- 8aaa33b: Update dependencies
- 56d993b: Fix table issues related to React Compiler
- 8c56a53: Add `hideActionRequired` prop to `DsCommentBubble`
- 7752e64: Add aria role to `DsLoader`
- 5a59014: Remove ellipsis from `DsTooltip`
  Add `slotProps` to `DsTooltip`
- e6da4c4: Fix `DsAutocomplete` onValueChange trigger, fix clear button
- 16f7361: Fix styles in `DsCommentBubble`
- eef2a74: Use semantic HTML structure in `DsTable` empty view
- ba7fb97: Fix File prototype loss in `DsFileUpload`

## 0.7.3

### Patch Changes

- 0a8cdaa: Add `isSelected` prop to `DsTableRow`

## 0.7.2

### Patch Changes

- 7b6e27e: Remove outline for focus state for `DsDropdownMenu` component
- f2aea4f: Update dependencies
- 9d0dd60: Added `onFocus` prop to `DsTextInput` component
- cb7dc51: Add `tiny` size to `DsButton`
- 5a4c765: Fix too big clear button in the `DsExpandableTextInput`
- 0034c39: Added `readonly` property to `DsTextInput` component
- 99a7aa6: Add `renderValue` prop to the `DsSelect`
- 92075b8: Add `bottomOffset` and `scrollDirection` properties to `onScroll` callback in `DsTable` component
- b99dee2: Add "warning" variant to `DsCheckbox`

## 0.7.1

### Patch Changes

- cf27655: Make `@tanstack/react-router` a peer dependency
- 07faa44: Add `hideInfoText` prop to the `DsFileUpload`
- 6ffbcf9: Add `hideClearButton` prop to the `DsDateInput`

## 0.7.0

### Minor Changes

- 7dc80d8: Add DsArcProgress component
- 9381dc7: Add `DsProgressDonut` component
- e5c66ff: Add `DSCommentBubble`, `DSCommentCard`, `DSCommentIndicator`, `DSCommentDrawer` components
- 7b1cbe1: Update `DsTagFilter` to support a new design
- aa1f4f3: Add `DsFilterStatusIcon` component
- f5cec0a: - Add `ProgressLinear` component
- 314484c: Add `DsTree` component
- d4d33e6: Add loading state for `DsAutocomplete`

### Patch Changes

- b11c027: Add `renderOption` prop to `DsSelect` for custom option rendering
- c1d1db8: Fix table component to support expandable rows when virtualization enabled
- fb76d61: Add programmatic row expansion in Table component
- 9b3299e: Add missing `@tanstack/react-router` dependency
- 1f8f0e3: Update dependencies
- 59c08a9: Fix `DsStepper` visual issues (scrolls, sizing)
- ea5cb59: Fix stale hover effect in action menu in `DsTable`
- 439177e: Fix `DsButton` design v1.2 to have a transparent background and border for tertiary type
- 62d0bb7: Update dependencies
- 4eb5918: Fix DsTable expandable and selectable columns width
- 65d66fc: Fix `DsExpandableTextInput` default value, collapsing

## 0.6.1

### Patch Changes

- 9491d59: Fix common js build

## 0.6.0

### Minor Changes

- 9b50b80: - Add horizontal version, more composition options to `DsStepper`
  - Add draggable option for floating panel to `DsPanel`

## 0.5.0

### Minor Changes

- 8fa2522: - Add `Card` component

### Patch Changes

- f485640: Updates dependencies
- ea528b9: - Add `className` option to the SecondaryRowAction props
- 298d259: - Add special icons from Figma to the `DsIcon`

## 0.4.0

### Minor Changes

- 888480d: Fix tab not closing
- f924d2f: - Add layout and variant (info) props to `DsModal`
  - Deprecate `DsConfirmation`
- 8e01acd: Add `DSAutocomplete` component

### Patch Changes

- 87f96dd: Fix dropdown z-index issue
- 6d5f4f0: Add support for controlled table filters

## 0.3.0

### Minor Changes

- 072854f: Add `DsTabs` component
- f36f9f4: - Add `DsSkeleton` component
  - Add `DsLoader` component

### Patch Changes

- 393cf6d: Fix the date input min-width

## 0.2.0

### Minor Changes

- 9bd668b: Add 'DsAvatar' component
- 1881953: - Added `DsTag` component
  - Added `DsTagFilter` component
  - Deprecated `DsChip` component
  - Deprecated `DsChipGroup` component

## 0.1.0

### Minor Changes

- 631b216: Add `DsToggle` component
- 4f9a5c1: Added `DsDateInput` component
- 117b26d: Prevent button from being stretched
- 1efac4c: Add 'DsDivider' component
- e8f00ab: Action menu within 2 levels hierarchy
- fbc439a: Fix `DsTable` filters exports

## 0.0.5

### Patch Changes

- 2c5317f: Add `DsSegmentGroup` component
- 3a2973f: Add readme

## 0.0.4

### Patch Changes

- 5e21f4b: Add React Compiler

## 0.0.3

### Patch Changes

- 30483ae: Fix build issues
- 17c1f0f: Export css bundle

## 0.0.2

### Patch Changes

- cd458e3: Configure trusted publishing

## 0.0.1

### Patch Changes

- ec3c59f: Initial release
- 44ab489: Improve package typings
- b75e9e6: Add license
