# Codex Adapter Import
#plan

## Current Objective

Make the Neuroplast skills and agent roles available from a fresh Codex checkout through a single project-local setup command. Document how existing Claude Code users can import their setup through Codex.

## Scope and Assumptions

- Ship repository guidance, three Codex-ready skills, and two custom agent definitions through the existing adapter asset tree.
- The installer targets the current checkout and preserves files already present. The bundled planner is planning-only by instruction and inherits the parent Codex session's permissions.
- Document the desktop and CLI import paths for existing Claude installations, including review of imported hooks and permissions.

## Sync Impact Decision

**No migration needed.** Init and sync discover new adapter assets recursively. Existing managed guide updates use the normal baseline-aware refresh. Codex activation is an opt-in project setup step.

## Verification

- Run `npm test` and `node bin/neuroplast.js validate`.
- Verify setup and repeat setup in a fresh initialized repository, including preservation of existing destination files and discovery of the packaged files.
- Verify skill frontmatter and agent TOML against Codex's documented formats.

## Outcome

- Completed the project installer, Codex assets, and Claude import instructions. Verified all 68 tests, the packaged assets, and first and repeat installs in a fresh repository. Both agent definitions parsed as TOML.
- The sandbox blocked startup of the Codex app server. A fresh-session discovery check remains unverified.
- [[project-concept/changelog/2026-11-20.md]]
