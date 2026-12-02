---
name: neuroplast-bootstrap
description: Load the Neuroplast startup files and active workflow extensions before interpreting a request in a Neuroplast repository.
---

# Neuroplast Bootstrap

Read these files in order from the repository root:

1. `neuroplast/WORKFLOW_CONTRACT.md`
2. `neuroplast/manifest.yaml`
3. `neuroplast/capabilities.yaml`
4. `neuroplast/interaction-routing.yaml`
5. Any active workflow extensions declared in `neuroplast/manifest.yaml`.

Use the canonical interaction-routing rules to resolve the current request.
