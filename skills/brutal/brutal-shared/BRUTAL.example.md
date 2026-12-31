---
version: 2
integrations:
  code_host: github
  work_store: local

providers:
  local:
    root: workspace

labels:
  plan: type:plan
  task: type:task
  review_finding: type:review-finding
  investigation: type:investigation
---

# Brutal Workflow

Add project-specific workflow notes, verification commands, and links here.

Loose prose is accepted when it identifies one provider per required role. A
custom provider must name its role and document the complete contract from
`brutal-shared/support/contracts.md`.

Resolve a relative `providers.local.root` against the repository's primary
worktree and retain that absolute path throughout execution.
