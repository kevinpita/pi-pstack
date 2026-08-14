---
name: figure-it-out
description: Design a rigorous custom playbook when no bundled pstack playbook fits a large, unusual, or cross-cutting task.
---

# Figure it out

Do not start implementation until the custom playbook has explicit proof and stop conditions.

1. State the terminal predicate, authority boundary, irreversible actions, time or cost limits, and required artifacts.
2. Map the unknowns. Separate facts tools can establish from product choices only the user can make.
3. Identify the authoritative data shapes, external boundaries, shared writers, and repositories or services involved.
4. Build two candidate execution strategies. Compare throughput, risk, observability, rollback, context cost, and reviewability.
5. Choose a strategy and split it into verifiable units. Every unit names inputs, writer, output, proof, failure response, and handoff state.
6. Assign optional delegation lanes. Keep one writer per worktree. Reserve fresh independent contexts for review and verification.
7. Add a decision log and safe pause checkpoint when the task can outlive the session.
8. Add explicit stop conditions for missing authority, destructive action, unclear product intent, invalid evidence, or repeated failed hypotheses.
9. Execute one pilot unit first. Use its result to revise the playbook before scaling.
10. Run the full plan. At completion, recompute the terminal predicate from current state and inspect the real artifact.

Return the playbook before execution when the user asked only for a plan. Otherwise proceed on reversible work after the pilot validates the shape.
