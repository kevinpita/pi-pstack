---
name: tdd
description: Use a failing test to prove a defect or new contract before implementation. Use when a cheap deterministic test path exists.
---

# Test-driven development

1. State the behavior at the public boundary. Choose the lowest-cost test that fails for the right reason.
2. Write one focused test. Avoid mocks when a direct pure or integration boundary is practical.
3. Run it and capture the expected failure. A syntax error, missing fixture, or unrelated failure is not red.
4. Make the smallest production change that makes the test pass.
5. Run the focused test, then nearby tests and static checks.
6. Refactor only while green. Keep the test about behavior, not implementation detail.
7. When the bug is visible only at runtime, keep a deterministic reproduction script or fixture as the red proof and add the lowest useful automated regression.
8. Report the red command and failure, green command and result, and any behavior that remains manual.

Do not use TDD ceremony when setup cost exceeds the risk. In that case, state why and use a runtime reproduction before the fix.
