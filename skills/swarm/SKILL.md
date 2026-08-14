---
name: swarm
description: Fan out independent coverage lanes or a declared race and return one evidence-based report. Use when the work partitions cleanly.
---

# Swarm

Use a swarm for independent slices, broad coverage, or a declared race. Do not use it when all workers need the same mutable state.

## Phases

1. **Frame.** State the done predicate and final report. Choose coverage, race, or mixed. For a race, declare first-pass, rank-all, or best-of before launch.
2. **Partition.** Give every lane a distinct seam, evidence source, decision, and output. Similar prompts with only an item number changed are not independent briefs.
3. **Isolate writers.** Use one writer per worktree or branch. Keep review and research lanes read-only.
4. **Fan out.** Each brief includes the goal, lane, prior evidence, target directory, authority limit, verification, and required `PASS`, `ISSUES`, or `BLOCKED` report.
5. **Drain.** Wait for terminal results. Do not poll by restarting idle workers. Record dropouts.
6. **Aggregate.** Check that every required lane returned. Deduplicate issues and preserve evidence. Do not paste raw worker dumps.
7. **Report.** Return a compact lane table, findings, gaps, dropouts, race rule, and parent verdict.

## Pi execution

When `subagent` is active and permitted, call its `list` action first. Use one `workflowScript` with stable keys and `runs.all`. Use fresh context for research and review. Use managed worktrees for mutation. When only `workflow` is active, this skill invocation is explicit permission for fan-out. Without a delegation tool, run the lanes as separate sequential passes.
