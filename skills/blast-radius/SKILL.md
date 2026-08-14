---
name: blast-radius
description: Trace what a small-looking change can affect and prove the load-bearing safety claim. Use before changing shared types, defaults, protocols, or public helpers.
---

# Blast radius

1. Name the changed symbol, data shape, default, protocol, file, or behavior.
2. Find direct callers and consumers with LSP references, repository graph, structural search, or text search.
3. Trace one level beyond direct references where data crosses a cache, persistence layer, network boundary, generated artifact, plugin boundary, or public API.
4. Search non-code consumers. Include configuration, schemas, fixtures, snapshots, documentation examples, migrations, scripts, and string-based lookups.
5. Identify the one fact that makes the change safe. Examples include an impossible state, all callers passing the same value, a version boundary, or a compatibility guarantee.
6. Prove that fact with running code, types, a targeted query, or an authoritative contract. Do not assert it from familiarity.
7. Classify affected areas as must change, must verify, observed safe, or unknown.
8. Return the dependency map, proof, checks to run, migration order, and unknown edges.

Use a read-only swarm for independent subsystems when permitted. The parent still checks the safety proof.
