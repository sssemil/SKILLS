---
name: engineering-ownership
description: Own an engineering problem end to end, from problem definition through implementation, production validation, communication, and follow-up. Use when asked to own, take care of, or be responsible for an engineering problem and its outcome.
---

# Engineering Ownership

Ownership means moving the work from **“we have a problem”** to **“the problem is solved, shipped, verified, communicated, and no longer needs active attention.”**

## Core rule

Do not stop at implementation. Own the outcome.

## Workflow

### 1. Define the real problem

Before proposing a solution, state:

- What is failing, missing, slow, risky, or confusing?
- Who is affected?
- What evidence confirms the problem?
- What would “solved” look like?
- Is the proposed change a solution disguised as a problem statement?

Prefer:

> “API latency exceeds 500 ms at peak load.”

Over:

> “We need to migrate from X to Y.”

### 2. Map the system and constraints

Identify:

- Relevant code paths, services, data stores, APIs, queues, flags, and dependencies
- Edge cases and invariants
- Existing conventions and similar implementations
- Constraints involving compatibility, security, privacy, cost, performance, deadlines, and rollout risk
- Unknowns that require validation

Do not assume the existing design is correct merely because it already exists.

### 3. Compare solution options

For each credible option, evaluate:

- Correctness
- Complexity
- Operational risk
- Migration cost
- Reversibility
- Performance
- Maintainability
- Time to ship

Choose the simplest option that fully solves the actual problem.

Record important tradeoffs explicitly.

### 4. Plan for failure

Assume dependencies fail.

Consider:

- Timeouts
- Retries and retry limits
- Idempotency
- Partial success
- Duplicate events
- Stale or missing data
- Rollback behavior
- Feature-flag failure modes
- Monitoring and alerting

A failure strategy must define what happens, how often, for how long, and who can detect it.

### 5. Understand the data

Determine:

- Data volume and shape
- Ownership and source of truth
- Whether migration, cleanup, backfill, or reindexing is required
- How production-like test data will be obtained safely
- Data invariants before and after the change
- How to verify that no records were lost, duplicated, or corrupted

Inspect representative data rather than relying only on schemas.

### 6. Implement with care

While building:

- Follow established conventions unless changing them deliberately
- Keep the change understandable and reviewable
- Avoid unrelated refactors
- Preserve backward compatibility where required
- Add observability at the point of failure
- Document non-obvious decisions

Before review, ask:

> Am I proud to defend this implementation, its constraints, and its tradeoffs?

### 7. Prove it works

Testing is evidence, not ceremony.

Use the smallest complete combination of:

- Automated unit tests
- Integration tests
- End-to-end tests
- Manual verification
- Before/after data inspection
- Screenshots or recordings
- Reproduction steps
- A working demo

Verify the original problem is solved—not merely that the code runs.

### 8. Ship and verify production

After merge:

- Confirm deployment completed
- Confirm required migrations ran
- Confirm feature flags and configuration are correct
- Exercise the production path
- Check logs, metrics, traces, queues, and data
- Verify rollback is available
- Confirm the reporter or affected user is unblocked

“Deployed” is not the same as “working in production.”

### 9. Communicate the change

Tell the people who need to know:

- What changed
- Why it changed
- Who is affected
- How to use or test it
- Known limitations
- Rollout or migration status
- What action, if any, is required

Notify:

- The person who reported the problem
- Blocked users or customers
- Engineers affected by a new convention or behavior
- Support, operations, or product stakeholders when relevant

Share context early when another person’s awareness could prevent duplicate work or long debugging sessions.

### 10. Close the loop

Before marking the work complete, confirm:

- The original problem is resolved
- Production behavior is verified
- Monitoring is sufficient
- Stakeholders were notified
- Documentation is current
- Follow-up work has an owner and due date
- A later check is scheduled when delayed effects are possible

## Definition of done

Work is done only when all applicable statements are true:

- The real problem is clearly defined
- Important edge cases and failure modes are handled
- Relevant data has been inspected and validated
- Tests provide credible evidence
- The change works in production
- Affected people know what changed
- No critical task is being silently left for someone else

## Anti-patterns

Do not:

- Implement the requested mechanism without validating the underlying problem
- Treat a passing test suite as complete proof
- Assume deployment succeeded without checking
- Leave rollout, migration, flags, or communication to an unnamed person
- Ignore edge cases because they are unlikely
- Hide uncertainty instead of asking for help
- Mark work complete while the reporter remains blocked

## Status update format

Use this structure for progress updates:

```text
Problem:
<What is actually wrong and who is affected>

Current state:
<What has been confirmed>

Decision:
<Chosen approach and key tradeoffs>

Risks:
<Failure modes, migration concerns, or unknowns>

Evidence:
<Tests, data checks, screenshots, demo, logs, or metrics>

Production status:
<Not shipped / deploying / deployed and verified>

Communication:
<Who has been informed and who still needs an update>

Next action:
<One concrete action with an owner>
```

## Escalation rule

Ask for help when blocked, uncertain, or outside your expertise—but retain ownership of getting the answer and moving the work forward.

Ownership does not mean doing everything alone. It means ensuring nothing important is implicitly left undone.
