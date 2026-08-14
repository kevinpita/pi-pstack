---
name: arena
description: Create several independent candidates for the same artifact, select a base with a rubric, graft the strongest parts, and verify the result.
---

# Arena

Use this skill when one attempt can lock in the wrong design. The output is one synthesized artifact, not a folder of unjudged alternatives.

## Phases

1. **Frame.** State the artifact, fixed inputs, and three to six concrete criteria. Choose the candidate count. Two is the minimum for a real comparison.
2. **Isolate.** Give every candidate a separate file, directory, worktree, or branch. Never allow candidates to write the same path.
3. **Generate.** Give each candidate the same task contract and evidence. Require an artifact plus a rationale that names rejected alternatives.
4. **Judge independently.** Read every artifact in full. Score each criterion. When a permitted delegation tool is active, use a fresh read-only judge in parallel with the parent review.
5. **Pick a base.** Prefer the design that a maintainer can extend without learning hidden rules. Use the smaller public surface when scores tie.
6. **Graft.** Port only the strongest parts of losing candidates. Integrate them into one mental model. Do not paste incompatible patterns together.
7. **Verify.** Run the same proof against the synthesized artifact. Reframe the arena when candidates diverge because the contract was ambiguous.
8. **Record.** Name the base, scores, grafts, rejections, dropouts, and proof.

## Pi execution

If `subagent` is active and current instructions permit it, call `subagent` with `action: "list"` first. Use one `workflowScript` with `runs.all` and managed worktrees for mutation candidates. Use stable candidate keys. If only `workflow` is active, invoking this skill is explicit user opt-in to the fan-out. If neither tool is active, run independent candidates sequentially.

Use configured implementation models for code artifacts and analysis models for design artifacts. `inherit-parent` means no model override.
