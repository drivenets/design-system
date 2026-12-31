/**
 * Column id used for the synthetic expander column injected when `expandable` is set.
 */
export const EXPANDER_COLUMN_ID = 'expander';

/**
 * Width (in px) of the expander column.
 */
export const EXPANDER_COLUMN_WIDTH = 36;

/**
 * Column id used for the synthetic selection column injected when `selectable` is set.
 */
export const SELECT_COLUMN_ID = 'select';

/**
 * Width (in px) of the selection column.
 */
export const SELECT_COLUMN_WIDTH = 36;

/**
 * Column id used for the synthetic reorder column injected when `reorderable` is set
 * (non-virtualized tables only).
 */
export const REORDER_COLUMN_ID = 'reorder';

/**
 * Width (in px) of the reorder column.
 */
export const REORDER_COLUMN_WIDTH = 60;

/**
 * Column id used for the synthetic trailing column injected when row actions are declared.
 * Namespaced because `DsTableCell` swaps this column's content, so it must never match a consumer id.
 */
export const ROW_ACTIONS_COLUMN_ID = '__dsRowActions';

/**
 * Width (in px) of one row action button. Must match `.rowActionIcon` in
 * `ds-table-row-actions-cell.module.scss` and `.columnDisplaySlot` in
 * `ds-table-header.module.scss`.
 */
export const ROW_ACTION_BUTTON_SIZE = 36;

/**
 * Gap (in px) between row action buttons. Must match `.rowActions` (`--xs`) in
 * `ds-table-row-actions-cell.module.scss`.
 */
export const ROW_ACTIONS_GAP = 8;

/**
 * Horizontal padding (in px) on each side of a row actions cell. Must match
 * `.rowActionsCell` (`--xs`) in the row styles.
 */
export const ROW_ACTIONS_CELL_PADDING = 8;

/**
 * Column id for the trailing Columns button injected when `columnDisplay` is set.
 * Namespaced so it cannot collide with a consumer column id.
 */
export const COLUMN_DISPLAY_COLUMN_ID = '__dsColumnDisplay';

/**
 * Width (in px) of the column-display utility column. Matches the 52px
 * single-icon trailing cell in the Figma table spec.
 */
export const COLUMN_DISPLAY_COLUMN_WIDTH = 52;

/**
 * Injected utility leaf ids (`select`, `expander`, `reorder`, `__dsRowActions`,
 * `__dsColumnDisplay`). Present in internal sizing for layout; omitted from the
 * public `onColumnSizingChange` payload.
 */
export const BUILTIN_COLUMN_IDS: ReadonlySet<string> = Object.freeze(
	new Set([
		SELECT_COLUMN_ID,
		EXPANDER_COLUMN_ID,
		REORDER_COLUMN_ID,
		ROW_ACTIONS_COLUMN_ID,
		COLUMN_DISPLAY_COLUMN_ID,
	]),
);

/**
 * Number of placeholder skeleton rows rendered while the table is `loading`.
 */
export const SKELETON_ROW_COUNT = 5;

/**
 * Id of the placeholder row rendered below the data while infinite scroll loads more rows.
 */
export const LOADING_ROW_ID = 'ds-table-loading-more';

/**
 * Space (in px) kept free below the last row while the bulk actions bar is
 * visible, so the bar never covers it. Must match `$bulk-actions-reserved-space`
 * in `ds-table.module.scss`.
 */
export const BULK_ACTIONS_RESERVED_SPACE = 80;

/**
 * Virtualizer key of the row that holds `infiniteScroll.loadingComponent`.
 */
export const LOADING_COMPONENT_KEY = 'ds-table-loading-component';

/**
 * Default minimum width (in px) a column can be dragged to when
 * `resizableColumns` is enabled. Overridable per column via `columnDef.minSize`
 * (including values below this default). There is no default max; set
 * `columnDef.maxSize` on a leaf to cap it.
 */
export const RESIZE_MIN_COLUMN_WIDTH = 52;

/**
 * Pixel width of the full-height resize overlay divider. Must match
 * `$resize-divider-width` in `styles/_variables.scss`.
 */
export const RESIZE_DIVIDER_WIDTH = 2;

/**
 * Width (in px) kept free at the inline end of every row while the table
 * overflows vertically, so columns never sit under the vertical scrollbar and
 * keep the same widths whether the scrollbar takes layout space or overlays
 * the content. Must match `$scrollbar-default-size` in `styles/_scrollbars.scss`.
 */
export const SCROLLBAR_GUTTER_WIDTH = 10;

/**
 * Width change (in px) applied per Arrow key press when a resize handle is
 * focused.
 */
export const RESIZE_KEYBOARD_STEP = 10;

/**
 * Larger width change (in px) applied when Shift is held with an Arrow key on a
 * focused resize handle.
 */
export const RESIZE_KEYBOARD_STEP_LARGE = 40;
