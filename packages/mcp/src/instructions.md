## Documentation Workflow

1. Call **docs-list** once at the start of the task to discover available component and docs IDs.
2. Call **docs-show** with an `id` from that list to retrieve full component docs, props, usage examples, and stories.
3. Call **docs-show-story** when you need additional docs from a specific story variant that was not included in the initial component documentation.

Use `withStoryIds: true` on **docs-list** when you also need story IDs for inputs to other tools.

## Guidelines Are the Source of Truth

Before writing components, CSS, inline styles or token references, call **docs-show** for each `Guidelines/*` doc in the **docs-list** output that touches the task; when unsure whether one applies, read it. The guidelines override Figma: Figma's raw output uses literal values that don't map to design-system tokens, so take CSS values, tokens, spacing, colors, typography and layout from the guidelines, not from Figma or memory.

## Verification Rules

- Never assume component props, variants, or API shape. Retrieve documentation before using a component.
- If a component, prop, or token is not documented, do not invent it. Report that it was not found.
- Only reference IDs returned by **docs-list**. Do not guess IDs.
