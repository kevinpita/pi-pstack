# Autonomous run playbook

1. Define the terminal predicate, safety limits, and authority boundary. One task has one predicate.
2. Create a decision log with [decision-log](../../decision-log/SKILL.md) when the run can outlive the current context.
3. Split the path into verifiable iterations. Each iteration ends with evidence and a checkpoint.
4. Choose an event-driven wake mechanism when the environment supports one. Otherwise use a bounded recheck interval. Do not build nested sleep loops inside the main agent turn.
5. Continue through reversible failures. Diagnose and change the plan from evidence.
6. Stop for destructive work, missing credentials, an external write without authority, or a product decision tools cannot settle.
7. Before completion, re-read the terminal predicate, inspect the final artifact, and run the top-level proof.
8. Report the final state, checkpoints, decisions, proof, and any stop condition reached.
