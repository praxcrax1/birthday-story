# Active handoff

Updated 2026-12-16 on unified root `main` (`https://github.com/praxcrax1/birthday-story.git`, consolidating `app/` + `context/` + `AGENTS.md` + `Storyboard.code-workspace`). Latest `app/` verification (`npm.cmd run lint`, `npm.cmd run typecheck`, clean static `next build`, 30-scene `review-story.mjs` at `390×844` and `1280×800`, and Cover-gate / sound-toggle Playwright checks) passed (`exit 0`). Only physical iPhone/Android testing remains external to Playwright. See [ENGINEERING.md](ENGINEERING.md).

| Remaining scope | Status |
| --- | --- |
| Lighthouse & targeted behavior recheck | [lighthouse-final.json](../outputs/lighthouse-final.json) and targeted reduced-motion/6-width probes predate the latest 25-scene build (`NEEDS RECHECK` if updated lab scores are needed). |
| Physical devices | Real iOS Safari and Android audio unlock, visibility, safe areas and scroll feel remain unverified. |
| MCP on future sessions | Project shadcn configuration is present. Direct MCP discovery after client restart remains unverified. This build used the registry CLI fallback. |
| Dependency review | npm installation reported one moderate and two high findings. Detailed audit and remediation remain unverified. |
| Hosting | Export ready in `app/out`. Deployment and hosting access control have not been performed. |
| IDE discovery | Fresh-session discovery of the common workspace router remains unverified. See [INTEGRATIONS.md](INTEGRATIONS.md). |

Current choices are the restyled street plan and the supplied black sky chart. Three earlier map treatments remain in outputs. The latest brief authorized choosing assets and design without another selection step.
