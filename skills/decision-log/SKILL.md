---
name: decision-log
description: Keep a compact reviewable decision trail for long, autonomous, or multi-phase work. Use when another session may need to resume the task.
---

# Decision log

Create `decisions.tsv` in a user-approved project location or a temporary path. Do not commit it unless the user asks or the project treats it as a deliverable.

Use this header:

```tsv
timestamp\tstatus\tdecision\tevidence\talternatives\tnext
```

Rules:

- Append one row at a meaningful fork, accepted or rejected experiment, authority stop, or changed plan.
- Use ISO 8601 timestamps.
- Use `accepted`, `rejected`, `blocked`, or `superseded` for status.
- State evidence as a command, file and symbol, test result, trace, or external record.
- Name real alternatives. Do not write `none` when the choice was implicit.
- Keep each cell to one line. Escape tabs and newlines before writing.
- Do not log routine tool calls or private chain-of-thought. Log decisions that a reviewer needs to reconstruct the run.
- Update the next action after each checkpoint.

At handoff, report the log path and summarize only the current accepted decisions, active blocker, and next action.
