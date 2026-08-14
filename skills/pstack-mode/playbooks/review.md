# Review playbook

1. State the intended behavior of the change and identify the base revision.
2. Read the full diff and the load-bearing surrounding code. Do not review only filenames or summaries.
3. Verify high-risk claims with tests, types, runtime probes, or authoritative documentation.
4. Review in separate lenses. Use correctness and edge cases, security and boundaries, architecture and reader load, tests and operability.
5. Deduplicate findings and try to disprove each one against the code.
6. Classify each finding as Act on, Consider, Noted, or Dismissed. State file, symbol, impact, evidence, and smallest correction.
7. Do not edit code unless the user asked for fixes. A review is a judgment artifact.
8. Report blockers first. State verification gaps and clean areas so silence is not mistaken for coverage.

Use [interrogate](../../interrogate/SKILL.md) for independent adversarial reviewers when delegation is permitted.
