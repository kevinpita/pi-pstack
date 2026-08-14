---
name: no-comments
description: Review changed comments and suppressions. Delete narration, preserve real external constraints, and flag code that needs a clearer shape.
---

# No comments review

Review the scoped diff. Do not remove useful public contracts or external constraints.

Delete:

- Narration that repeats the next statement.
- Phase banners and section dividers.
- Commented-out code and stale TODOs.
- Workaround explanations for complexity that the local design can remove.
- Suppressions that hide a correctness or safety rule.

Keep only:

- License headers.
- Public API contract documentation.
- Non-obvious behavior forced by a dependency, platform, vendor, or protocol that this code cannot reshape.
- Issue, standard, or RFC links that identify an external constraint.
- Formatter directives and justified style-only lint suppressions.

For every kept non-obvious comment, verify the claim against current code or an authoritative source. If local code is surprising and cannot become clear without a refactor, do not invent a comment. Report the exact symbol as `RESHAPE` with one sentence that states the needed design change.

Return files inspected, deletion count, kept comments with reasons, suppressions checked, and `RESHAPE` flags. Change application code only when the user asks for the refactor.
