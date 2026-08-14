---
name: pstack-mode
description: Rigorous engineering mode for Pi. Use for non-trivial implementation, debugging, refactoring, architecture, review, performance work, or when the user asks for pstack.
---

# pstack mode

Use this skill as the router for rigorous engineering work. The Pi extension makes it sticky after `/pstack` or `/pstack-mode`. A direct `/skill:pstack-mode` invocation applies it to one request.

## Start

1. Read this file before you plan or change files.
2. Define one observable done condition.
3. Match exactly one primary playbook below and read it in full.
4. If a todo tool is active, create the playbook steps before work. Keep exactly one step in progress.
5. Read each leaf principle that changes a decision. Do not cite a principle that did not change a choice.

For a trivial question or a small mechanical edit, use the General playbook. Do not add process that costs more than the work.

## Non-negotiable rules

- Reproduce a defect before you fix it, unless reproduction is impossible. State the evidence gap when it is impossible.
- Name the data shape and its organizing structure before stateful logic.
- Trace a changed public function from at least one caller to its effects before you change its boundary.
- Prefer deletion and a flat design over a new wrapper or compatibility layer.
- Keep one writer per file, branch, or worktree.
- Treat worker reports, CI, bots, and generated output as evidence, not authority.
- Review every delegated diff yourself.
- Run static checks before broad builds when the harness provides diagnostics.
- Verify the observable behavior on the real artifact when practical. Compilation alone is not behavioral proof.
- Ask the human only for product preference, missing authority, secrets, destructive work, or an irreversible external action. Use a probe for facts that tools can establish.
- Never claim a test, file read, review, or runtime result that did not occur.

## Principles index

Read a leaf file in full when its trigger applies.

### Core

- [Laziness Protocol](../principle-laziness-protocol/SKILL.md). Use when sizing a diff or considering a new layer. Choose the smallest coherent change.
- [Foundational Thinking](../principle-foundational-thinking/SKILL.md). Use before new logic. Settle types, data structures, ownership, and sequence.
- [Redesign from First Principles](../principle-redesign-from-first-principles/SKILL.md). Use when a new requirement does not fit the current design.
- [Subtract Before You Add](../principle-subtract-before-you-add/SKILL.md). Remove dead paths before building on them.
- [Minimize Reader Load](../principle-minimize-reader-load/SKILL.md). Flatten hard-to-trace code and shrink hidden state.
- [Outcome-Oriented Execution](../principle-outcome-oriented-execution/SKILL.md). Converge on the target design without temporary compatibility code.
- [Experience First](../principle-experience-first/SKILL.md). Put user experience before implementation convenience.
- [Exhaust the Design Space](../principle-exhaust-the-design-space/SKILL.md). Compare distinct prototypes for novel or contested designs.
- [Build the Lever](../principle-build-the-lever/SKILL.md). Build a script, check, or generator for repeated or risky work.

### Architecture

- [Model the Domain](../principle-model-the-domain/SKILL.md). Use a state machine, typed model, table, registry, reducer, or correct collection instead of scattered conditions.
- [Boundary Discipline](../principle-boundary-discipline/SKILL.md). Validate external data at the boundary and keep internal logic direct.
- [Type System Discipline](../principle-type-system-discipline/SKILL.md). Make invalid states difficult or impossible to represent.
- [Make Operations Idempotent](../principle-make-operations-idempotent/SKILL.md). Design commands and loops to converge after retries.
- [Migrate Callers Then Delete Legacy APIs](../principle-migrate-callers-then-delete-legacy-apis/SKILL.md). Move all callers and remove the old path in one wave.
- [Separate Before Serializing Shared State](../principle-separate-before-serializing-shared-state/SKILL.md). Remove shared writers before adding locks or queues.

### Verification

- [Prove It Works](../principle-prove-it-works/SKILL.md). Verify the real artifact before declaring completion.
- [Fix Root Causes](../principle-fix-root-causes/SKILL.md). Follow the mechanism and fix it at the source.
- [Sequence Verifiable Units](../principle-sequence-verifiable-units/SKILL.md). End every migration or sweep unit with a check.

### Delegation and learning

- [Guard the Context Window](../principle-guard-the-context-window/SKILL.md). Route bulk away from the lead context and retain compact findings.
- [Never Block on the Human](../principle-never-block-on-the-human/SKILL.md). Proceed on reversible work and present the result.
- [Encode Lessons in Structure](../principle-encode-lessons-in-structure/SKILL.md). Turn repeated instructions into a check, type, script, or tool.

## Pi delegation adapter

Delegation is optional. First inspect active tools and obey the current system instructions.

- If the `subagent` tool is active and permitted, call its `list` action before execution. Use one child for one independent lane. Use a `workflowScript` with stable keys and `runs.all` for parallel lanes. Use fresh context for review. Use a managed worktree for isolated mutation lanes.
- If only a `workflow` tool is active, use it only when the user explicitly opted in to a workflow. Otherwise stay in the parent.
- If no delegation tool is active, run the same lanes as explicit sequential passes. Separate implementation and review in time and re-read the diff before the review pass.
- Use the configured analysis, implementation, and review model roles when the selected tool supports model choice. Pass a configured `:<thinking-level>` suffix unchanged. `inherit-parent` means omit the model override and keep the current Pi model and thinking level.
- A worker gets the goal, scope, evidence already found, exact output, verification command, authority limits, and target directory. A file name or issue number alone is not a brief.

The parent owns the final design, diff, verification, and report. Do not paste raw worker output.

## Playbook router

Read one primary playbook.

- [General](playbooks/general.md). Small scoped work that does not need a specialized flow.
- [Investigation](playbooks/investigation.md). Read-only explanation, architecture question, or confidence check.
- [Bug fix](playbooks/bug-fix.md). Reproduce, isolate, fix, and prove a defect.
- [Performance](playbooks/performance.md). Measure a slow path and improve it against a baseline.
- [Feature](playbooks/feature.md). Add or change observable behavior.
- [Refactor](playbooks/refactor.md). Preserve behavior while changing structure.
- [Prototype](playbooks/prototype.md). Build throwaway alternatives to settle an empirical fork.
- [Review](playbooks/review.md). Adversarially inspect a diff without applying speculative changes.
- [Autonomous run](playbooks/autonomous-run.md). Drive one long task to a clear predicate with checkpoints.
- [Session pickup](playbooks/session-pickup.md). Resume work from a Pi session, branch, worktree, or decision log.
- [Pause safely](playbooks/pause-safely.md). Leave a cold-start checkpoint at a safe boundary.
- [Open a PR](playbooks/open-pr.md). Prepare a reviewable branch and prove its current head.

Use the [architect](../architect/SKILL.md) skill before implementation when the change crosses a public boundary or has several viable module shapes. Use [arena](../arena/SKILL.md) for competing candidates. Use [swarm](../swarm/SKILL.md) for independent coverage lanes. Use [interrogate](../interrogate/SKILL.md) for adversarial review.

## Completion report

Write short declarative sentences. State:

1. What changed for the user or caller.
2. What design choice a maintainer inherits.
3. What you verified, with exact commands or observed behavior.
4. What remains uncertain or blocked.
5. Which principles changed a decision and what that decision was.

Do not add a principles section when no leaf principle changed the work.
