# Codex Guide

## Purpose
Use Neuroplast in Codex desktop or CLI with the same workflow files and routing used in Claude Code.

## Set up Neuroplast in this project

After `neuroplast init` or `neuroplast sync` from a package version that includes the Codex adapter, run this from the repository root:

```sh
node neuroplast/adapter-assets/codex/install.cjs
```

The installer adds `AGENTS.md` at the repository root, three skills under `.agents/skills/`, and two custom agents under `.codex/agents/`. It keeps existing files. If you already maintain an `AGENTS.md`, merge the bootstrap instructions from `neuroplast/adapter-assets/codex/AGENTS.md` into it. To refresh an existing skill or agent, compare it with the bundled copy and merge the changes you want.

Open a new Codex session in the project. Codex loads project-scoped `.codex/` configuration for trusted projects. Mention `$neuroplast-bootstrap` to load the workflow context, or ask Codex to use `neuroplast-planner` for a bounded plan and `neuroplast-orchestrator` for execution. [Project trust](https://learn.chatgpt.com/docs/config-file/config-basic) · [Codex skills](https://learn.chatgpt.com/docs/build-skills)

The planner is instructed to stay read-only. Codex subagents inherit the parent session's permissions. Use a read-only parent session when you need that restriction enforced. [Codex custom agents](https://learn.chatgpt.com/docs/agent-configuration/subagents#custom-agents)

## Import an existing Claude Code setup

In ChatGPT desktop, open **Settings → Import** and select **Claude Code**. If the Import section is absent, look under **General → Import other agent setup**. In an idle Codex CLI session, run `/import` and choose **Claude Code**. Select the setup and projects you want to bring over. [OpenAI import guide](https://learn.chatgpt.com/docs/import)

Review any existing Neuroplast skills and agents before running the project installer. Codex can list both a user-level skill and a project-level skill with the same name. The project installer handles repository instructions, skills, and agents. To carry over Claude hook behavior, review the hooks in the built-in import and test them in Codex before relying on them. [Codex skill discovery](https://learn.chatgpt.com/docs/build-skills#where-codex-loads-local-skills) and [post-import review](https://learn.chatgpt.com/docs/import#what-to-review-after-importing)

## Canonical References
- `neuroplast/WORKFLOW_CONTRACT.md`
- `neuroplast/manifest.yaml`
- `neuroplast/capabilities.yaml`
- `neuroplast/interaction-routing.yaml`

## Mandatory Start
Before executing any Neuroplast workflow step in Codex-style CLI workflows:
1. Read `neuroplast/WORKFLOW_CONTRACT.md`
2. Read `neuroplast/manifest.yaml`
3. Read `neuroplast/capabilities.yaml`
4. Read `neuroplast/interaction-routing.yaml`
5. If `neuroplast/manifest.yaml` declares active workflow extensions, read the matching files under `neuroplast/extensions/` and `neuroplast/local-extensions/`
6. Then read and execute the relevant instruction file such as `neuroplast/conceptualize.md` or `neuroplast/act.md`

Prefer `neuroplast/act.md` for normal bounded work once enough project context exists. Use `neuroplast/conceptualize.md` when the project is new, ambiguous, or needs reframing.

## Workflow Entrypoint
Start from the workflow contract, then any manifest-declared active workflow extensions, then the current instruction file. Treat the filesystem as the active project mind and use `neuroplast route` when deterministic short-prompt inspection is useful.

## Interaction Routing
- Prefer explicit instruction-file requests or explicit step names when possible.
- If the repository defines shared interaction-routing rules, use them before interpreting short prompts.
- Shared examples:
  - `go ahead` / `continue` -> continue with `neuroplast/act.md` only when a bounded active objective already exists; otherwise ask for clarification.
  - `plan this` / `reframe this` -> use `neuroplast/conceptualize.md` when the work is new, ambiguous, or materially reframed.
  - `what's next?` -> inspect the current plan and summarize the next bounded step instead of executing automatically.
- When short-prompt meaning is still unclear after checking repository context, clarify instead of guessing.

## Recommended Prompt
`Operate inside the Neuroplast project mind from files. Read neuroplast/WORKFLOW_CONTRACT.md, neuroplast/manifest.yaml, neuroplast/capabilities.yaml, any active workflow extensions declared in the manifest, and the current instruction file. If the repository defines shared interaction-routing rules, use them before interpreting short prompts. Load current project state from files, keep changes non-destructive, and record plan, changelog, and learning updates in the required locations.`

## Usage Notes
- Treat CLI-native convenience as secondary to the file contract.
- Use `npx neuroplast route "<phrase>" --json` when wrapper tooling needs deterministic phrase inspection.
- Keep plans and changelog entries current so CLI sessions remain resumable.

## Boundary Reminder
This guide is optional documentation and must not override the Neuroplast workflow contract.
