---
name: neuroplast-route-short-prompts
description: Resolve Neuroplast prompts such as go ahead, plan this, and what's next using the repository's canonical interaction routing.
---

# Neuroplast Short-Prompt Routing

Apply `neuroplast-bootstrap` if the startup files are still needed. Resolve the request using `neuroplast/interaction-routing.yaml` in order of explicit file, explicit step, routed phrase, then clarification.

- `go ahead` or `continue` selects `neuroplast/act.md` when a bounded active plan exists. Otherwise ask for clarification.
- `plan this` or `reframe this` selects `neuroplast/conceptualize.md`.
- `what's next?` asks for inspection of the current plan and a summary of the next bounded step.
