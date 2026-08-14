---
name: technical-writing
description: Write direct technical documentation, RFCs, READMEs, PR descriptions, and commit messages for global readers.
---

# Technical writing

Write for a reader who is skilled but does not share the current session context.

## Choose the document job

- **Tutorial.** Help a new user complete one learning path.
- **How-to.** Help a user complete one known task.
- **Reference.** State exact contracts, options, defaults, and limits.
- **Explanation.** Explain concepts, design reasons, and tradeoffs.
- **Decision record or RFC.** State context, options, decision, consequences, and validation.

Do not mix all jobs into one flat document. Link between them when needed.

## Style

- Put the reader goal and prerequisites first.
- Use consistent names. Define each term before use.
- Use active voice and imperative steps.
- Put one action in each numbered step.
- Show complete runnable commands. State the working directory and expected result when it is not obvious.
- Separate required steps from optional detail.
- State defaults, failure modes, compatibility, security, and cleanup.
- Use examples that match the documented API.
- Avoid idioms, jokes, culture-specific metaphors, unnecessary Latin terms, and vague pronouns.
- Use simple sentence structures for readers who use English as a second language.
- Do not use future tense for current behavior.

## Verification

1. Run commands and examples when practical.
2. Check paths, symbols, flags, and links against the repository.
3. Check that headings answer the reader's expected questions.
4. Read the text once as a first-time user. Add only the missing prerequisite or decision point.
5. Apply the [unslop](../unslop/SKILL.md) pass without deleting necessary detail.
