---
name: interrogate
description: Run adversarial review from independent lenses, then issue a lead verdict. Use for multi-model review, stress testing, blind spots, or contested changes.
---

# Interrogate

The deliverable is a synthesized review verdict. Do not apply changes unless the user separately requests fixes.

## Steps

1. **Scope.** Identify the base and full diff or artifact. Read load-bearing surrounding code.
2. **Intent.** State one paragraph that defines what the change must accomplish. Ask only when the intent is a genuine product choice that cannot be inferred.
3. **Rubric.** Review correctness, boundary validation, security, concurrency, data shape, failure behavior, compatibility, tests, operability, and reader load. Remove irrelevant lenses.
4. **Independent reviews.** Give every reviewer the same intent, scope, and rubric. Use the configured review model list when the permitted tool supports models. Use fresh read-only contexts. If no delegation tool exists, run distinct sequential review passes and reset the lens between passes.
5. **Disprove.** Verify each claimed problem against code, tests, types, or authoritative documentation. A plausible review comment is not yet a finding.
6. **Synthesize.** Merge duplicates. Note agreement and explicit disagreement. Agreement raises confidence but does not replace the lead check.
7. **Judge.** Categorize every item as Act on, Consider, Noted, or Dismissed. Include file, symbol, impact, evidence, smallest correction, and which reviewers raised it.
8. **Report.** Put blockers first. Include clean areas and verification gaps so silence is not mistaken for coverage.

## Pi execution

If `subagent` is active and permitted, call its `list` action before execution and use one `workflowScript` with `runs.all`. Do not use worktrees for read-only reviewers. If only `workflow` is active, invoking this skill is explicit user opt-in. The parent reads the diff and owns the final verdict.
