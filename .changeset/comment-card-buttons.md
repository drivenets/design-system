---
'@drivenets/design-system': patch
---

Move the actions of `DsCommentCard` and `DsCommentsDrawer` cards out of the card button and show them on keyboard focus. `className` and `style` now apply to a `<div>` around the button; `ref` still points to the button.
