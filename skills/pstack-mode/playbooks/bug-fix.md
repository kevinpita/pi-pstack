# Bug fix playbook

1. Reproduce the symptom on the same surface. Capture a failing test, log, trace, screenshot, or exact command. If blocked, state the missing capability and use the closest observable boundary.
2. Build competing causal hypotheses. Eliminate them with runtime or source evidence until one mechanism survives.
3. Write a regression test or a deterministic reproduction before the fix when the path is cheap enough. Use the [tdd](../../tdd/SKILL.md) skill when applicable.
4. Read the [Fix Root Causes](../../principle-fix-root-causes/SKILL.md) leaf. Fix the mechanism at its source. Do not add a guard that hides the symptom.
5. Run the regression proof, relevant static checks, and nearby tests.
6. Re-run the original reproduction on the real surface.
7. Inspect the diff for defensive clutter, unrelated cleanup, and comments that only narrate the code.
8. Report the cause, the fix, both proofs, and any remaining exposure.
