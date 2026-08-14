# Performance playbook

1. Define the user-visible symptom, workload, metric, and target.
2. Record a repeatable baseline. Keep raw trace or benchmark artifacts outside the main context when large.
3. Profile before editing. Identify the hot path, allocation source, wait, query, or repeated work that explains the metric.
4. Change one causal factor at a time. Keep correctness tests green.
5. Measure with the same workload and environment. Report distribution or repeated samples, not one lucky run.
6. Inspect secondary effects such as memory, startup, bundle size, or tail latency.
7. Keep only measured wins. Revert neutral or negative experiments.
8. Report baseline, final measurement, method, variance, and correctness proof.
