# Context maintenance protocol

At task start, read [INDEX.md](INDEX.md), choose the smallest relevant route, check affected items in [HANDOFF.md](HANDOFF.md), and inspect current application evidence. Do not load every document by default.

During work, update the canonical topic document when a material fact or approved requirement changes. Classify conventions as `ENFORCED`, `EXPLICIT`, or `OBSERVED`; distinguish intended behavior from implemented behavior. Add source paths, date, and verification scope for material claims. Record a decision or trap only when supported. Keep sensitive personal content out of context.

At task completion, add a compact entry to [CHANGES.md](CHANGES.md) for **every completed change or fix**, including what changed, why, affected paths, and verification. Update or remove only the relevant active items in [HANDOFF.md](HANDOFF.md). Preserve independent work and update [INDEX.md](INDEX.md) if a useful route changes. Do not copy full source files, logs, or fixtures into context.

For drift, compare relevant committed and uncommitted changes when Git exists. Check only affected claims and source pointers. If the cited revision is unavailable, verify against current source and mark the limitation. An interrupted session may leave context incomplete; reconcile it before relying on it. Do not automatically stage, commit, or push context updates.

External placement separates context from application code; durability still depends on the user's storage or backup arrangement. Rerunning initialization should repair existing documents in place rather than creating duplicate indexes or protocols.
