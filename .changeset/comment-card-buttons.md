---
'@drivenets/design-system': minor
---

Show the actions of `DsCommentCard` and `DsCommentsDrawer` cards on keyboard focus, and let screen readers reach them. Upgrade notes: `skills/drivenets-design-system-upgrade/`.

- actions inside the card's `<button>` → next to it, in a `<div>` around both
- `className`, `style`, `data-selected`, `data-resolved` and `data-disabled` on the `<button>` → on that `<div>`; `ref` still points to the button
- `.my-card:disabled` → `.my-card[data-disabled]`
