---
name: brutal-execute
description: Complete one exact task or work through a BRUTAL.md plan in dependency order, with implementation, verification, one pull request per task, and review/fix passes in the current session.
---

# Brutal Execute

Complete tasks one at a time in the current session. Finish a task's
implementation and review/fix loop before selecting the next task.

## Resolve The Work

1. Read `../brutal-shared/integration-resolver.md`,
   `../brutal-shared/support/contracts.md`, the selected provider modules,
   and applicable repository rules.
2. Read `../brutal-inf-fix-loop/SKILL.md` and its source skills before reviewing
   or fixing the task PR.
3. Resolve the supplied exact task or plan reference. If absent, inspect the
   current task/PR links and queue; ask only when the intended scope is ambiguous.
   Select only `task` or `review_finding` artifacts for implementation.
4. Retain the repository, work-store identity, canonical local root, active user,
   and explicit or default root branch. Verify required claim, push, PR, and
   task-update operations before changing workflow state.

An invocation authorizes implementing the selected scope and publishing one
ready PR per task. Preserve the calling skills' authorization and provider
guards. Merge remains a separate action.

## Choose The Next Task

For an exact task, stay with that task and report unmet prerequisites.
For a plan, read its full task graph and current task/PR state. Resume owned
`in_progress` work and reconcile `in_review` work first, then choose ready
`todo` tasks in dependency order. Use the plan's stated order, then stable task
reference, to break ties. Leave staged tasks outside intake.

Re-read the graph after each task. A current materially clean PR already in
review needs no further work until its base, head, checks, or review queue changes.
Do not repeatedly select it. Continue until no ready implementation or
reconciliation remains; report unfinished tasks and their exact blockers.
Defer tasks already blocked in this run and their descendants until the blocking
condition changes.

Determine the base from verified prerequisite PRs:

- With all prerequisites merged into the root, use the root branch.
- With one direct prerequisite and its open PR materially clean on the current
  base/head snapshot with required checks passing, use its head as the starting
  commit and target its branch.
- With multiple direct prerequisites, wait until all are merged into the root.
- Hold cycles and descendants of blocked, canceled, closed-unmerged, stale,
  unverified, or ambiguously owned prerequisites.

Keep logical blocker relations intact while implementing a stacked task.
An item marked done without evidence that its prerequisite change is integrated
is not sufficient proof of readiness.

## Complete The Task

1. Read the full item, history, parent, blockers, ownership, and existing PR link.
   Find an existing PR by task reference and head branch before creating one.
   Verify repository and task identity. Resume a matching open PR; reconcile a
   matching merged PR; stop the task on a closed-unmerged PR or identity mismatch.
2. Claim the exact item from its expected state, or verify the existing claim.
   Re-read ownership before code and provider writes. Stop that task on claim loss.
3. Use the matching task branch in the current checkout when safe. For a new
   task, create a named branch from the verified base. If unrelated changes
   prevent safe use, create a separate checkout with ordinary Git commands.
   Retain the same canonical work-store path. Preserve unrelated work and verify
   branch identity and base before editing.
4. Implement the smallest complete change and run focused verification plus
   repository-required checks. Inspect the diff, commit, and push normally.
   Re-read the remote head after pushing.
5. Create or update the single matching PR with explicit base/head branches and
   the task's implementation and verification details:

       <!-- brutal-execute:v1:<stable-task-ref> -->
       Source: brutal-execute
       Work item: <stable ref or URL>
       Parent: <stable ref or none>
       Blocked by: <stable refs or none>
       Stack base: <branch and prerequisite ref or root>
       Verification: <commands and results>

   On resume, also inspect the task's existing PR link and stable work-item
   reference in PR bodies. Verify the unique repository/task/head match before
   updating it. Stop on ambiguity.
6. Apply `brutal-inf-fix-loop` directly until a fresh review has zero CRITICAL
   and zero MAJOR findings. Keep the task `in_progress` through fixes.
7. Revalidate ownership, PR identity, base/head, the review queue, and required
   checks. Reuse verification only for the same complete snapshot with passing
   checks. If the snapshot changed, refresh verification and review before
   proceeding.
8. Record acceptance evidence, commands/results, commits, PR/base/head,
   final review id, completion kind, and residual MINOR/NIT findings on the task.
   Move it to `in_review` and continue the plan if requested.

## Reconcile And Resume

After a matching PR is verified merged, record acceptance and move its task to
`done`. Resume from live task, PR, branch, and check state.

When a prerequisite branch advances, merge its current head into the affected
task branch normally, resolve conflicts within the task's scope, verify, push,
and repeat the review/fix loop. When its PR merges, reconcile the task branch
with the root and retarget its PR to the root. Re-read base/head before and after
these writes. Preserve logical blockers until their recorded work is complete.

On verification failure, push rejection, lost ownership, or an unresolved
conflict, preserve the branch, checkout, and recovery details. Continue other
independent ready tasks in a plan. Stop the run when shared integration access
or repository identity can no longer be verified. Retain task branches and
checkouts for later inspection.

## Final Response

Report completed and in-review tasks with PR links, verification and review
results, residual MINOR/NIT findings, and blocked tasks with recovery details.
Include relevant branch/checkout paths. Keep verbose command output in temporary
logs; on failure report status and a focused excerpt.
