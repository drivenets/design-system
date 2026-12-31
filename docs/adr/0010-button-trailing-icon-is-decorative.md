# The button's trailing icon is decorative

`DsButtonV3` stays the one button and follows the Figma `DsButtonV4` set. Figma's `dropdown` chevron and `iconAfter` slot both map to one prop, `trailingIcon`, which only draws an icon. A button is an action; opening something belongs to the trigger around it (`DsDropdownMenu.Trigger` with `asChild`, `DsPopover.Trigger`), which already adds the click, the keyboard support, `aria-haspopup` and `aria-expanded`. The whole button is the target, so the icon has no handler of its own.

## Considered options

- **A boolean `dropdown` prop:** it reads as if the button opens a menu by itself, and `iconAfter` would still need a second prop.
- **Menu and popover triggers that render the button and the chevron:** new API on two components for the same result, and `iconAfter` stays unsolved.
- **A composed `DsMenuButton`:** the largest public surface, and it does not cover popovers.

## Consequences

- When a Figma instance shows both `iconAfter` and `dropdown`, Code Connect emits the chevron.
- The chevron does not turn, and the button has no open look: Figma has no open state.
- The trailing icon has the size of the leading one, so a `large` button's chevron is 20px, where Figma draws `dropdown` at 16px and `iconAfter` at 20px.
- `selected` is not in the Figma set; it uses the active look.
- Hover uses the new `--background-tertiary-hover` token. Figma's `background-secondary-hover` has the same value, but in code that token is light blue and other components use it.
- A label and a chevron that do different things need two buttons, because a button cannot contain another one.
