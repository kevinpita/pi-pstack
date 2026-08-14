---
name: how
description: Explain how a subsystem works by tracing real code from entry point to effect. Use for architecture walkthroughs, ownership, placement, and layering questions.
---

# How

Build a working mental model. Do not return annotated source or guess from file names.

## Explain

1. Parse the question and state the best scope. Let the user redirect a reasonable interpretation.
2. Find the entry point, authoritative data shape, primary owner, and effect boundary.
3. Trace a representative runtime path. Follow callers, callees, branches, persistence, errors, and external adapters.
4. Read the actual symbols. Use repository graph, symbol, LSP, or search tools when active. Treat outlines as navigation, not body evidence.
5. For a broad subsystem, split exploration into data model, request or event flow, and integration or operations. Use permitted delegation for independent read-only lanes. Otherwise trace them sequentially.
6. Reconcile contradictions with code or runtime evidence.
7. Present an Overview, Key concepts, How it works, Where things live, and Gotchas. Omit empty sections. Cite files and symbols.

## Critique

When the user asks whether the architecture is good, explain it first. Then review boundaries, information leakage, call depth, hidden mutable state, invalid states, ownership, and operational failure. Categorize concerns as Act on, Consider, Noted, or Dismissed.
