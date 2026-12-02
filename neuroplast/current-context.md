# Current Context

This file is an optional compact briefing capsule for the repository's current state.

It is auto-refreshed by `neuroplast sync` when it still matches the managed baseline. Local edits are preserved.

## Boundary
- This file is advisory, not canonical.
- The Neuroplast plans, project concept, changelog, LCP learning artifact, and `ARCHITECTURE.md` hold the durable project context.
- If you want to keep custom notes here, edit the file directly; future sync runs will preserve your version instead of overwriting it.

## Advisory Bootstrap Modes
- **lean** — load the mandatory startup contract, then `current-context.md`, the active plan, and the current step file.
- **standard** — use `lean`, then add `ARCHITECTURE.md` plus the most relevant concept note or recent changelog entry.
- **deep** — use `standard`, then add broader concept, learning, and adjacent plan context for reframing or higher-risk work.

## Current Snapshot
- **Active plan:** `neuroplast/plans/claude-code-plugin.md`
- **Active plan source:** pointer
- **Objective:** Package the Neuroplast Claude Code skills and agents in an installable plugin.
- **Next bounded step:** Confirm the Claude Code plugin's agents and skills load in a fresh session.
- **Blockers:** None recorded.
- **Verification:** The active plan records a successful Claude Code plugin install and a pending fresh-session check.
- **Most recent completed cycle (2026-11-20):** Added the project-local Codex installer and documented Claude Code import. Fresh and repeat installs passed. See `neuroplast/plans/codex-adapter-import.md`.

## Route-Aware Reading Hints
- **act** -> use `lean` context depth and emphasize objective, next bounded step, blockers, verification.
- **inspect-current-plan** -> use `standard` context depth and emphasize objective, next bounded step, blockers, related files.
- **conceptualize** -> use `deep` context depth and emphasize objective, scope assumptions, related files, recent context.

## Relevant Files
- `neuroplast/plans/claude-code-plugin.md`
- `neuroplast/adapters/codex.md`
- `neuroplast/project-concept/changelog/2026-11-20.md`
- `ARCHITECTURE.md`

## Refresh Sources
- The active plan pointer in `neuroplast/plans/.active-plan` is used when present; otherwise the newest plan in `neuroplast/plans/` is used.
- Related concept context is taken from the active plan when it links to a `project-concept/` note.
- The newest changelog entry under `neuroplast/project-concept/changelog/` provides recent completed-context continuity.
- `ARCHITECTURE.md` remains the canonical architecture anchor for any deeper context load.
