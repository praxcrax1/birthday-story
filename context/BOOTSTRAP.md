# Manual bootstrap prompt

Use this when an agent has not demonstrably loaded the workspace `AGENTS.md` file:

> Discover the application directory and its sibling external context directory in this workspace. Read the canonical `context/INDEX.md`, then only the task routes it selects. Follow `context/MAINTENANCE.md` for verification and updates, and record every completed change or fix in `context/CHANGES.md`. Keep substantive context outside the application directory. If the context files are unavailable, tell me which location or permission blocked access; do not claim to have loaded them.

The prompt cannot grant filesystem permissions or make sibling files available to an agent whose workspace excludes them. Add both directories to that agent's accessible workspace or launch from their common parent as supported by the product.
