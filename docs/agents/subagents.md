# Subagents (design-system)

One project subagent lives in **`.cursor/agents/`**: `ds-review`. It runs [`code-review`](../../.agents/skills/code-review/SKILL.md), plus the skills for each changed file type, on the branch diff in a fresh context, so the review doesn't share the author's assumptions. [`pr-prep`](../../.agents/skills/pr-prep/SKILL.md) runs it once per PR; `ticket-to-pr`, `implement` and `fix` all reach it there.

## Invoke

- **Explicit:** `/ds-review`
- **Natural:** “Use the ds-review subagent on this diff”

## Why only one

Building, testing and checking run in the main session with the skills: the agent that wrote the code already has the context, and a specialist subagent would re-read it. Delegate a piece only when it would fill the main context (a large Figma read, a wide search), and split by the context each piece needs, not by role. Built-in subagents (`explore`, `bash`, `browser` in Cursor; `Explore` in Claude Code) cover that.

## Claude Code

`.claude/agents` is a symlink to `.cursor/agents`, so Claude Code uses the same file. Claude Code ignores `readonly`; `ds-review` also sets `disallowedTools: Write, Edit`.
