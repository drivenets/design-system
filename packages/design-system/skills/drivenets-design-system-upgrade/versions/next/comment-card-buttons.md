# `DsCommentCard` actions are outside its button

The root of `DsCommentCard` was a `<button>` with the actions (menu, resolve button, `slots.actions`) inside it. The root is now a `<div>` that holds the button and, next to it, the actions. `DsCommentsDrawer` renders the same cards.

| On the root `<div>`                                                  | On the inner `<button>`                                    |
| -------------------------------------------------------------------- | ---------------------------------------------------------- |
| `className`, `style`                                                 | `ref`, `onClick`, `disabled`, `aria-label`, `aria-current` |
| `data-selected`, `data-resolved`, `data-disabled`, `data-comment-id` |                                                            |

## Scope

Find the files that use `DsCommentCard` or `DsCommentsDrawer`, then the styles for the classes they pass and the tests that render them.

## CSS

Replace selectors that expect the class or a `data-*` state on the button:

| Before                             | After                                         |
| ---------------------------------- | --------------------------------------------- |
| `.my-card:disabled`                | `.my-card[data-disabled]`                     |
| `.my-card[aria-current]`           | `.my-card[data-selected]`                     |
| `.my-card:focus-visible`           | `.my-card:has(> button:focus-visible)`        |
| `.my-drawer button[data-selected]` | `.my-drawer [data-comment-id][data-selected]` |

## Tests

`getByRole('button', { name: /Comment #42/ })` still finds the button, but the actions, `className` and `data-*` states are no longer in or on it. Start from the card root for those:

```tsx
// before
const card = screen.getByRole('button', { name: /Comment #42/ });

within(card).getByRole('button', { name: 'Resolve comment' });
expect(card).toHaveAttribute('data-selected');
expect(card).toHaveClass('my-card');

// after
const cardButton = screen.getByRole('button', { name: /Comment #42/ });
const card = cardButton.closest<HTMLElement>('[data-comment-id]')!;

within(card).getByRole('button', { name: 'Resolve comment' });
expect(card).toHaveAttribute('data-selected');
expect(card).toHaveClass('my-card');
```

`toBeDisabled()` and `aria-current` assertions stay on the button.

## Behavior changes types do not catch

- `ref.current` is still the button, so `ref.current.click()` and `ref.current.focus()` work as before. Code that reads `className`, `style` or `dataset` from it must read them from the root.
- `.click()` or `.focus()` on the element with your `className` no longer reaches the button. Use `ref`, or the `button` inside that element.
- The root no longer clips its content. If your class sets a larger `border-radius`, add `overflow: hidden`.
- The root is a grid instead of a flex container. Check classes that set `display`, `flex-direction` or `gap`.
- Padding that your class adds is outside the button, so clicking it no longer calls `onClick`.

## Changes from 0.34.0 that its release notes do not spell out

These are not new in this version. Check them if the previous version is 0.33.0 or older, or if the upgrade to 0.34.0 missed them.

- Using a card's menu no longer calls `onCommentClick` of `DsCommentsDrawer`. Code that relied on it, for example to select the comment, must do that in the menu callbacks.
- If your comment data already had `title` or `subtitle` fields, the card now shows them, and the drawer search matches them. `title` is also part of the card's accessible name, so tests that match the full name need the new one. Leave the fields out of `comments` to keep the old look.
- `onClose` of `DsCommentBubble` receives the click event. Wrappers that call the `onClose` they get from `DsCommentBubbleProps` must pass it on:

  ```tsx
  // before
  <DsCommentBubble {...props} onClose={() => props.onClose?.()} />

  // after
  <DsCommentBubble {...props} onClose={(event) => props.onClose?.(event)} />
  ```

## Leftovers

Search for `:disabled`, `:focus-visible`, `[aria-current` and `button[data-` in the styles of comment cards, and for `within(` and `closest('button')` in their tests.
