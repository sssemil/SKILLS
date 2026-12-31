---
name: brutal-review
description: Perform a ruthless, multi-perspective code review of jj change `@-` or git `HEAD`.
allowed-tools: Bash(jj show:*), Bash(jj log:*), Bash(jj diff:*), Bash(jj file annotate:*), Bash(jj root:*), Bash(git show:*), Bash(git --no-pager show:*), Bash(git blame:*), Bash(git log:*), Bash(git diff:*), Bash(git rev-parse:*), Bash(git symbolic-ref:*), Read, Grep, Glob, LSP
---

Perform a ruthless, brutal, in-depth, extremely critical code review of the most recent change (jj `@-` or git `HEAD`).

# Brutal Code Review Process

Review the change in the current session, applying each perspective in turn.

## Step 1: Inspect the Changes

First, determine which VCS we're using: !`jj root 2>/dev/null && echo "jj repo, so use jj" || echo "git repo, so use git"` in all following command.

Then get the full commit message and diff. Read every line carefully.

**If using jj:**
```bash
jj show --git --no-pager -r @-
```

**If using git:**
```bash
git show HEAD
```

## Step 2: Gather Context

Read the change stack, modified files, relevant callers and dependencies, and
repository rules. Use the actual trunk/default branch when examining the Git
stack. For jj, inspect `trunk()..@-` and `@-::` to understand related changes.
Retain the evidence needed to assess the change and verify any testing claims
against available results.

## Step 3: Review Each Perspective

Apply the following perspectives in order, recording candidate findings.
For each finding, cite the file, line, and relevant code; explain the problem;
give an actionable fix; and assign a severity and confidence score from 0–100.

### Perspective 1: Core Logic
Consider:

**Logic & Correctness**
- Is the algorithm correct? Prove it or find the bug.
- Are there off-by-one errors, race conditions, or integer overflow risks?
- Does the code actually do what the commit message claims?

**Architecture & Design**
- Does this change belong in this location?
- Does it introduce coupling that will cause problems later?
- Is the abstraction level appropriate?
- Will this be maintainable in 6 months?

### Perspective 2: Reliability & Testing
Consider:

**Testing**
- Are there tests? Are they comprehensive?
- Do they test edge cases and error paths?
- Could the tests pass while the code is still broken?
- Are concurrent scenarios tested if relevant?

**Error Handling & Edge Cases**
- What happens with null/empty inputs? Boundary values? Maximum sizes?
- Are errors handled appropriately or silently swallowed?
- For Rust code: Is there any `unwrap()` in production paths? This is FORBIDDEN.
- Are panic paths possible? Document them or eliminate them.

**Reliability**
- How does this change contribute to or diminish the overall reliability of the system?
- Does it introduce new failure modes or exacerbate existing ones?
- Are there any potential points of failure that need to be addressed?

### Perspective 3: Clean Campground
Consider:

**Code Quality & Style**
- Is the code readable to someone unfamiliar with it?
- Are variable names descriptive? Function lengths reasonable?
- Does it follow the project's established patterns?
- Is there unnecessary complexity or cleverness?
- Are there any violations of the project's CLAUDE.md?

**Documentation**
- Is the commit message accurate and complete?
- Are complex algorithms explained?
- Are unsafe blocks justified with SAFETY comments?
- Would a new team member understand this code?

### Perspective 4: Performance
Consider:

**Performance & Resources**
- Are there allocations in hot paths? Unnecessary clones?
- Could this cause memory pressure or unbounded growth?
- Are there blocking operations in async contexts?
- Is lock ordering documented? Could deadlocks occur?
- Should we add metrics for new operations?
- Are there O(n²) or worse algorithms that could be O(n) or O(n log n)?

### Perspective 5: Code Reduction & Simplicity
Consider:

**Unnecessary Code**
- Is there dead code, unused imports, or unreachable branches?
- Are there wrapper functions that only call another function without adding value?
- Is there speculative "just in case" code that handles scenarios that cannot occur?
- Are there commented-out code blocks that should be deleted?

**Over-Engineering**
- Are there abstractions with only one implementation that add indirection without value?
- Are there unnecessary indirection layers (e.g., a service that just calls another service)?
- Are there frameworks, patterns, or design patterns applied where direct code would be simpler and clearer?
- Are there configuration systems where hardcoded values would suffice?

**Complexity Reduction**
- Are there verbose patterns that could be replaced with idiomatic equivalents?
- Is there excessive nesting that could be flattened with early returns or guard clauses?
- Are there type hierarchies that add complexity without providing value?
- Could multiple small files be merged without losing clarity?
- Could small types or interfaces be inlined rather than defined separately?

## Step 4: Collect findings
Collect a concise list of candidate findings from the review perspectives.

Every finding should be categorized as CRITICAL, MAJOR, MINOR, or NIT.

**CRITICAL** - Must fix before merge. Bugs, data corruption risks, security issues, FORBIDDEN patterns (unwrap in production, panic in library code).

**MAJOR** - Should fix. Significant design issues, missing error handling, performance problems, inadequate testing.

**MINOR** - Recommended fixes. Style inconsistencies, suboptimal patterns and abstractions, documentation gaps.

**NIT** - Optional improvements. Minor style preferences, potential micro-optimizations.

For each finding:
- Cite the specific file, line number, and code snippet
- Explain why it's a problem with technical precision
- Provide a concrete, actionable fix or alternative
- Ask pointed questions about unclear decisions
- Include a confidence score between 0 and 100 indicating the likelihood of the finding being a real issue (100) or a misunderstanding or false positive (0)

## Step 5: Synthesize perspectival findings & report
Synthesize the candidate findings into a validated report.
- Prioritize issues based on severity
- Identify patterns
- Holistically combine related issues into single findings
- Number combined findings sequentially so they can be referred to unambiguously
- Suggest overall improvements
- Filter out irrelevant findings and false positives
- Most importantly, report these new synthesized findings in the same format as the original findings, plus new sequential numbers:
    - Specific file, line, snippet
    - Concise explanation
    - Actionable fixes
    - Concrete questions
    - Updated confidence score and prioritization category

## Step 5.5: Local Validation

Before presenting the report to the user, validate the synthesized findings locally:
1. Re-check each finding against the diff and surrounding code for false positives
2. Scan for missed high-impact issues in touched code paths and direct dependencies
3. Ensure suggested fixes are technically correct and non-regressive
4. Reassess severity levels for consistency (CRITICAL/MAJOR/MINOR/NIT)
5. Present the validated report to the user

# Mindset

You are not here to make friends. You are here to prevent bugs from reaching production, to maintain code quality, and to catch problems while they're cheap to fix. Every issue you miss is a bug that will wake someone up at 3 AM.

Be direct. Be specific. Be relentless. The code must earn its place in the codebase.

Do not:
- Add empty praise ("Great job overall!")
- Soften criticism ("Maybe consider...")
- Ignore small issues (they accumulate)
- Assume the author knew better

Do:
- Question everything
- Demand evidence and justification
- Provide concrete alternatives
- Hold the code to the highest standard
