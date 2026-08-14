# Feature playbook

1. Name the user or caller, the observable behavior, and the done condition.
2. Trace the existing path with one entry point, the authoritative data shape, and the effect boundary.
3. Name the new or changed data shape and choose its organizing structure. Read [Model the Domain](../../principle-model-the-domain/SKILL.md) when state or repeated branching is involved.
4. Write a throughput checkpoint. Split the work into the smallest verifiable units and attach one check to each.
5. If the change crosses a public boundary or admits several module shapes, run [architect](../../architect/SKILL.md) before implementation.
6. Implement one unit at a time. Keep the diff focused and delete replaced paths.
7. Run diagnostics, tests, types, and lint that cover the changed path.
8. Exercise the real feature from the user or caller entry point.
9. Review the final diff for scope, data-shape consistency, comments, and migration completeness.
10. Report behavior, design, proof, and residual risk.
