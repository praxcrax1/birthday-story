# Storyboard project context

Canonical entry point, updated 2026-12-16 for the unified root repository (`main` -> `https://github.com/praxcrax1/birthday-story.git`, consolidating `../app/`, `./`, `../AGENTS.md`, `../Storyboard.code-workspace`, and `../.gitignore`). `npm.cmd run lint`, `npm.cmd run typecheck`, clean static `next build` (`../app/out/`), 30-scene Playwright review (`review-story.mjs` at `390×844` and `1280×800`), and Cover-gate / sound-toggle checks all passed (`exit 0`); physical iPhone/Android verification remains the only manual check outside Playwright.

## Read only the relevant route

| Task | Route |
| --- | --- |
| Product requirements, architecture, design and editing locations | [PROJECT.md](PROJECT.md) |
| Commands, configuration and verification | [ENGINEERING.md](ENGINEERING.md) |
| Photos, music, map variants and attribution | [ASSETS.md](ASSETS.md) |
| Unfinished work and next steps | [HANDOFF.md](HANDOFF.md) |
| Completed changes and fixes | [CHANGES.md](CHANGES.md) |
| Context maintenance | [MAINTENANCE.md](MAINTENANCE.md) |
| IDE/agent access | [INTEGRATIONS.md](INTEGRATIONS.md) |

Read the smallest relevant route, inspect current source, and check HANDOFF when resuming. User instructions establish requirements; source establishes implementation; successful execution establishes verified checks. Do not confuse configured behavior with tested behavior. Mark uncertain claims UNVERIFIED or NEEDS RECHECK, with source and date. **Workflow rule (EXPLICIT, 2026-12-17):** Do NOT run `next build` after every change — wait for user dev-server verification and explicit confirmation before building. Follow MAINTENANCE for every completed change.
