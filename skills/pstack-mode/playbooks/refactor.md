# Refactor playbook

1. State the behavior that must not change and pin it with existing tests or a new characterization test.
2. Map the authoritative data shape, public boundary, and every caller affected by the structural move.
3. Remove dead or redundant paths first. Read [Subtract Before You Add](../../principle-subtract-before-you-add/SKILL.md).
4. Define the target shape. Do not maintain old and new internal APIs in parallel.
5. Move in small units. Run the behavior pin after each unit.
6. Migrate all callers, then delete the old API in the same wave. Search identifiers, strings, docs, and configuration for missed references.
7. Run the full relevant gate and inspect the diff for accidental behavior changes.
8. Report the invariant, the structural gain, the migration proof, and any unverified integration.
