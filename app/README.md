# For Akanksha

A single scrolling birthday letter, built with Next.js 15, React 19 and TypeScript. The site exports to plain files. Story state lasts for one visit.

## Run locally

From this directory, run `npm ci`, then `npm run dev`. Run `npm run lint` and `npm run typecheck` to check edits. For production use `npm run build`. The build processes source photographs and fetches the two font families with next/font. The reader receives fonts, images, music and scripts from the site's own origin.

## Media

| Asset | Placement |
| --- | --- |
| Soundtrack | Put Earrings by Malcolm Todd at `public/assets/audio/earrings.mp3`. The cover tap or speaker can start it. |
| Solo and couple photos | Put originals in `photos-source/` as `photo-01`, `photo-02` and `apology-photo` with their original extension. Run `npm run photos` to auto-orient, strip metadata and export progressive JPEGs up to 1600 px. |
| Film still | Keep the supplied slide as `photos-source/rom-com-still.jpg`. The photo script crops its measured black border and writes `public/assets/stills/rom-com-still.jpg`. A replacement slide may need a different crop in that script. |
| Sky | The black chart in `photos-source/star-sky-3pm.png` becomes `public/assets/sky/star-sky-3pm.webp`. SVG, PNG, JPG and WebP sky assets are supported. |
| Map | The centred CyberHub street plan is `public/assets/maps/socials-cyberhub.svg`. The on-page OSM credit accompanies it. The other map treatments are in `../outputs/`. |

In `config/assets.config.ts`, assign a filename, alt text and focal point to each photo ID. Assign solo portraits to the `memory` and `birthday` roles to change their placement. The `apology` selection is used only in chapter 3. Remove an optional asset from both its source and served location to omit it on the next build. A missing memory photo removes that scene. The closing wish still appears when its portrait is missing. The gratitude line also works on its own.

## Edit the letter

- Reorder scenes or edit words, captions, illustrations and chapter cues in `config/story.config.ts`. The photo scene uses the memory portrait. The ending pairs the birthday portrait with the greeting.
- Restyle the letter in `styles/tokens.css`. The tokens control palette, silk and glow, type, pacing, fades, film grading, photo ratio and corners, map and sky filters. The map is already dark. The pin coordinates and photo focal points are in the asset config.
- `config/settings.ts` controls audio levels, fades, confetti and optional development placeholders. Set `ILLUSTRATIONS` to `full`, `minimal` (three hero drawings) or `none`.
- Locally owned shadcn and React Bits components live in `components/ui/`. Open this app directory with the project shadcn MCP enabled in `.codex/config.toml`, restart the client and search the configured `@react-bits` registry. Inspect a verified item's dependencies and source before adding it. CLI equivalents are `npx shadcn@latest list @react-bits`, `npx shadcn@latest view @react-bits/NAME` and `npx shadcn@latest add @react-bits/NAME`. Record additions in CREDITS.md. To remove one, remove its call sites, local source and any dependencies used solely by it.

## Verify and deploy

Serve the built directory, for example with `python -m http.server 4183 --bind 127.0.0.1 --directory out`. Install the QA browser with `npx playwright install chromium --only-shell`. Run `node scripts/review-story.mjs current` to capture all scenes at both review sizes under `../outputs/review/current/`. Use `STORY_URL` to point it at another local preview.

Drop the **out** folder onto Netlify Drop to publish. Keep the link unlisted and share it directly. The export includes crawler exclusions and uses no analytics, tracking cookies or contact controls. Anyone who receives a published URL can open it.
