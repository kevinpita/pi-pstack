# Architecture

pi-pstack is a Pi package with one extension and a set of Agent Skills.

## Extension

`extensions/index.ts` owns session mode state.

- `/pstack` and `/pstack-mode` enable the mode.
- `/pstack-off` disables it.
- `/pstack-status` reports state and model roles.
- `/pstack-setup` writes user configuration. It includes saved logins and explicit `models.json` credentials. It excludes environment-only providers.
- `--pstack` enables the mode at startup.
- `before_agent_start` appends a compact routing prompt only when the mode is active.

Mode state is stored as `pi-pstack-state` custom session entries. Restoration reads the active session branch, so a Pi tree branch keeps the state that was active on that branch.

The extension does not start processes, watchers, or network requests. Setup writes `~/.pi/agent/pstack.json` with an atomic temporary-file rename.

## Skills

`skills/pstack-mode/SKILL.md` is the router. It selects a playbook and points to leaf principles. The full principles stay out of the normal prompt until the agent reads one.

Specialized skills provide architecture, candidate comparison, coverage fan-out, adversarial review, subsystem explanation, rationale investigation, blast-radius analysis, TDD, comment review, writing, and handoff support.

## Delegation

Delegation is optional. The skills check current tools and current system restrictions.

- A compatible `subagent` tool can run isolated workers and fresh reviewers.
- A `workflow` tool is used only after explicit user opt-in.
- Without either tool, the agent performs independent sequential passes.

This package does not bundle a subagent runtime. It therefore works with plain Pi and can also use an installed orchestration package.
