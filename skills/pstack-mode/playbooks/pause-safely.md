# Pause safely playbook

1. Finish the current atomic edit or back it out. Do not stop in a known broken state.
2. Stop new work and cancel or record active delegated runs.
3. Run the narrowest health check that establishes the checkpoint state.
4. Record the goal, current branch or worktree, changed files, decisions, commands run, test state, blockers, and exact next step.
5. Save local work safely. Do not commit unrelated changes or push without authority.
6. Ensure a cold-start agent can locate the checkpoint from the repository or session.
7. Report where the checkpoint lives and whether the tree is clean, dirty but safe, or intentionally failing.
