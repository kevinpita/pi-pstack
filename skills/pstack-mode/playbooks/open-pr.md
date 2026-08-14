# Open a PR playbook

1. Confirm the branch contains only the intended change. Move unrelated work out before continuing.
2. Rebase or update from the correct base only when it is safe and authorized. Do not rewrite shared history without confirmation.
3. Review the full diff. Remove dead code, narrated comments, debug output, generated noise, and accidental files.
4. Run the repository gates and the real behavior proof at the exact head that will be pushed.
5. Write a concise commit and PR description. State intent, important design choice, proof, risk, and rollout detail only when relevant.
6. Push and open the PR only when the user asked for that external action or current instructions grant authority.
7. Read the created PR from the remote. Confirm base, head, file list, and checks.
8. Return the real PR URL and any pending external gate. Never fabricate a URL.
