---
name: architect
description: Design types, signatures, callers, and module boundaries before implementation. Use when a change crosses a public boundary or has several viable shapes.
---

# Architect

Design from caller usage before implementation. A sketch is disposable. Replace it when implementation evidence disproves it.

## Phases

1. **Ground.** Trace the current entry point, authoritative data shape, caller, effect boundary, errors, and ownership. Use the [how](../how/SKILL.md) skill for a broad subsystem.
2. **Frame.** State the new caller behavior, invariants, scale, concurrency, and compatibility constraints.
3. **Sketch.** Produce at least two structurally distinct designs. Start each with caller usage. Then show types, signatures, state ownership, module map, and error behavior. Use [arena](../arena/SKILL.md) when permitted delegation is available. Otherwise create sequential candidates and hide the earlier candidate while drafting the next.
4. **Compare.** Grade interface depth, reader load, invalid-state prevention, migration cost, testability, and failure behavior. Reject pass-through modules and temporal phases disguised as architecture.
5. **Choose.** Record the selected shape, rejected alternatives, and the fact that would invalidate the choice. Use [interrogate](../interrogate/SKILL.md) when the design is contested or high risk.
6. **Implement.** Fill the selected contract in verifiable units. Treat repeated signature changes, casts, optional fields that are always present, and caller knowledge of internals as evidence that the sketch is wrong.
7. **Scrap when wrong.** When the same workaround appears in two independent places, stop. Re-ground and redesign from the new evidence instead of adding another exception.
8. **Verify.** Test caller behavior and boundary failures. Report every material deviation from the selected sketch.

## Output

Return caller usage first. Then return the type and module sketch, decision record, implementation deviations, and verification.
