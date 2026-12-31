# Brutal skills

The brutal-* family is based on [Brutal review and the new 80/20 rule](https://readyset.io/blog/brutal-review-and-the-new-80-20-rule).

Each workflow runs step by step in the current session. Planning and execution
use a repo-local `BRUTAL.md` to resolve one code host and one work store.
Built-in support covers GitHub plus local files, Linear, Gitlear, and Jira;
complete custom adapters can be described in the file. See
[`brutal-shared/BRUTAL.example.md`](brutal-shared/BRUTAL.example.md).
Version-1 backend files and unambiguous prose remain supported.

## Planning

- [brutal-plan](brutal-plan/SKILL.md) takes requirements through specification,
  ticket design, approval, and work-store publication.
- [brutal-grill](brutal-grill/SKILL.md) resolves related repository-grounded
  decisions in concise question rounds.
- [brutal-spec](brutal-spec/SKILL.md) writes and reviews a decision-complete
  specification.
- [brutal-tickets](brutal-tickets/SKILL.md) turns the approved specification
  into the fewest cohesive implementation tasks.
- [brutal-wayfinder](brutal-wayfinder/SKILL.md) records and resolves investigations
  when research, prototypes, or access are needed before implementation can be
  specified.

Approve the specification and then the complete ticket graph before publication.
Adapters stage or prepare complete tasks before making them available for
implementation. Investigation artifacts remain separate from implementation tasks.

## Execution

[brutal-execute](brutal-execute/SKILL.md) completes one exact task or works through
a plan in dependency order. Each task goes through implementation, verification,
one pull request, and review/fix passes before the next task starts.

Independent tasks target the root branch. A task with one unmerged, materially
clean prerequisite can target that prerequisite's branch. A task with multiple
prerequisites waits for their merges. Blocked tasks are reported while other
ready work continues.

Tasks remain `in_progress` through implementation and fixes, move to
`in_review` after a fresh materially clean review, and become `done` after
their pull requests merge. Merging remains a separate authorized action.

## Reviews

- [brutal-review](brutal-review/SKILL.md) reviews Git `HEAD` or jj `@-`.
- [brutal-project-review](brutal-project-review/SKILL.md) reviews subsystems in
  order and creates tasks for validated CRITICAL and MAJOR findings.
- [brutal-pr-review](brutal-pr-review/SKILL.md) validates and posts individual
  findings on the current open pull request.
- [brutal-pr-finding-fixer](brutal-pr-finding-fixer/SKILL.md) fixes generated
  findings one at a time.
- [brutal-pr-fix-loop](brutal-pr-fix-loop/SKILL.md) runs up to three review/fix
  passes.
- [brutal-inf-fix-loop](brutal-inf-fix-loop/SKILL.md) repeats until a fresh review
  has no CRITICAL or MAJOR findings. A MINOR/NIT-only pass is materially clean.

Reviews apply correctness, reliability, maintainability, performance/security,
and simplification perspectives in turn, then validate and combine findings.

## Research And Ideas

- [brutal-deepresearch](brutal-deepresearch/SKILL.md) confirms an outline,
  researches items in order, saves validated JSON, and generates a report.
- [brutal-reality](brutal-reality/SKILL.md) evaluates an idea's defensibility.
- [brutal-idea-eval](brutal-idea-eval/SKILL.md) combines defensibility, revenue,
  and VC analysis with structured research and a final verdict.

Research saves progress after each item and resumes from validated results.

## Credits And License

Planning incorporates ideas from [Matt Pocock's engineering skills](https://github.com/mattpocock/skills).
Deep research is based on [Deep-Research-skills](https://github.com/Weizhena/Deep-Research-skills).
Reality analysis is based on [Reality's Moat](https://davidbeyer.xyz/writing/realitys-moat).

See [LICENSE](../../LICENSE).
