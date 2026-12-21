# Change and fix record

Record every completed application or context change and fix as a compact entry. Include what changed, why, affected paths, and how it was verified. Keep active follow-up in [HANDOFF.md](HANDOFF.md); this file is history and is not part of default task loading.

## 2026-12-21 — Move directly from badminton to cooking

- Removed `spatial-awareness` from `../app/config/story.config.ts` at the user's request, restored the original `SceneContent.tsx` rendering condition, and updated [PROJECT.md](PROJECT.md).
- Lint and typecheck passed. A source assertion confirmed 27 scenes and the sequence `badminton`, `pasta`, `pasta-b`.

## 2026-12-21 — Add a secondary line to the Chapter 2 joke

- Added a punchline to `spatial-awareness` in `../app/config/story.config.ts` and reused the `wheelchair` text layout in `../app/components/scenes/SceneContent.tsx` to keep both lines on one screen.
- Lint and typecheck passed. Playwright verified the 28-scene sequence and matching secondary font size and color at 390×844 and 360×640.

## 2026-12-21 — Revise the wheelchair punchline

- Replaced the secondary line in `wheelchair` in `../app/config/story.config.ts` with the requested joke. Verified the exact text in source and checked the diff.

## 2026-12-21 — Brighten the birthday reveal

- Updated the introduction in `anyway` in `../app/config/story.config.ts` for a more celebratory transition. Typecheck passed and a source check confirmed the introduction stays separate from the animated age tiles.

## 2026-12-21 — Shorten the cooking joke

- Trimmed the first sentence of `pasta-b` in `../app/config/story.config.ts` for pacing. Kept the callback and scene order.
- Lint and typecheck passed. A source check confirmed the 28 scenes and local sequence.

## 2026-12-21 — Tighten the Chapter 2 sequence

- Shortened `spatial-awareness` to one sentence and moved it after `badminton` in `../app/config/story.config.ts` to keep the portrait and compliments together. Updated [PROJECT.md](PROJECT.md).
- Lint and typecheck passed. The 390×844 local preview confirmed the exact sentence, 28 scenes, and the transition from badminton through the joke to cooking.

## 2026-12-21 — Personalize Chapter 2

- Added `spatial-awareness` after `portrait` and replaced the two cooking passages in `../app/config/story.config.ts` with the approved anecdote and callback. Updated the 28-scene map in [PROJECT.md](PROJECT.md).
- Lint and typecheck passed. The local Playwright preview confirmed the order, removal of the previous recipe line, and fit of all three scenes at 390×844 and 360×640.

## 2026-12-21 — Revise the dessert scene

- Updated `dessert` in `../app/config/story.config.ts` to express the shared joke in two paragraphs. Kept the existing tiles and scene order.
- Lint and typecheck passed. Verified both paragraphs and the tiles fit in the local preview at 390×844 and 360×640 using keyboard entry.

## 2026-12-21 — Clarify the cover and shorten the story

- **Why** The user approved a birthday-specific introduction and a shorter lead-in to the birthday reveal.
- **Changed** Updated `cover`, removed `tv-b`, consolidated the quiet text into `sorry-a`, and revised the `apology` caption in `../app/config/story.config.ts`. Kept both pauses and Chapter 4 intact. Updated the scene map in [PROJECT.md](PROJECT.md).
- **Verified** Lint, typecheck, and diff checks passed. The local Playwright preview at 390×844 confirmed the 27-scene order, progress count, cover, quiet sequence, and age reveal. Some scenes reported excess scroll width, but visible content blocks fit after animation. No build.

## 2026-12-20 — Remove abrupt birthday transition

- **Why:** User wanted the birthday reveal to follow the quiet section directly while retaining the existing Cover and Chapter 3 close.
- **Changed:** Removed the verbal preface from the Chapter 4 opening in `../app/config/story.config.ts` and adjusted `../app/components/scenes/SceneContent.tsx` to render the remaining introduction with the `23` tiles. Updated [PROJECT.md](PROJECT.md).
- **Verified:** Source diff, `npm.cmd run lint`, `npm.cmd run typecheck`, and `git diff --check` passed. Live visual review remains pending. No build was run per the explicit workflow rule.

## 2026-12-20 — Reframe couple-photo caption

- **Why:** User selected a warmer reflection on crossing paths so the photo page closes the apology without continuing it.
- **Changed:** Updated the `apology` caption in `../app/config/story.config.ts` and replaced its `GRATEFUL` Wordle keyword with `PATHS` in `../app/components/scenes/SceneContent.tsx`. Updated [PROJECT.md](PROJECT.md) without repeating private copy.
- **Verified:** Source diff, `npm.cmd run lint`, `npm.cmd run typecheck`, and `git diff --check` passed. Browser preview remains unverified because the local dev server did not respond to a short probe. No build was run per the explicit workflow rule.

## 2026-12-20 — Restore floating heart backgrounds

- **Why:** User wanted the earlier heart particle effect throughout the story, except the quiet apology pages, while keeping it on the couple photo.
- **Changed:** Reused hollow-heart `Particles` in `../app/components/Story.tsx`; hid and paused the background effect on quiet apology buffers and text pages, retained it on the couple photo, and added a lighter sky-only layer on the ending. Added placement and fade rules in `../app/components/Story.module.css`; updated [PROJECT.md](PROJECT.md).
- **Verified:** Live browser review at `390×844` and `1280×800` covered story, quiet apology, couple photo, and ending; user approved the preview. `npm.cmd run lint`, `npm.cmd run typecheck`, and `git diff --check` passed. No build was run per the explicit workflow rule.

## 2026-12-20 — Refine story paragraph rhythm and line breaks

- **Why:** User requested a page-by-page readability pass after noticing a sentence start stranded at a line end.
- **Changed:** In `../app/config/story.config.ts`, grouped complete sentences into separate paragraphs on `first-date`, `drinks`, `clicked`, `pg`, `tv`, `sorry-b`, and `wish`; kept short semantic phrases together with nonbreaking spaces and one nonbreaking hyphen. Visible wording, scene order, and ending copy remain intact. Updated [PROJECT.md](PROJECT.md).
- **Verified:** Visually read all 30 scenes at `390×844`, then checked affected text at `360×640` and desktop `1280×800` in the live dev server. All-scene browser layout probes found no scene or paragraph overflow at the tested widths. `npm.cmd run lint`, `npm.cmd run typecheck`, and `git diff --check` passed; no build was run per the project rule.

## 2026-12-20 — Enlarge Fraunces story copy

- **Why:** User requested larger Fraunces text throughout the story while preserving its line structure and leaving the final page alone.
- **Changed:** Raised `.prose`, `.secondary`, and `.caption` font sizes in `../app/components/Story.module.css`; retained the text, `ch`-based widths, and separate ending typography. Updated [PROJECT.md](PROJECT.md).
- **Verified:** Source diff confirms no copy, width, or ending-style changes. Lint and typecheck passed (`exit 0`); live wrapping was reviewed and refined in the following entry. No build was run, per the project workflow rule.

## 2026-12-20 — Place progress line at top edge

- **Why:** User asked for a quieter progress bar spanning the full width at the very top, above the sound icon, without the header padding.
- **Changed:** Moved the progress element outside the padded sound header in `../app/components/Progress.tsx`; set it to a full-width, fixed `1px` line at `top: 0` with a faint track and fill in `../app/components/Story.module.css`. Updated [PROJECT.md](PROJECT.md).
- **Verified:** `npm.cmd run lint` and `npm.cmd run typecheck` passed (`exit 0`). Visual review remains pending. No build was run, per the project workflow rule and the user's reminder.

## 2026-12-20 — Preserve full quality, uncropped film stills

- **Why:** User requested that both rom-com images display in full and at original quality.
- **Changed:** Copied the original `2048×1365` JPEG and `1024×716` WebP into `../app/public/assets/stills/`, replaced the converted second JPEG, updated `../app/config/assets.config.ts`, and gave film scenes natural landscape sizing in `../app/components/scenes/SceneContent.tsx` and `../app/components/Story.module.css`. Removed film processing from `../app/scripts/optimize-photos.mjs` and updated `../app/README.md`, [ASSETS.md](ASSETS.md), [ENGINEERING.md](ENGINEERING.md), and [PROJECT.md](PROJECT.md).
- **Verified:** Public and exported film files match the source SHA-256 hashes; `npm.cmd run photos` processed only the table image. Lint and typecheck passed (`exit 0`), and `npm.cmd run build` completed (`exit 0`) after access to Google Fonts was available. Browser visual review remains pending because the user asked to stop Playwright.

## 2026-12-20 — Show full first-date table photo

- **Why:** User asked for the image on the “This was our table” page to remain uncropped.
- **Changed:** Gave only the table scene a responsive `1024:682` landscape frame and `object-fit: contain` in `../app/components/Story.module.css`; updated [PROJECT.md](PROJECT.md) and [ASSETS.md](ASSETS.md) to reflect the uncropped presentation.
- **Verified:** `npm.cmd run lint` and `npm.cmd run typecheck` passed (`exit 0`); the user reviewed the page and said it was perfect. No build was run, per the explicit project workflow rule.

## 2026-12-20 — Replace scene squares with thin progress line

- **Why:** User found the Wordle-style progress squares distracting and requested a normal thin progress bar.
- **Changed:** Replaced the per-scene square elements with one `2px` track and scene-based fill in `../app/components/Progress.tsx` and `../app/components/Story.module.css`. Kept numeric progress accessibility, dimmed the line in Chapter 3, and hid it on the ending. Updated [PROJECT.md](PROJECT.md).
- **Verified:** `npm.cmd run lint` and `npm.cmd run typecheck` passed (`exit 0`). Live visual review remains pending; `next build` was skipped per the project workflow rule.

## 2026-12-19 — Fix `WordTiles` flip animation using explicit keyframes

- **Why:** `var(--wt-to)` inside `@keyframes` combined with the parent `.wt` `scene-flip-in` prevented the per-tile `rotateX` color-swap flip from reading smoothly like `HI` / `AKANKSHA`.
- **Changed:** Replaced `var(--wt-to)` indirection with explicit `wt-flip-correct`, `wt-flip-present`, and `wt-flip-absent` keyframes in `../app/app/globals.css`, kept `[data-active="true"] > .wt` upright (`animation: none; opacity: 1; transform: none;`), staggered tiles `200ms + i*180ms` in `../app/components/wordle/WordTiles.tsx`, and delayed `wt-idle` (`3.6s` cycle) until after the initial reveal.
- **Verified:** `npm.cmd run lint`, `npm.cmd run typecheck` (`exit 0`), and 4-frame Playwright sequence on `#badminton` (`outputs/wt-flip-check/badminton-flip-seq.jpg`) visually confirming `t=100ms` all unfilled → `t=750ms` `BADMI` green / `NTON` unfilled → `t=1400ms` all green. `next build` skipped per workflow rule.

## 2026-12-19 — Match `WordTiles` flip to `HI` / `AKANKSHA` uncolored-to-colored reveal

- **Why:** User asked for keyword tile headers (`SOCIALS`, `BADMINTON`, etc.) to start unfilled with border, then flip into their color (`green`/`yellow`/`gray`) just like `HI` / `AKANKSHA`.
- **Changed:** Updated `.wt-tile` and `@keyframes wt-flip` in `../app/app/globals.css` to start `background: transparent; border: 2px solid var(--tbd-border)` and swap to `var(--wt-to)` edge-on at `50%` (`rotateX(90deg)`), followed by the `3.2s` `wt-idle` flip loop (with `prefers-reduced-motion` rendering final colors statically).
- **Verified:** `npm.cmd run lint` and `npm.cmd run typecheck` passed (`exit 0`; no `next build` run per workflow rule).

## 2026-12-19 — Shorten idle tile flip interval and initial delay

- **Why:** User asked to shorten the wait before the idle flip repeats.
- **Changed:** Tightened `wt-idle` (`../app/app/globals.css`) and `tile-idle` (`../app/components/Story.module.css`) from a `5.2s` cycle (`82%` rest, `3.2–4.4s` start) to a `3.2s` cycle (`72%` rest, `1.4–2.2s` start).
- **Verified:** CSS syntax and timing checked; no `next build` run per workflow rule.

## 2026-12-19 — Switch idle tile animation from bounce to full `rotateX` flip

- **Why:** User clarified the idle loop should be the Wordle flip animation rather than a bounce.
- **Changed:** Replaced `translateY` ripple keyframes with `rotateX(0deg)` → `rotateX(360deg)` (resting flat for `82%` of the `5.2s` cycle, then flipping across the row with `110ms` stagger) in `wt-idle` (`../app/app/globals.css`) and `tile-idle` (`../app/components/Story.module.css`).
- **Verified:** `npm.cmd run lint` and `npm.cmd run typecheck` passed (`exit 0`; no `next build` run per workflow rule).

## 2026-12-19 — Replace `KIND` with `HOT` in Connections `"Just you"` group

- **Why:** User requested updating the `"Just you"` Connections category words.
- **Changed:** Replaced `"KIND"` with `"HOT"` in `../app/components/wordle/PlayableConnections.tsx` and `../app/components/wordle/ConnectionsGrid.tsx`.
- **Verified:** `npm.cmd run lint` and `npm.cmd run typecheck` passed (`exit 0`; no `next build` run per workflow rule).

## 2026-12-19 — Add subtle idle wave animation to all active tiles

- **Why:** Keep Wordle tiles feeling alive when a scene is left idle for a few seconds without disrupting reading or using extra JS timers.
- **Changed:** Added pure-CSS `wt-idle` / `tile-idle` wave keyframes (`5.2s` cycle, resting flat ~78% then gently lifting `-6px` / `-2px`, staggered per tile, `transform`-only, disabled on inactive scenes and under `prefers-reduced-motion: reduce`) to `.wt-tile` in `../app/app/globals.css` (using `--wt-d` in `../app/components/wordle/WordTiles.tsx`), and to `.tile` (`WordRow`) and `.wordleBoardTile` (`ResultGrid`) in `../app/components/Story.module.css`.
- **Verified:** `npm.cmd run lint` and `npm.cmd run typecheck` passed (`exit 0`; no `next build` run per workflow rule).

## 2026-12-19 — Replace favicon, Apple icon, and Now Playing art with green `A` Wordle tile

- **Why:** Match the Wordle theme across browser tab icon, iOS home-screen icon, and Lock Screen / `MediaSession` artwork.
- **Changed:** Replaced `../app/app/icon.svg` (rounded `#538d4e` box with vector bold white `A`) and regenerated full-bleed square PNGs via `sharp`: `../app/app/apple-icon.png` (`180×180`), `../app/public/assets/cover-art-192.png` (`192×192`), and `../app/public/assets/cover-art-512.png` (`512×512`).
- **Verified:** Visually inspected `../app/public/assets/cover-art-512.png` (crisp, centered bold white `A` on `#538d4e`). `next build` skipped per workflow rule; real iOS Safari / Lock Screen icon remains manual.

## 2026-12-19 — Restrict Cover `"Tap to begin"` strictly to the button

- **Why:** Tapping empty background space on Cover previously triggered `begin()` alongside the button.
- **Changed:** Removed `scene.kind === "cover" && gated ? begin` from the `<section>` `onClick` handler in `../app/components/Story.tsx` so only `<PillButton />` advances the Cover.
- **Verified:** `npm.cmd run lint` and `npm.cmd run typecheck` passed (`exit 0`; no `next build` run per workflow rule).

## 2026-12-19 — Merge Wordle copy on `games` and title `games-b` `"Here is a challenge for you"`

- **Why:** Keep the full Wordle/Connections paragraph together above the 3-row Wordle board and give the playable Connections page a crisp intro line.
- **Changed:** Updated `games` and `games-b` text in `../app/config/story.config.ts`.
- **Verified:** `npm.cmd run lint` and `npm.cmd run typecheck` passed (`exit 0`; no `next build` run per workflow rule).

## 2026-12-19 — Change `pasta` & `dessert` tile keywords to `PASTA` and `COOKIES`

- **Why:** User requested `PASTA` for the cooking scene and `COOKIES` for the dessert scene.
- **Changed:** Updated `KEYWORD_BY_SCENE` in `../app/components/scenes/SceneContent.tsx` (`pasta`: `"COOK"` → `"PASTA"`, `dessert`: `"DESSERT"` → `"COOKIES"`).
- **Verified:** `npm.cmd run lint` and `npm.cmd run typecheck` passed (`exit 0`; no `next build` run per workflow rule).

## 2026-12-19 — Slim header, `dvh` scaling, playable 4-mistake Connections, remove sprites & `23` confetti

- **Why:** Apply the responsive mobile sizing pass (`390×844` & `390×660`), split `games` into Page A (Wordle) + Page B (playable NYT Connections with 4 mistakes + auto-reveal), remove all pixel sprites in favor of auto-fitted green `WordTiles`, remove confetti from `anyway` (`23`), and fix the `360px` `UNC STATUS` clip + SSR shuffle hydration mismatch.
- **Changed:**
  - `../app/components/Story.module.css`: Removed header divider/bg; slimmed floating header to a single row of `6px` squares (`3px` gap) clear of the `28px` sound button; switched `.scene` to `100vh`/`-webkit-fill-available`/`100dvh` (`padding-top: 44px`), responsive `clamp(17px, 2.6dvh, 21px)` + `text-wrap: balance` prose, `height: min(52dvh, 427px)` `4:5` photos, `min(96px, 12dvh)` `23` tiles; deleted sprite CSS.
  - Deleted `../app/components/wordle/GameIcon.tsx`; replaced sprite scenes (`badminton` → `BADMINTON`, `pasta` → `COOK`, `dessert` → `DESSERT`, `wheelchair` → `WHEELCHAIR`) with auto-fitting green `WordTiles` (`size={44}`, `min(size, calc((100vw - 48px - (n-1)*4px) / n))`).
  - `../app/config/story.config.ts` & `../app/components/scenes/SceneContent.tsx`: Split `games` verbatim into `games` (3-row Wordle) and `games-b` (`PlayableConnections`).
  - Created `../app/components/wordle/PlayableConnections.tsx` + CSS in `../app/app/globals.css`: NYT-faithful design (`"Create four groups of four!"`, `Mistakes Remaining: ● ● ● ●`, `Shuffle` / `Deselect All` / `Submit`, auto-reveals all remaining groups after 4 mistakes with controls hidden, stops touch/pointer/click propagation, client-only shuffle via `useEffect` to avoid hydration mismatch).
  - `../app/components/wordle/StatsCard.tsx`: Removed trophy sprite and sized `UNC STATUS` tiles with `min(52px, calc((100vw - 48px - 30px) / 6))` so `360px` never clips.
  - `../app/components/Story.tsx` & `../app/components/Confetti.tsx`: Removed confetti trigger from `anyway` (`23`) and anchored `achievement` confetti origin to the `UNC` row.
- **Verified:** `npm.cmd run lint`, `npm.cmd run typecheck` (`exit 0`), and Playwright checks (`errors: 0`, `anywayCanvases: 0`, `sprites: 0`, `clipped: []` at `390×844` & `390×660`, `pb: {count: 31, rows: 1, overlapsBtn: false, gapPx: 38}`, `overflowWords: []`, `revealCheck: {bars: 4, controls: 0, msg: "Next time!"}`, `fit660: {bottom: 540, fits: true}`). Visually inspected `outputs/final-cx-check/*.png` and `outputs/no-sprites-review/sheet-844.jpg` + `sheet-660.jpg`. `next build` skipped per workflow rule.

## 2026-12-19 — Editorial design pass on `theme/wordle` (Fraunces prose, 5 keywords, 96px `23`, box-free sprites, 3-row Wordle)

- **Why:** Apply the calm editorial design pass pairing `Fraunces` story text with `Libre Franklin` game UI, promoting `23` to the single bold moment, restricting keywords to 5 scenes, removing sprite grid boxes, adding cherry `dessert`, tightening `games`, fixing `wish` confetti + photo framing, and fixing confetti layering.
- **Changed:**
  - `../app/app/layout.tsx`, `../app/styles/tokens.css`, `../app/app/globals.css`: Added `Fraunces` (`--font-serif`, `weight 340`, `opsz 72`, `SOFT 0`, `WONK 0`, `#EDE4D3`) alongside `Libre_Franklin` (`--font-sans` for tiles, progress, Connections bars, PillButton). Explicit `font-family` on `.wt-tile`.
  - `../app/components/scenes/SceneContent.tsx`: Restricted keyword tiles strictly to 5 scenes at `34px` (`SOCIALS`, `GEM`, `SORRY` [`absent, present, absent, absent, absent`], `GRATEFUL`, `MOM DAD`); removed keywords from `badminton`, `pasta`, `dessert`, `tv`, `wheelchair`. Built `anyway` hero (`Anyway...` `17px #B4A59B`, `You’re turning` `21px #EDE4D3`, two `96px` green `2`/`3` tiles with `56px` digits and `10px` gap). Styled `wheelchair` subtitle (`but yk logistics`) as `17px #B4A59B`. Unified all photos to `4:5` `342px` borderless `object-fit: cover` frames (no filters).
  - `../app/components/wordle/GameIcon.tsx`: Removed empty dark-grid cells (`filled` tiles only), raised to `12px` tiles / `2px` gap (`180px` left-aligned), added `R: "#b0243f"`, replaced `ART.dessert` with the cherry coupe map, and set `35ms` diagonal flip-in. Verified all 5 sprites at `1×`/`3×` (`outputs/design-pass-sprites/sprites-nobox.png`).
  - `../app/components/wordle/ResultGrid.tsx` & `../app/components/wordle/ConnectionsGrid.tsx`: Removed empty 4th Wordle row (3 rows only: `CRANE`, `SLOPE`, `SMILE`). Updated Connections bars to `48px` tall, `8px` gap, `6px` radius, `11px` title, `13px` words (`11.5px` on long blue bar), `#1a1a1b` text.
  - `../app/components/Confetti.tsx`, `../app/components/Story.tsx`, `../app/components/Story.module.css`: Added `mode: "top"` for `wish` (strictly top 35%, fading out before text). Triggered single confetti burst on `anyway` (`1550ms`). Moved `<Confetti />` before `<main>` and added `isolation: isolate` on `.deck` so all confetti composites behind text/tiles. Removed all-caps transforms outside tiles and Connections bars (sentence-case `"Achievement unlocked"`, `"(proof you’re hot)"`).
- **Verified:** `npm.cmd run lint`, `npm.cmd run typecheck` (`exit 0`), `390×844` Playwright capture across 16 scenes (`outputs/design-pass-review/story-sheet-390.jpg`, `ERRORS=0`): all 5 keywords `rows: 1`, `blueBar` `249px` inside `342px` (`lines: 1`, `wordleRows: 3`, `bottomPx: 700`, `overflow: false`), all 4 photos `342×428` (`ratio: 0.8`, `border: "0px"`, `filter: "none"`). Visually inspected sheet + close-ups. `next build` skipped per workflow rule.

## 2026-12-19 — Remove text boxes, add `WordTiles` headers, update `wheelchair` sprite & fix Ch 3 bg

- **Why:** Replace bordered text boxes with plain `#d7dadc` prose under single-row `WordTiles` keyword headers, adopt the supplied `13×13` `wheelchair` sprite, fix the darker `sorry-a` background, and verify `photo-01` colors against the raw file.
- **Changed:**
  - Added `../app/components/wordle/WordTiles.tsx` and verbatim `.wt` / `.wt-tile` CSS in `../app/app/globals.css` (triggered on `[data-active="true"]`, honoring `prefers-reduced-motion`).
  - Removed borders/padding/submitting box rules from `.guessCard` in `../app/components/Story.module.css`; set `--text` and prose colors to `#d7dadc` (`24px`, `400`, `1.45` matching `QuietProse`).
  - Wired keywords in `../app/components/scenes/SceneContent.tsx`: `TABLE`, `GEM`, `ROMCOM`, `TOUGH`, `COOK`, `DESSERT`, `MESSED` (`absent, present, absent, absent, absent, absent`), `GRATEFUL`, `LOGISTICS`, `MOM DAD` (no keyword on `portrait`).
  - Replaced `ART.wheelchair` in `../app/components/wordle/GameIcon.tsx` with the supplied symmetric `13×13` map (verified at `1×` and `3×` in `outputs/wc-preview/wc-check.png`).
  - Changed `--bg-quiet` in `../app/styles/tokens.css` from `#0b0b0c` to `#121213` so Chapter 3 matches every other scene's background.
- **Verified:** `npm.cmd run lint`, `npm.cmd run typecheck` (`exit 0`), and `390×844` Playwright capture (`outputs/wordle-v6-tiles/story-sheet-390.jpg`, `ERRORS=0`): every keyword renders on `rows: 1`, `sorryBg` is `rgb(18, 18, 19)` matching `backdropBg`. Side-by-side comparison (`outputs/wordle-v6-tiles/photo-01-side-by-side.jpg`) confirmed `app/public/assets/photos/photo-01.jpg` is itself bright red club lighting and matches rendered colors identically (`filter: none`). `next build` skipped per workflow rule.

## 2026-12-19 — Group `anyway` & `wheelchair` lines into single boxes and uncrop `table-photo`

- **Why:** User requested combining both lines inside a single card on `anyway` and `wheelchair`, and removing cropping on the landscape `table-photo` (`cyber-hub-social.jpg`, `1024×682`).
- **Changed:**
  - `../app/components/wordle/GuessCard.tsx`: Added optional `lines?: readonly string[]` prop to render multiple paragraphs inside one card (`.prose + .prose` `10px` top margin in `../app/components/Story.module.css`).
  - `../app/components/scenes/SceneContent.tsx`: Passed `lines` into one `<GuessCard />` on `anyway` (`["Anyway...", "You’re turning"]` with green `2`/`3` tiles below) and `wheelchair`, and added `uncropped` on `table-photo` `<MediaFrame />` (`.mediaBlockWide` + `.mediaUncropped > img` `aspect-ratio: auto; max-height: none; object-fit: contain;`).
- **Verified:** `npm.cmd run lint`, `npm.cmd run typecheck` (`exit 0`), and `390×844` Playwright capture (`outputs/wordle-v5-fixes/fixes-strip.jpg`, `ERRORS=0`). Visually confirmed all 3 scenes. `next build` skipped per workflow rule.

## 2026-12-19 — Four targeted edits on `theme/wordle` (remove keyboard, update Connections, `You’re turning` + tiles, original `photo-01`)

- **Why:** Apply the 4 requested edits only (no unrelated changes).
- **Changed:**
  - Deleted `../app/components/wordle/Keyboard.tsx`, removed its mount/import in `../app/components/scenes/SceneContent.tsx`, and removed keyboard CSS (`.keyboard`, `.keyboardRow`, `.key`) in `../app/components/Story.module.css`.
  - Updated `CONNECTIONS` in `../app/components/wordle/ConnectionsGrid.tsx` (`FIRST DATE`: `SOCIAL, DOLO, DRINK, PG`; `LATE NIGHT`: `PASTA, ROADIES, ROMCOM, COOKIES`; `GAMES WE PLAY`: `WORDLE, CONNECTIONS, LINKEDIN, BADDY`; `JUST YOU`: `SMART, FUNNY, KIND, CARING`) with single-line uppercase fitting (`white-space: nowrap`, `9.5px`/`0.01em` on the blue bar).
  - Updated `anyway` rendering in `../app/components/scenes/SceneContent.tsx` + `../app/components/Story.module.css` so `"You’re turning"` renders with no plain-text `"23"` and the green `2` `3` tiles sit directly below it (keeping flip + win-bounce and `story.config.ts` untouched).
  - Removed `data-grade="red"` and global `filter: var(--photo-filter)` on `.media > img` (`filter: none; opacity: 1; mix-blend-mode: normal;`). Confirmed `../app/public/assets/photos/photo-01.jpg` is the unoptimized original from commit `9730345`.
- **Verified:** `npm.cmd run lint`, `npm.cmd run typecheck` (`exit 0`), and `390×844` Playwright capture/checks (`outputs/wordle-v4-changes/changes-strip.jpg`, `ERRORS=0`, `imgFilter: "none"`, `imgOpacity: "1"`, `imgBlend: "normal"`, `blueBar.fits: true`, `blueBar.lines: 1`, `anyway.hasPlain23: false`). Visually inspected all 4 scenes. `next build` skipped per workflow rule.

## 2026-12-19 — Restore `art.py` 13×13 pixel-tile mosaics in `GameIcon` on `theme/wordle`

- **Why:** User preferred the `13×13` pixel-tile grids from `art.py` over the `16×16` outlined sprites.
- **Changed:** Restored the exact `13×13` grids and palette (`W` `#ffffff`, `G` `#538d4e`, `Y` `#a08d2d`, `D` `#3a3a3c`, `L` `#818384`, empty `#1b1b1c`) in `../app/components/wordle/GameIcon.tsx` (`10px` tiles, `2px` gap = `154px`, keeping diagonal `40ms` flip-in reveal), updated `.spriteGrid`/`.spriteTile` in `../app/components/Story.module.css`, and removed unused `../app/config/sprites.ts`.
- **Verified:** `npm.cmd run lint`, `npm.cmd run typecheck` (`exit 0`), and `390×844` Playwright capture of all 5 icon scenes (`outputs/wordle-pixel-icons/icons-strip.jpg`, `ERRORS=0`). `next build` skipped per workflow rule.

## 2026-12-19 — Wordle v3 polish: white-on-yellow, scene-square progress, flips, Connections bars, 16×16 sprites, green `23` & `UNC STATUS`

- **Why:** Apply the user's 7-point Wordle/Connections refinement spec on `theme/wordle` (retire `SceneArt`, enforce `#fff` text on all filled tiles, per-scene progress squares, scene-to-scene flips, shared `24px` left-aligned layout, Wordle `5×4` + Connections `4×4` solved bars, hand-authored `16×16` sprites iterated at `1×`/`3×`, green-only `23` tiles, cardless `UNC STATUS` tiles).
- **Changed:**
  - Deleted retired `../app/components/SceneArt.tsx` and `../app/components/SceneArt.css`.
  - Created `../app/config/sprites.ts` with hand-authored `16×16` string-array maps (`badminton`, `wheelchair`, `pasta`, `dessert`, `trophy`; `W` `#d7dadc`, `X` `--absent`, single accent `G` or `Y` per sprite). Verified visually at `1×` and `3×` (`outputs/sprite-preview/preview.png`) across 3 iterations.
  - Updated `../app/styles/tokens.css` (`--gutter: 24px`, `--tile-empty-border: #3a3a3c`, `--tile-text: #ffffff`, `--text-on-present: #ffffff`), `../app/components/Progress.tsx` (one `10px` square per scene, `4px` gap, wrapping clear of sound button), `../app/components/wordle/GameIcon.tsx` (`16×16` `8px`/`1.5px` grid with diagonal `40ms` flip reveal), `../app/components/wordle/ResultGrid.tsx` (`WORDLE_WORD = "SMILE"` `5×4` `34px` board), `../app/components/wordle/ConnectionsGrid.tsx` (`CONNECTIONS` `4×4` tiles morphing into `#f9df6d`/`#a0c35a`/`#b0c4ef`/`#ba81c5` full-width solved bars), `../app/components/wordle/StatsCard.tsx` (cardless trophy + `"Achievement unlocked"` + `52px` green `UNC` / `STATUS` tile rows + bounce), `../app/components/scenes/SceneContent.tsx`, `../app/components/Story.tsx`, and `../app/components/Story.module.css` (shared `24px` layout, unified `4:5` `300px` photo + non-italic caption, `rotateX` flip-in `550ms` / flip-out `250ms` transitions, green `56px` `23` tiles + 3× bounce, confetti `z-index: 1` behind `.deck`).
- **Verified:** `npm.cmd run lint`, `npm.cmd run typecheck` (`exit 0`), `git diff main -- app/config/story.config.ts` (`0` lines), `outputs/sprite-preview/preview.png`, and `390×844` Playwright capture across 15 scenes (`outputs/wordle-v3-review/sheet-390.jpg`; `ERRORS=0`, `overflow=false`, `darkOnYellow=0`, `progressOverlapsBtn=false`). Visually inspected key scenes. `next build` skipped per workflow rule.

## 2026-12-19 — Replace `GameIcon` SVGs with 13×13 pixel-tile mosaics on `theme/wordle`

- **Why:** Match the exact 13×13 Wordle pixel-tile icon grids (`badminton`, `wheelchair`, `pasta`, `dessert`, `trophy`) supplied by the user.
- **Changed:** Replaced pictogram paths in `../app/components/wordle/GameIcon.tsx` with exact `13×13` SVG rounded-rect grids (`PALETTE`: `W` `#ffffff`, `G` `#538d4e`, `Y` `#a08d2d`, `D` `#3a3a3c`, `L` `#818384`, empty `#1b1b1c`, `px=22`, `gap=3`, `rx=2`, default `size=156`), bumped `trophy` size in `../app/components/wordle/StatsCard.tsx` to `104`, and simplified `.gameIcon` / removed unused `.wheelSpin` rules in `../app/components/Story.module.css`.
- **Verified:** `npm.cmd run lint`, `npm.cmd run typecheck` (`exit 0`), and `390×844` Playwright capture (`outputs/wordle-pixel-icons/icons-strip.jpg`, `ERRORS=0`). Visually inspected all 5 rendered icons (`badminton`, `pasta`, `dessert`, `trophy`, `wheelchair`). `next build` skipped per workflow rule.

## 2026-12-19 — Wordle Total Redesign (v2) on `theme/wordle`

- **Why:** Replace the layered burgundy/Fraunces visual layer completely so every pixel reads as NYT Wordle / NYT Games while preserving all story text verbatim, photos, synchronous Cover audio unlock, scene order, and Chapter 3 silence.
- **Changed:**
  - `../app/styles/tokens.css`, `../app/app/layout.tsx`, `../app/app/globals.css`: Replaced Fraunces and burgundy/cream/ember tokens with true Wordle dark (`#121213`, `#0b0b0c` Ch 3 quiet, `#538d4e`, `#b59f3b`, `#3a3a3c`, `#565758`, `#818384`, `--conn-1..4`) and `Libre_Franklin` (`400`, `500`, `700`, `800`) only.
  - Replaced `../app/components/Progress.tsx` with `Header` + `ChapterPips` (48px header, 4 pips: Ch1 green, Ch2 green, Ch3 gray after leaving Ch 3, Ch4 gold on ending; `showChapterPips` flag) and header sound button.
  - Built Wordle v2 components under `../app/components/wordle/`: `Tile.tsx`, `WordRow.tsx` (with `aria-label` + `.srOnly` verbatim text), `GuessCard.tsx` (pops then submits to `absent`/`correct`/`present`), `QuietProse.tsx`, `KeyPill.tsx`, `PillButton.tsx` (`"Tap to begin"`), `Keyboard.tsx` (decorative 2-row Cover keyboard), `ResultGrid.tsx`, `ConnectionsGrid.tsx`, `StatsCard.tsx`, `GameIcon.tsx` (`112×112` flat tiles + 4px round-capped pictograms for `badminton`, `pasta`, `dessert`, `wheelchair`, `trophy`), and `ChapterPips.tsx`.
  - Updated `../app/components/Story.tsx`, `../app/components/scenes/SceneContent.tsx`, `../app/components/Story.module.css`, and `../app/components/Confetti.tsx`: removed `Grainient` and `Particles` from the rendered story, mapped all 30 scenes per v2 spec (`HI` / `AKANKSHA` Cover, `GuessCard`s, `KeyPill`s, `games` twin `ResultGrid`s + `ConnectionsGrid`, `anyway` `2`/`3` tiles, `achievement` `StatsCard`, `wheelchair` slide + wheel spin, square tile-color confetti, unobstructed `#121213`-text `ending`).
- **Verified:** `npm.cmd run lint`, `npm.cmd run typecheck` (`exit 0`), `git diff main -- app/config/story.config.ts` (`0` lines), Playwright `390×844` and `1280×800` captures across 15 scenes (`outputs/wordle-v2-review/sheet-390.jpg`, `sheet-1280.jpg`; `errors=0`, `totalSections=30`, `inputs=0`, `backdropCanvases=0`, `ch3Wordle=0`, `endWordle=0`, `overflow=false`). Visually inspected both contact sheets and key scenes. `next build` skipped per workflow rule; physical iOS/Android check pending.

## 2026-12-19 — Wordle theme follow-up pass (items 1–11) on `theme/wordle`

- **Why:** Apply Claude's 11 visual review fixes after inspecting the first `theme/wordle` screenshots (type scale/weight, full-width cover board + Enter key, dimmer backdrop/hearts, slit progress line, vertical centering, played-only `games` grids, `red` photo grade, centered `achievement` card, and `60px` `anyway` tiles).
- **Changed:** Updated `../app/styles/tokens.css`, `../app/components/Progress.tsx`, `../app/components/ScrollCue.tsx`, `../app/components/SceneArt.tsx`, `../app/components/Story.tsx`, `../app/components/scenes/SceneContent.tsx`, and `../app/components/Story.module.css`. Ch 3, `apology`, `ending`, all story strings, and synchronous Cover audio unlock left untouched.
- **Verified:** `npm.cmd run lint`, `npm.cmd run typecheck` (`exit 0`), `git diff main -- app/config/story.config.ts` (`0` lines), Playwright `390×844` + `1280×800` screenshots (`outputs/wordle-review-v2/sheet-390.jpg` and `sheet-1280.jpg`, `errors=0`, `inputs=0`, `ch3Wordle=0`, `endWordle=0`, `ch3Franklin=0`, `endFranklin=0`). Visual inspection confirmed all 11 fixes cleanly applied. `next build` skipped per workflow rule; physical iOS/Android check pending.

## 2026-12-19 — Warm Editorial Wordle theme on `theme/wordle` branch

- **Why:** Apply the Warm Editorial Wordle design document on an isolated branch (`theme/wordle`, branched from `main` `ea33adf`) without adding any puzzle gate or altering story prose verbatim.
- **Changed:**
  - `../app/styles/tokens.css`: Added warm Wordle tile tokens (`--tile-absent` `#2b2325`, `--tile-present` `#c9a35f` with `#170d0f` ink, `--tile-correct` `#4f6b3d`, `--sage` `#6f8a52`, `--conn-1..4`), card/border/progress/sound/motion vars, and commented `nyt-dark` fallback.
  - `../app/app/layout.tsx` & `../app/app/globals.css`: Added `Libre_Franklin` (`600`/`700`, `--font-grotesk`) alongside `Fraunces` (`--font-serif`) and added `[data-chapter="3"] .wordle { display: none !important; }` safety net.
  - Created `../app/components/wordle/TileRow.tsx` (`cover`, `digit`, `mini`, `badge` sizes, `showTileLetters` flag, reduced-motion safe) and `../app/components/wordle/ResultGrid.tsx` (`5×6` colour-only result grid + optional `ConnectionsMini`).
  - Updated `../app/components/Progress.tsx` to a 5-segment chapter progress line preserving `default`/`apology`/`light` themes.
  - Updated `../app/components/scenes/SceneContent.tsx`, `../app/components/Story.tsx`, and `../app/components/Story.module.css`: added Cover `5×2` `HELLO` / `SMILE` tile grid (synchronous `audio.unlock()` preserved), `games` twin `5×6` result grids (hers solved in 3, his unsolved in 6), `anyway` `2` `3` gold digit tiles, `achievement` card + 5 ember badge tiles, `.label` (`Libre Franklin`) on dates/labels, `--media-border` outside Ch 3 & `ending`, Ch 3 `.tQuiet` gentle `opsz 48` prose, and tile `pop`/`flip`/`bounce`/`shake` keyframes.
  - Retuned `../app/components/Story.tsx` (`Grainient` `saturation: 0.78`, `grainAmount: 0.044`; `Particles` `particleCount: 160`), `../app/components/SceneArt.css` (`1.75px` stroke width), and `../app/components/Confetti.tsx` (`--crimson`, `--ember`, `--sage`, `--cream`).
- **Verified:** `npm.cmd run lint` and `npm.cmd run typecheck` passed in `../app/` (`exit 0`; no `next build` run per workflow rule). Visual/dev-server review on `theme/wordle` and physical iOS/Android check pending.

## 2026-12-19 — Update `wish` scene copy with travel wish

- **Why:** Incorporate Akanksha's love of travel into the Chapter 4 `wish` slide leading into the `ending` beach photo without using "wanderlust."
- **Changed:** Updated the second line of scene `wish` in `../app/config/story.config.ts` from `"I hope you have a blast and a great year ahead."` to `"I hope you have a blast and I hope this year takes you everywhere you’ve been wanting to go."` (typographic apostrophe `’` matching the deck).
- **Verified:** `npm.cmd run lint` and `npm.cmd run typecheck` passed in `../app/` (`exit 0`; no `next build` run per workflow rule).

## 2026-12-18 — Restore unoptimized pixel-exact `apology-photo` and `photo-02`

- **Why:** User requested the exact original `photo-02` (ending beach photo) and `apology-photo` (couple photo) with zero quality loss.
- **Changed:**
  - Copied `../app/photos-source/apology-photo.jpg` byte-for-byte (`196,509` B, `768×1024`, ICC preserved, no EXIF) to `../app/public/assets/photos/apology-photo.jpg`.
  - Placed `../app/public/assets/photos/photo-02.jpg` (`241,817` B, `1206×1574`, ICC preserved, no EXIF) from `../app/photos-source/photo-02.png` by stripping only the JPEG `APP1`/`APP13` metadata segments with zero DCT/pixel recompression.
  - Updated `../app/scripts/optimize-photos.mjs` so `photo-0[1-6]` and `apology-photo` are excluded from `quality: 86` re-encoding during `prebuild` (`npm run photos`), and synced [ASSETS.md](ASSETS.md) and [ENGINEERING.md](ENGINEERING.md).
- **Verified:** Verified `pixelExact: true` (raw SHA-256 pixel match vs originals), inspected both rendered JPEGs visually, and ran `npm.cmd run photos`, `npm.cmd run lint`, and `npm.cmd run typecheck` (`exit 0`; no `next build` run per workflow rule).

## 2026-12-18 — Restore original unoptimized red-neon portrait as `photo-01`

- **Why:** User uploaded `media_1797533289882_5579a656.jpg` (`1712 × 2000`, `397,416` bytes, no EXIF/XMP) requesting zero optimization or quality loss on `photo-01`.
- **Changed:** Copied byte-for-byte directly to `../app/public/assets/photos/photo-01.jpg` (bypassing `optimize-photos.mjs` resize/JPEG recompression), removed stale `../app/photos-source/photo-01.jpg` so local `prebuild` (`npm run photos`) cannot overwrite it, restored `her-1` `alt` (`"Portrait in warm red neon light"`) and `focal` (`"50% 60%"`) in `../app/config/assets.config.ts`, and synced [ASSETS.md](ASSETS.md).
- **Verified:** Verified exact SHA-256 byte match between uploaded original and `photo-01.jpg` (`True`), and `npm.cmd run lint` + `npm.cmd run typecheck` passed (`exit 0`; no `next build` run per workflow rule).

## 2026-12-18 — Replace `photo-01` portrait on `"portrait"` (`(proof you’re hot)`) scene

- **Why:** User uploaded a new portrait (`media_1797533052548_70607858.jpg`) for the `portrait` (`(proof you’re hot)`) scene.
- **Changed:** Copied into gitignored `../app/photos-source/photo-01.jpg`, regenerated metadata-stripped `../app/public/assets/photos/photo-01.jpg` (`720 × 1280`) via `npm.cmd run photos`, updated `her-1` `alt` and `focal` (`"50% 48%"`) in `../app/config/assets.config.ts`, and synced [ASSETS.md](ASSETS.md).
- **Verified:** `npm.cmd run photos`, `npm.cmd run lint`, and `npm.cmd run typecheck` passed (`exit 0`); inspected processed `photo-01.jpg` visually (no `next build` run per workflow rule).

## 2026-12-18 — Burgundy hollow-heart favicon, Apple icon, and iPhone Now Playing artwork

- **Why:** Replace the flat dark + red-dot tab icon with the deep burgundy gradient + single hollow heart matching the backdrop particles, and supply matching cover artwork for iPhone Lock Screen / Control Center (`MediaSession`).
- **Changed:**
  - Updated `../app/app/icon.svg` with the deep burgundy gradient (`#080506` → `#2c0b15` glow) and a single hollow `#fff5f7` heart ring (`#f6c1cf` aura).
  - Generated matching square PNG artwork (`../app/app/apple-icon.png` `180×180`, `../app/public/assets/cover-art-192.png`, `../app/public/assets/cover-art-512.png`).
  - Wired `navigator.mediaSession.metadata` (`title: "For Akanksha"` + `cover-art-192.png`/`cover-art-512.png`) and synced `play`/`pause` handlers in `../app/hooks/useAudio.ts`.
  - Synced [PROJECT.md](PROJECT.md) and [ASSETS.md](ASSETS.md).
- **Verified:** `npm.cmd run lint` and `npm.cmd run typecheck` passed (`exit 0`), and visually inspected `../app/public/assets/cover-art-512.png` (no `next build` run per workflow rule; physical iPhone Lock Screen / Safari artwork remains manual).

## 2026-12-17 — Replace inline scene SVGs with ember-ink `SceneArt` component

- **Why:** Upgrade the 5 illustration scenes (`badminton`, `pasta`, `dessert`, `trophy`, `wheelchair`) with warmer ember-ink variable-weight SVG art, gold `#D4B483` hairlines, fixed trophy handles, and `0.6`-threshold self-drawing animations matching the editorial typography and heart backdrop.
- **Changed:**
  - Added `../app/components/SceneArt.tsx` (TypeScript + `"use client"`, `useId()` for `badminton` `clipPath`, `IntersectionObserver` at `0.6`, default `size={152}`) and `../app/components/SceneArt.css` (`.sa` scoped styles, `-8px` left margin, `prefers-reduced-motion` support).
  - Extracted `SoundIcon` to `../app/components/SoundIcon.tsx` and updated `../app/components/Story.tsx`.
  - Updated `../app/components/scenes/SceneContent.tsx` to render `<SceneArt scene="..." />` directly for `badminton`, `pasta`, `dessert`, `trophy`, and `wheelchair`.
  - Removed old `../app/components/illustrations/Illustrations.tsx` + `Illustrations.module.css`, unused `data-seen`/`seenIds` draw-on state in `../app/hooks/useScenes.ts` and `Story.tsx`, `CONFIG.ILLUSTRATIONS` in `../app/config/settings.ts`, and unused `--ill-*` tokens in `../app/styles/tokens.css`.
  - Synced [PROJECT.md](PROJECT.md).
- **Verified:** `npm.cmd run lint` and `npm.cmd run typecheck` passed (`exit 0`); live `http://localhost:3000` Playwright check (`SCENEART_VERIFY_OK`, `exit 0`) at `390×844` confirmed 0 active `.sa.on` drawings before scrolling, scroll-triggered draw-on for all 5 scenes, zero text/toggle overlap, and visible gold `#D4B483` hairlines on visual inspection (no `next build` run per workflow rule).

## 2026-12-17 — Hide ending sound toggle until top-right area is tapped

- **Why:** Keep the final beach/sky screen completely unobstructed by default while still letting the user tap the top-right corner to reveal the mute/unmute toggle.
- **Changed:** Updated `../app/components/Story.tsx` (`endingSoundVisible`, `soundHiddenOnEnding`, `handleSoundButtonClick`, `handleDeckScroll`, outside-tap dismiss on `#ending`) and `../app/components/Story.module.css` (`.soundToggle[data-ending-hidden="true"]` transparent/no-blur state + `::before` `14px` expanded hotspot) so on the `ending` scene the sound button stays invisible until tapped in that area, reveals on the first tap without muting, toggles audio on subsequent tap, and hides again if scrolled away or tapped elsewhere.
- **Verified:** `npm.cmd run lint` and `npm.cmd run typecheck` passed (`exit 0`); no `next build` run per workflow rule.

## 2026-12-17 — Record build-deferral workflow rule in context

- **Why:** User instructed not to run `next build` after every change so dev-server testing comes first.
- **Changed:** Recorded the explicit workflow rule in [INDEX.md](INDEX.md) and [ENGINEERING.md](ENGINEERING.md), and synced the hollow heart particle settings in [PROJECT.md](PROJECT.md).
- **Verified:** Documentation edits checked against current `../app/components/ui/Particles.tsx` and `../app/components/Story.tsx` (no `next build` run).

## 2026-12-17 — Switch backdrop particles from sparkles to hollow heart rings

- **Why:** User requested ring-shaped (hollow outline) hearts instead of star sparkles.
- **Changed:** Added `sdHeart` SDF and `'heart'` (`uShape == 4`) hollow ring rendering (`abs(sdHeart(hp) * hs)` outline with contour-hugging halo and `1.15` quad extent) in `../app/components/ui/Particles.tsx`, and configured `shape="heart"`, `particleCount={200}`, `particleBaseSize={240}`, `glow={0.5}`, `twinkle={0.45}`, `opacity={0.78}`, `PARTICLE_COLORS = ["#fff5f7", "#f6c1cf", "#fff1d6"]` in `../app/components/Story.tsx`.
- **Verified:** `npm.cmd run lint` and `npm.cmd run typecheck` ran clean before `next build` (which hit the shared-`.next` lock while dev server was active; build skipped per user request until dev review finishes).

## 2026-12-17 — Switch backdrop particles from sparkles to hollow heart rings

- **Why:** User requested ring-shaped (hollow outline) hearts instead of star sparkles.
- **Changed:** Added `sdHeart` SDF and `'heart'` (`uShape == 4`) hollow ring rendering (`abs(sdHeart(hp) * hs)` outline with contour-hugging halo and `1.15` quad extent) in `../app/components/ui/Particles.tsx`, and configured `shape="heart"`, `particleCount={200}`, `particleBaseSize={240}`, `glow={0.5}`, `twinkle={0.45}`, `opacity={0.78}`, `PARTICLE_COLORS = ["#fff5f7", "#f6c1cf", "#fff1d6"]` in `../app/components/Story.tsx`.
- **Verified:** `npm.cmd run lint` and `npm.cmd run typecheck` ran clean before `next build` (which hit the shared-`.next` lock while dev server was active; build skipped per user request until dev review finishes).

## 2026-12-16 — Update `gem` scene copy in `story.config.ts`

- **Why:** Refine compliment phrasing per user request.
- **Changed:** Updated the second line of scene `gem` in `../app/config/story.config.ts` from `"You’re smart, caring, and funny (more than me), and honestly, hot."` to `"You’re smart, caring, mature and funny (more than me lol), and honestly, hot."`.
- **Verified:** `npm.cmd run lint` and `npm.cmd run typecheck` in `../app/` (`exit 0`).

## 2026-12-16 — Consolidate workspace into root Git repo and push to GitHub (`main`)

- **Why:** Push `app/`, `context/`, `AGENTS.md`, and `Storyboard.code-workspace` together into `https://github.com/praxcrax1/birthday-story.git` (`main`).
- **Changed:** Created root [../.gitignore](../.gitignore) (`outputs/`, `.DS_Store`, `Thumbs.db`), removed nested `../app/.git` and `./.git` so subdirectories are tracked as normal files rather than gitlinks, initialized root Git repository on `main`, updated [INDEX.md](INDEX.md), [HANDOFF.md](HANDOFF.md), [ENGINEERING.md](ENGINEERING.md), and [CHANGES.md](CHANGES.md), and pushed `main` to `origin`.
- **Verified:** Confirmed `git status` and `git ls-files` exclude `outputs/`, `app/node_modules/`, `app/.next/`, `app/out/`, and `app/photos-source/`, with zero `160000` gitlinks before pushing to `origin/main`.

## 2026-12-16 — Disable `devIndicators`, update `review-story.mjs` for Cover gate, and verify deploy build

- **Why:** Hide the Next.js 15 Dev Tools floating `N` badge overlapping the Cover `ScrollCue` (`"Tap to begin"`), adapt Playwright verification to un-gate the Cover before scrolling, and verify the static export (`../app/out/`) is deploy-ready.
- **Changed:** Set `devIndicators: false` in `../app/next.config.mjs` and updated `../app/scripts/review-story.mjs` to click `#cover` (`{ position: { x: 40, y: 120 } }`) after checking Cover silent audio and capturing the Cover screenshot.
- **Verified:** `npm.cmd run lint`, `npm.cmd run typecheck`, clean static `npx.cmd next build` (`Route /` `28 kB`, `First Load JS` `131 kB`), `node scripts/review-story.mjs current` (30 scenes at `390×844` and `1280×800`, 0 errors), Cover-gate / `[data-sound-toggle]` / zero-`requestPermission` Playwright check (`COVER_GATE_OK`), and visual inspection of `outputs/review/current/390-01-cover.png` and `sheet-390.jpg` — all passed (`exit 0`).
- **Git:** Committed on `../app/` `master` as `3b1ebf4` (`Disable devIndicators and update review-story for Cover gate`); `../app/` working tree is clean on `3b1ebf4`.

## 2026-12-16 — Remove device-tilt; gate Cover on first tap & `click`/`keydown` audio unlock

- **Why:** Eliminate iOS motion permission dialogs and guarantee real mobile user-activation before leaving Cover so music fades up smoothly as Scene 2 enters.
- **Changed:**
  - Removed all device-tilt / motion permission code (deleted `../app/lib/tilt.ts`, `deviceMotion` prop, and orientation listeners in `../app/components/ui/Particles.tsx` and `../app/components/Story.tsx`); `Particles.tsx` uses gentle sine/cosine idle drift (`hoverFactor`) on touch/idle and keeps `(hover: hover) and (pointer: fine)` `mouse`-only parallax on desktop.
  - Added Cover gate (`data-gated={gated}` on `.deck`, `.deck[data-gated="true"]` `overflow-y: hidden`) in `../app/components/Story.tsx`, `../app/components/ScrollCue.tsx`, `../app/components/scenes/SceneContent.tsx`, and `../app/components/Story.module.css`: `"Tap to begin"` label beside the chevron (`1.5s` delay), `700ms` chevron nudge on swipe (`>12px`) or wheel while gated, tap/click/`ArrowDown`/`PageDown`/`Space`/`Enter` calls `audio.unlock()` first then un-gates and scrolls smoothly to `table-photo` (`data-sound-toggle` unlocks without advancing Cover).
  - Updated `../app/hooks/useAudio.ts` to unlock strictly inside `click`/`keydown` (plus `touchstart { once: true }` `load()` warm-up) and set `1500ms` Chapter 0 -> 1 fade-up without debounce in `../app/components/Story.tsx`.
  - Updated [PROJECT.md](PROJECT.md), [INDEX.md](INDEX.md), [HANDOFF.md](HANDOFF.md), and [ENGINEERING.md](ENGINEERING.md).
- **Verified:** `npm.cmd run lint` and `npm.cmd run typecheck` passed (`exit 0`); static build, final screenshots, and real iPhone/Android device checks deferred until user confirms final build.
- **Git:** Committed on `master` in `../app/` (`e20ce29`) and `./`.

## 2026-12-16 — Claude-guided silent-gain audio unlock, `"Tap for sound"` hint, & gravity-vector `lib/tilt.ts`

- **Why:** Fix two root bugs on Cover (`level.current === 0` discarding first-tap audio unlocks and suspended `AudioContext` reporting playing), add a quiet fallback sound hint when swiping past Cover, replace raw Euler `beta`/`gamma` tilt with gimbal-free gravity-vector roll/pitch, and block mobile touch/compatibility-mouse jitter on particles.
- **Changed:**
  - `../app/hooks/useAudio.ts`, `../app/components/Story.tsx`, `../app/components/Story.module.css`: Replaced `useAudio` with silent `gain = 0` Web Audio unlock in synchronous `click`/`keydown` (plus `(hover: hover) and (pointer: fine)` scroll), `navigator.audioSession.type = "playback"`, `touchstart` `load()` warming, chapter gain-only `linearRampToValueAtTime`, explicit `[data-sound-toggle]` handling, and a 1.2s-delayed `"Tap for sound"` hint + 1.6s toggle ring pulse (auto-hidden after unlock, 5s, or Chapter 3).
  - `../app/lib/tilt.ts`, `../app/components/ui/Particles.tsx`, `../app/components/Story.tsx`: Derived portrait roll/pitch from the 3D gravity vector (`±25°` full range, ~6s slow recentering), shared first-tap `requestTilt()` right after `audio.unlock()`, gated pointer listeners strictly to `(hover: hover) and (pointer: fine)` (`pointerType === "mouse"`, cleared on `pointerleave`/`pointercancel`/`blur`), added `rotX`/`rotY` 3D rotation parallax (`2.2×` on touch viewports) + gentle idle sine/cosine fallback when denied/idle, and paused tilt cleanly when backgrounded or paused.
  - Updated [PROJECT.md](PROJECT.md), [INDEX.md](INDEX.md), [HANDOFF.md](HANDOFF.md), and [ENGINEERING.md](ENGINEERING.md).
- **Verified:** `npm.cmd run lint` and `npm.cmd run typecheck` passed (`exit 0`); final `next build`, screenshot pass, and physical-device verification deferred until user finishes live testing.
- **Git:** `../app/` and `./` changes left uncommitted per [MAINTENANCE.md](MAINTENANCE.md).

## 2026-12-16 — Disable `Particles` touch/click waves and add `deviceorientation` tilt parallax

- **Why:** User requested removing the click/touch ripple wave on particles and using phone motion/tilt to animate particle parallax dynamically instead.
- **Changed:** Added `deviceMotion` prop to `../app/components/ui/Particles.tsx` (ignores `touch` pointer moves/presses, listens to `deviceorientation` normalized against initial holding angle `±30°`, and requests iOS `DeviceOrientationEvent.requestPermission()` once on tap when required); passed `clickBurst={false}` and `deviceMotion` in `../app/components/Story.tsx`. Updated [PROJECT.md](PROJECT.md), [INDEX.md](INDEX.md), [HANDOFF.md](HANDOFF.md), and [ENGINEERING.md](ENGINEERING.md).
- **Verified:** `npm.cmd run lint`, `npm.cmd run typecheck`, and `npx.cmd next build` (`Route /` `28 kB`, `First Load JS` `131 kB`) passed (`exit 0`); live phone gyroscope behavior (`deviceorientation`) and final screenshots remain to be verified by the user / at end of session.
- **Git:** `../app/` and `./` changes left uncommitted per [MAINTENANCE.md](MAINTENANCE.md).

## 2026-12-16 — Mobile audio preload, `touchend` race fix, and `data-blocked` pulse

- **Why:** Scrolling down from Cover on mobile could leave audio blocked without starting cleanly on `touchend` or hinting that a tap is needed if the browser rejects scroll-autoplay.
- **Changed:**
  - Preloaded `<audio src={manifest.audio}>` at mount in `../app/components/Story.tsx` (instead of assigning `src` lazily inside `scroll`), and primed in `onTouchStart`.
  - Fixed `../app/hooks/useAudio.ts` so `onScroll` does not lock out `touchend`/`pointerup` (`playing.current` now only flips after `play()` resolves, and `starting.current` shields in-flight activation from being canceled by momentum scroll frames), and exposed `needsTap` (`data-blocked="true"` ember border pulse in `../app/components/Story.module.css`).
  - Updated [PROJECT.md](PROJECT.md), [INDEX.md](INDEX.md), [HANDOFF.md](HANDOFF.md), and [ENGINEERING.md](ENGINEERING.md).
- **Verified:** `npm.cmd run lint`, `npm.cmd run typecheck`, `npx.cmd next build` (`Route /` `28 kB`, `First Load JS` `131 kB`), Playwright `check-audio.mjs` (preloaded src on Cover, simulated `NotAllowedError` -> `data-blocked="true"`, tap unlock, mute pause after fade, unmute resume), and `node scripts/review-story.mjs current` across all 30 scenes at `390×844` and `1280×800` (`exit 0`).
- **Git:** `../app/` and `./` changes left uncommitted per [MAINTENANCE.md](MAINTENANCE.md).

## 2026-12-16 — Merge `backdrop/particles` into `master` & apply React Bits `Particles` sparkle preset (`230397b`)

- **Why:** User selected `backdrop/particles` over `backdrop/galaxy`, requested merging it into `master`, and supplied the React Bits `<Particles />` sparkle preset (`#ffffff`, `#d8e4ff`, `#fff1d6`, `420` count, `glow: 0.9`, `twinkle: 0.7`, `hoverEffect: "parallax"`).
- **Changed:** Merged `backdrop/particles` (`f94c074` in `../app/`, `fd3da52` in `./`) into `master` and updated `<Particles />` props in `../app/components/Story.tsx` to `particleColors={["#ffffff","#d8e4ff","#fff1d6"]}`, `particleCount={420}`, `particleSpread={10}`, `speed={0.1}`, `particleBaseSize={120}`, `glow={0.9}`, `twinkle={0.7}`, `moveParticlesOnHover`, `hoverEffect="parallax"`, `shape="sparkle"`, `intro={false}`, `pixelRatio={1}`, `paused={flatBackdrop || ending}`. Updated [PROJECT.md](PROJECT.md), [INDEX.md](INDEX.md), [HANDOFF.md](HANDOFF.md), and [ENGINEERING.md](ENGINEERING.md).
- **Verified:** `npm.cmd run lint`, `npm.cmd run typecheck`, `npx.cmd next build` (`Route /` `27.8 kB`, `First Load JS` `131 kB`), Playwright `check-particles.mjs` (`cover`/`choices`/`sorry-a`/`apology`, zero errors), and `node scripts/review-story.mjs current` across all 30 scenes at `390×844` and `1280×800` (`exit 0`). Visually inspected `cover-390.png`, `choices-390.png`, `sorry-390.png`, `apology-390.png`, and [sheet-390.jpg](file:///c:/Users/praxc/OneDrive/Desktop/Her%20birthday/outputs/review/current/sheet-390.jpg).
- **Git:** Committed on `master` in `../app/` (`230397b`) and `./`.

## 2026-12-16 — Restore backdrop effects on `apology` scene (`backdrop/particles`)

- **Why:** User requested bringing backdrop effects back on during `"Whatever happens, I’m grateful for what we had."` (`apology`) across both experiment branches.
- **Changed:** Split `flatBackdrop = quiet && active.kind !== "apology"` in `../app/components/Story.tsx` so `.quietBackdrop` lifts to reveal `Grainient` + `Particles` and `paused` resumes on `apology`, while keeping Chapter 3 silent audio, hidden sound toggle, and dimmed progress bar intact. Updated [PROJECT.md](PROJECT.md), [INDEX.md](INDEX.md), [HANDOFF.md](HANDOFF.md), and [ENGINEERING.md](ENGINEERING.md).
- **Verified:** `npm.cmd run lint`, `npm.cmd run typecheck`, `npx.cmd next build` (`Route /` `27.9 kB`, `First Load JS` `131 kB`), and Playwright `check-particles.mjs` (`apology-390.png` shows stars + burgundy glow over couple photo, zero errors).
- **Git:** Committed on branch `backdrop/particles` in `../app/` (`f94c074`) and `./`.

## 2026-12-16 — React Bits `Particles` star overlay over `Grainient` backdrop

- **Why:** User wanted gentle animated starlight over the dark wine gradient so the backdrop feels alive rather than static.
- **Changed:**
  - Installed React Bits `@react-bits/Particles-TS-TW` into `../app/components/ui/Particles.tsx`.
  - Layered `<Particles>` inside `.backdropLayer` over `<Grainient>` in `../app/components/Story.tsx` (`shape="sparkle"`, `150` warm `#ede4d3`/`#d4b483`/`#f6eedd` stars, `particleSpread={6}` tuned for portrait mobile FOV, `particleBaseSize={165}`, gentle upward drift `0.4`, `twinkle={0.65}`, `opacity={0.88}`, `pixelRatio={1}`, `paused={quiet || ending}`, disabled under reduced motion), keeping original `Grainient` settings (`speed={0.18}`, `flow={0.42}`, `softness={1.1}`, `silk={0.22}`).
  - Updated `../app/CREDITS.md`, [PROJECT.md](PROJECT.md), [INDEX.md](INDEX.md), [HANDOFF.md](HANDOFF.md), and [ENGINEERING.md](ENGINEERING.md).
- **Verified:** `npm.cmd run lint`, `npm.cmd run typecheck`, `npx.cmd next build` (`Route /` `27.9 kB`, `First Load JS` `131 kB`), and Playwright `check-particles.mjs` (`2` WebGL canvases on Cover, flat `#090606` preserved in Chapter 3, zero console/page errors) passed (`exit 0`).
- **Git:** Committed on branch `backdrop/particles` in `../app/` (`f38c64a`, branched from `master` `c77f75c`) and `./`.

## 2026-12-16 — Second rom-com film still (`tv-2`, 30 scenes)

- **Why:** User uploaded a second movie still (*To All the Boys I've Loved Before*) to place right after the `tv` movie rec slide with `"This one too. Gotta finish watching part 2 and 3."`.
- **Changed:**
  - Copied `media_1797411114606_708a6838.webp` to `../app/photos-source/rom-com-still-2.webp`, extended `../app/scripts/optimize-photos.mjs` to encode `../app/public/assets/stills/rom-com-still-2.jpg` (`1024×716`, stripped EXIF/XMP/IPTC/ICC), and wired `still2` (`focal: "50% 35%"`) across `../app/config/assets.config.ts`, `../app/app/page.tsx`, and `../app/components/scenes/SceneContent.tsx`.
  - Added scene `tv-2` (`kind: "film"`, `still: "still2"`) immediately after `tv` in `../app/config/story.config.ts` (bringing deck total to 30 scenes).
  - Updated [ASSETS.md](ASSETS.md), [PROJECT.md](PROJECT.md), [INDEX.md](INDEX.md), [HANDOFF.md](HANDOFF.md), and [ENGINEERING.md](ENGINEERING.md).
- **Verified:** `npm.cmd run photos` (`Prepared stills/rom-com-still-2.jpg (1024 × 716)`), `npm.cmd run lint`, `npm.cmd run typecheck`, `npx.cmd next build` (`Route /` `27.6 kB`, `First Load JS` `131 kB`), `375×667` zero-overflow check (`scrollHeight === 667` across `gem`..`tv-b` including `tv-2`), and `node scripts/review-story.mjs current` across all 30 scenes at `390×844` and `1280×800` (`exit 0`). Visually inspected [390-15-tv-2.png](file:///c:/Users/praxc/OneDrive/Desktop/Her%20birthday/outputs/review/current/390-15-tv-2.png) and `outputs/review/current/sheet-390.jpg`.
- **Git:** Committed in `../app/` (`c77f75c`) and `./`.

## 2026-12-16 — Chapter 2 copy refinement (`gem`..`tv-b`)

- **Why:** User refined Chapter 2 wording to sound more personal and natural (`gem`, `choices`, `games`, `badminton`, `pasta`, `pasta-b`, `tv`, `tv-b`).
- **Changed:** Updated text entries for `gem`, `choices`, `games`, `badminton`, `pasta`, `pasta-b`, `tv`, and `tv-b` in `../app/config/story.config.ts`, preserving typographic apostrophes (`’`) and all 29 scenes.
- **Verified:** `npm.cmd run lint`, `npm.cmd run typecheck`, `npx.cmd next build` (`Route /` `27.5 kB`, `First Load JS` `130 kB`), Playwright `375×667` zero-overflow check (`scrollHeight === 667` across all 8 edited scenes), and `node scripts/review-story.mjs current` across all 29 scenes at `390×844` and `1280×800` (`exit 0`). Visually inspected `390-14-tv.png`, `390-10-games.png`, and `outputs/review/current/sheet-390.jpg`.
- **Git:** Committed in `../app/` (`c77f75c`) and `./` alongside `tv-2`.

## 2026-12-16 — Revisions 3, 5 & 6: Cover composition, beckoning ScrollCue, top Progress bar, and Achievement trophy confetti

- **Why:** User requested Revision 5 (title-page Cover sizing at `46%` vertical center and unified Achievement group with trophy-cup confetti bursts), Revision 3 (global top `2px` active-scene `Progress` bar with default/apology/light themes), and Revision 6 (beckoning cream `28×28` chevron `ScrollCue` replacing earlier line/arrow cues, tapping to advance + unlock audio, dismissing permanently after leaving cover).
- **Changed:**
  - Cover & `ScrollCue`: added `../app/components/ScrollCue.tsx`, `useAudio().unlock`, and `useScenes().leftCover`; updated `../app/components/scenes/SceneContent.tsx`, `../app/components/Story.tsx`, and `../app/components/Story.module.css` (`clamp(56px,17.5vw,68px)` `.coverTitle`, `16px` subtitle gap, `calc(var(--safe-bottom) + 64px + 8svh)` bottom padding, `1.5s`-delayed `beckon` chevron loop, tap scroll + `/assets/audio/earrings.mp3` unlock, `400ms` permanent fade-out, static `.7` under reduced motion).
  - Top progress bar: added `../app/components/Progress.tsx` (`data-theme="default"|"apology"|"light"`, `data-hidden` on cover, `max-width: 540px`, `top: env(safe-area-inset-top, 0px)` above `.deck` at `z-index: 20`) driven by `activeIndex` in `../app/components/Story.tsx`; removed unused `../app/hooks/useScrollProgress.ts`.
  - Achievement & confetti: updated `../app/components/Confetti.tsx`, `../app/components/illustrations/Illustrations.module.css`, `../app/components/Story.tsx`, and `../app/components/Story.module.css` (`18px`/`8px` group spacing, `900ms` trophy draw -> `1050ms` label -> `1200ms` `UNC STATUS` + two `120ms`-spaced crimson/ember/cream bursts originating from `#achievement svg` cup, `2.8s` fall with bottom fade behind `.deck` at `z-index: 1`).
  - Updated [PROJECT.md](PROJECT.md), [ENGINEERING.md](ENGINEERING.md), [HANDOFF.md](HANDOFF.md), and [INDEX.md](INDEX.md).
- **Verified:** `npm.cmd run lint`, `npm.cmd run typecheck`, `npx.cmd next build` (`Route /` `27.5 kB`, `First Load JS` `130 kB`), `node scripts/review-story.mjs current` across all 29 scenes at `390×844` and `1280×800` (`exit 0`), and Playwright checks confirming Cover (`68px`, `16px` gap, `46.00%` center), `ScrollCue` (`1.5s` delay, tap -> `#table-photo` + `audioPaused: false`, permanent dismiss on return, reduced-motion static), `Progress` themes/widths (`540px` desktop), and Achievement `1200ms` cup confetti layer (`zIndex: 1` behind `.deck` `2`). Visually inspected `cover-390.png`, `ending-390.png`, and `outputs/review/current/sheet-390.jpg`.
- **Git:** Committed `../app/` (`7180d93`) and `./`.

## 2026-12-16 — Copy Deck v2 (29 scenes), cyber-hub-social booth photo, high-res photo-01 + caption, star chart removed

- **Why:** User supplied Copy Deck v2, new `1024×682` `cyber-hub-social.jpg` booth photo, higher-resolution `876×1024` `photo-01.jpg`, requested adding `(proof you’re hot)` under `portrait`, removing the star-chart scene/assets, and removing `+` sparkles from `Trophy`.
- **Changed:**
  - Updated `../app/config/story.config.ts` with all 29 scenes verbatim (added `drinks` and `clicked`; replaced `map` with `table-photo`; removed `sky`; kept `"Anyway..."` and typographic apostrophes).
  - Removed `sky` scene/component/asset (`star-sky-3pm.png`/`.webp`) and `map` handler (`MapPin` / `.mapMedia` / `.skyMedia`) from `../app/app/page.tsx`, `../app/components/scenes/SceneContent.tsx`, `../app/components/Story.module.css`, `../app/styles/tokens.css`, and `../app/scripts/optimize-photos.mjs`.
  - Added `cyber-hub-social.jpg` (`1024×682`, `1:1` crop, `focal: "100% 60%"`), updated `photo-01.jpg` (`876×1024`, `focal: "50% 60%"`, `caption: "(proof you’re hot)"`) in `../app/config/assets.config.ts` and `../app/photos-source/`.
  - Removed `+` sparkle paths from `Trophy` in `../app/components/illustrations/Illustrations.tsx` while keeping the crimson star.
  - Refreshed `../outputs/claude-share/` (3 composite JPEGs) and updated [ASSETS.md](ASSETS.md), [PROJECT.md](PROJECT.md), [ENGINEERING.md](ENGINEERING.md), [HANDOFF.md](HANDOFF.md), and [INDEX.md](INDEX.md).
- **Verified:** `npm.cmd run lint`, `npm.cmd run typecheck`, `npm.cmd run photos`, `npx.cmd next build` (`Route /` `26.7 kB`, `First Load JS` `130 kB`), `node scripts/review-story.mjs current` across all 29 scenes at `390×844` and `1280×800` (`exit 0`), and `375×667` fit checks (`overflows: []`; `games` and `pasta` both `667/667` at `23px`), dynamic progress bar (`scaleX(0.0357143)` at scene 1), and audio/quiet-toggle triggers (`quiet-in` hidden, `anyway` restored) passed. Visually inspected `sheet-390.jpg`, `390-02-table-photo.png`, `390-08-portrait.png`, `390-26-achievement.png`, `375-games.png`, and `375-pasta.png`.
- **Git:** Committed in `../app/` (`4fc74f6`) and `./`.

## 2026-12-16 — Revision 2: vertical centering, full-bleed sky Ending (no cake/fade), and Cover arrow cue

- **Why:** User requested vertically centering all story blocks slightly above true center, rebuilding Ending as a full-screen beach photo with `#2B0E14` sky text (then removing the cake and bottom dark gradient), switching the Ending sound toggle to a dark theme on mobile, and replacing the Cover's vertical golden line with a small indicative arrow.
- **Changed:**
  - Updated `.scene` in `../app/components/Story.module.css` to `justify-content: center` with `calc(var(--safe-top) + 64px)` top padding and `calc(var(--safe-bottom) + 64px + 5svh)` bottom padding, and capped `.media` / `.media > img` (`52svh`) and `.skyMedia` (`46svh`) so media + caption stay inside `375×667`.
  - Rebuilt Ending in `../app/components/Story.tsx`, `../app/components/scenes/SceneContent.tsx`, `../app/components/Story.module.css`, and `../app/scripts/review-story.mjs` (`photo-02.jpg` `1206×1574` full-bleed `object-position: 50% 0%`, subtle top cream sky scrim, `#2B0E14` `.endText` with soft cream text-shadow, `800ms`/`300ms`/`500ms` fade choreography, dark-themed `.soundToggle[data-theme="light-photo"]` scoped to `<600px` mobile viewports, and removed cake + bottom dark fade).
  - Replaced Cover's `1px × 40px` vertical line with an indicative `18px` downward SVG arrow (`nudgeDown` animation) in `../app/components/scenes/SceneContent.tsx` and `../app/components/Story.module.css`.
  - Refreshed `../outputs/claude-share/` (3 composite JPEGs).
- **Verified:** `npm.cmd run lint`, `npm.cmd run typecheck`, `npm.cmd run build` (`Route /` `27.2 kB`, `First Load JS` `130 kB`), `node scripts/review-story.mjs current` across all 28 scenes at `390×844` and `1280×800` (`exit 0`), and Playwright `375×667` zero-overflow + `data-theme="light-photo"` checks passed. Visually inspected `390-01-cover.png`, `390-28-ending.png`, `1280-28-ending.png`, and `375-ending.png`.
- **Git:** Committed `../app/` as `459a4da` (`Mobile polish, Grainient backdrop, Fraunces typography, snap deck, and sky ending`) and `./` on `master` per user request.

## 2026-12-16 — Single-container mandatory snap deck, gated active reveals, unified 4/5 photos, and rebuilt Ending

- **Why:** Tall document-scrolled scenes allowed upcoming scene content to peek below the active view, and Ending needed the photo flush to the top and sides with text below the subject.
- **Changed:**
  - Replaced document scroll with a single `.deck` snap container (`height: 100svh; height: 100dvh; overflow-y: auto; scroll-snap-type: y mandatory; overscroll-behavior: contain`) in `../app/components/Story.tsx` and `../app/components/Story.module.css`; set every `.scene` to `height: 100svh; height: 100dvh; scroll-snap-align: start; scroll-snap-stop: always; overflow: hidden;` (`16svh` bottom anchor).
  - Updated `../app/hooks/useScenes.ts` (`{ root: deckEl, threshold: [0, 0.25, 0.6, 0.85, 1] }`), `../app/hooks/useScrollProgress.ts` (`deckEl` scroll + 1px 15% cream progress bar), and `../app/hooks/useAudio.ts` (`deckEl` scroll/wheel/touch listeners) so content reveals only when `intersectionRatio >= 0.6` (`450ms` opacity fade + `120ms`/`240ms` child stagger), while `data-seen="true"` triggers one-shot SVG draw-on in `../app/components/illustrations/Illustrations.module.css`.
  - Unified all in-scene photos/map/still to `aspect-ratio: 4/5`, `border-radius: 2px`, `saturate(.9) contrast(1.02)`, and `box-shadow: none` in `../app/styles/tokens.css` and `../app/components/Story.module.css`.
  - Rebuilt Ending in `../app/components/scenes/SceneContent.tsx` and `Story.module.css` (`justify-content: flex-start`, flexing `.endPhoto` touching top and side edges with `object-position: 50% 38%` and bottom `72px` mask fade, followed by `.endTitle` `+200ms`, `.endSign` `+400ms`, and `88px` `.endCake` with flame `+1000ms`), and restored soft looping opacity pulse on Cover's `1px × 40px` ember scroll cue.
- **Verified:** `npm.cmd run lint`, `npm.cmd run typecheck`, `npm.cmd run build` (`Route /` `27.1 kB`, `First Load JS` `130 kB`), `node scripts/review-story.mjs current` across all 28 scenes at `390×844` and `1280×800` (`exit 0`, 0 errors), and Playwright `375×667` zero-overflow + mid-drag (`50%`) gating assertions passed. Visually inspected `sheet-390.jpg`, `390-28-ending.png`, `375-ending.png`, `1280-28-ending.png`, `390-13-tv.png`, and `390-22-apology.png`. Physical iOS Safari / Android Chrome `scroll-snap-stop` and touch drag feel remain open.
- **Git:** Committed `../app/` as `459a4da` (`Mobile polish, Grainient backdrop, Fraunces typography, snap deck, and sky ending`) and `./` on `master` per user request.

## 2026-12-16 — Unify typography, left-aligned bottom-anchored layout, .media framing, and Ending hero

- **Why:** Follow-up architectural refactor to eliminate mixed type voices, centered/left-aligned inconsistency, mixed card/arch/circle frames, and generic tells while preserving all copy, scene order, audio, Grainient backdrop, quiet chapter, confetti, and SVG geometry.
- **Changed:**
  - Pinned variable `Fraunces` globally on `body` (`font-weight: 320`, `font-variation-settings: "opsz" 72, "SOFT" 0, "WONK" 0`, `font-optical-sizing: none`) in `../app/app/globals.css` and `../app/styles/tokens.css`, and replaced all ad-hoc typography with strictly `.tDisplay`, `.tBody`, and `.tQuiet` in `../app/components/Story.module.css` (removing all italics, uppercase transforms, positive tracking, ember/crimson/gradient text, and hover rules in `../app/components/ui/button.tsx`).
  - Split long prose scenes (`pg`, `pasta-b`, `tv-b`) in `../app/config/story.config.ts` (now **28 scenes**, 27 without memory portrait) and switched `"Achievement unlocked"` to sentence case.
  - Unified `.scene` in `../app/components/Story.module.css` and `../app/components/scenes/SceneContent.tsx` to left-aligned, bottom-anchored `flex-end` (`100svh`, `18svh` bottom offset, `22px` vertical stack gap), applied `.media` (`2px` radius, `4/5` aspect ratio) to photos/map/still, rendered the star chart uncropped (`mix-blend-mode: screen`) free on the backdrop, stripped the bordered Achievement card and Cover hairline/label (`1px × 40px` ember scroll line draws down once), replaced the Ending arch with full-bleed masked `.heroPhoto` (`1/1.1`, `max-height: 46dvh`) overlapped `-40px` by the upright ending title, and simplified scene reveals to a single `500ms` fade.
  - Normalized all standalone illustrations (`120px`, left-aligned, non-looping draw-on except cake flame flicker) in `../app/components/illustrations/Illustrations.module.css` and `Illustrations.tsx`; regenerated `../outputs/claude-share/` (3 composite JPEGs totaling `868 KB`).
- **Verified:** `npm.cmd run lint`, `npm.cmd run typecheck`, `npm.cmd run build` (`Route /` `27.1 kB`, `First Load JS` `130 kB`), `node scripts/review-story.mjs current` across all 28 scenes at `390×844` and `1280×800` (`exit 0`, 0 errors), and CSS grep audit confirming only `.tDisplay`/`.tBody`/`.tQuiet` exist. Visually inspected `sheet-390.jpg` and individual mobile PNGs (`cover`, `sky`, `achievement`, `ending`).
- **Git:** Committed `../app/` as `459a4da` (`Mobile polish, Grainient backdrop, Fraunces typography, snap deck, and sky ending`) and `./` on `master` per user request.

## 2026-12-16 — Variable Fraunces typography, editorial Cover/Achievement/Ending layouts, and 7 bespoke SVG illustrations

- **Why:** User disliked Newsreader and generic 24×24 icons, requested applying Claude's design spec (single variable `Fraunces` font, poster-style cover, framed Achievement certificate card, arch-framed Ending portrait, and 7 bespoke `120×120` SVGs), and asked for current screenshots.
- **Changed:**
  - Switched `../app/app/layout.tsx`, `../app/styles/tokens.css`, and `../app/app/globals.css` to variable `Fraunces` (`axes: ["opsz", "SOFT", "WONK"]`, normal + italic) with optical-size presets for cover, punchy short lines, 4–5 line paragraphs, ember metadata/labels, gradient `UNC STATUS`, and ending signoff.
  - Updated `../app/components/scenes/SceneContent.tsx` and `../app/components/Story.module.css`: bottom-weighted left-aligned cover (`Hi` / italic ember `Akanksha,`, ember hairline, subtitle, vertical `SCROLL` hairline, circular frosted sound button); double-bordered Achievement certificate card (`achCard`) with `confetti` moved behind `.story` (`z-index: 1` vs `2`) and single-line hairline-flanked `Achievement Unlocked`; arch-framed Ending portrait (`border-radius: 126px 126px 20px 20px`) above `Happy birthday,` / italic ember `Akanksha.`, `Peace out. xoxo`, and `Cake`.
  - Replaced icon-library SVGs in `../app/components/illustrations/Illustrations.tsx` and `Illustrations.module.css` with all 7 bespoke `viewBox="0 0 120 120"` drawings (`Badminton`, `Pasta` bowl with spoon, `Dessert`, `Trophy`, `Wheelchair` with crimson bow, `Cake` with flickering flame, `MapPin` with ground ripples) at `104px` (`--pin-size: 62px`) with JS-assigned `pathLength="1"`/`--i` draw-on animations. Updated `../app/CREDITS.md`.
  - Updated `../app/scripts/review-story.mjs` to run `390×844` and `1280×800` sequentially (avoiding headless WebGL2 SwiftShader contention) and packaged fresh 25-scene screenshots into `../outputs/claude-design-review.zip` (`26.48 MB`).
- **Verified:** `npm.cmd run lint`, `npm.cmd run typecheck`, `npm.cmd run build` (`Route /` `27.7 kB`, `First Load JS` `131 kB`), and `node scripts/review-story.mjs current` passed across all 25 scenes at `390×844` and `1280×800` with 0 errors. Visually inspected `sheet-390.jpg` and individual PNGs (`cover`, `map`, `first-date`, `badminton`, `pasta`, `dessert`, `achievement`, `wheelchair`, `ending`). Physical mobile device testing remains open.
- **Git:** Committed `../app/` as `459a4da` (`Mobile polish, Grainient backdrop, Fraunces typography, snap deck, and sky ending`) and `./` on `master` per user request.

## 2026-12-16 — Mobile polish: Grainient backdrop, split first date, Web Audio fade, ending height, cover greeting, and icon illustrations

- **Why:** User reported mobile background shifting on scroll, overloaded first-date slide before the stars, missing music fade into the apology chapter on mobile, off-center/stuck ending on mobile, bland cover, scoreboard box under badminton, missing pasta bowl with spoon, clunky custom illustrations, and inconsistent fonts.
- **Changed:**
  - Replaced `../app/components/ui/Silk.tsx` with React Bits `Grainient` (`@react-bits/Grainient-TS-TW`) at `../app/components/ui/Grainient.tsx` (linear espresso-burgundy ramp, `interactive={false}`, `clickSwirl={false}`, guarded `ResizeObserver`), and anchored `.backdrop` in `../app/components/Story.module.css` to `height: 100lvh` without drift animation.
  - Split `map` and `first-date` (`"I was sick that day..."`) into separate slides before `sky` and updated the cover copy (`"Hi Akanksha,"` + `"Made a little something for you on your special day. Hope you like it!"`) in `../app/config/story.config.ts` and `../app/components/scenes/SceneContent.tsx` (now 25 scenes).
  - Updated `../app/hooks/useAudio.ts` to lazily route `<audio>` through `AudioContext` + `MediaElementAudioSourceNode` + `GainNode` on user gesture so volume ramps (`0.35 -> 0 -> 0.25`) work on mobile browsers (including iOS Safari where `HTMLAudioElement.volume` is read-only), keeping silent `gain = 0` during Chapter 3 quiet transition.
  - Removed `overscroll-behavior-y: none` in `../app/app/globals.css` and updated `.scene[data-kind="ending"]` to `min-height: 100dvh` with centered flex layout and `36dvh` closing photo sizing in `../app/components/Story.module.css`.
  - Updated fonts in `../app/app/layout.tsx`, `../app/styles/tokens.css`, and `../app/components/Story.module.css` to `Newsreader` + `Plus_Jakarta_Sans`; replaced custom SVG illustrations in `../app/components/illustrations/Illustrations.tsx` and `Illustrations.module.css` with uniform-stroke 24×24 icons from Lucide, Tabler, and Hugeicons (`54px` max height). Updated `../app/CREDITS.md`.
- **Verified:** `npm.cmd run lint`, `npm.cmd run typecheck`, `npm.cmd run build` (`Route /` `26.5 kB`, `First Load JS` `129 kB`), and `node scripts/review-story.mjs current` against `app/out/` passed across all 25 scenes at `390×844` and `1280×800`. Physical mobile device audio fade/scroll and updated Lighthouse recheck remain open; font/asset redesign awaiting user direction via Claude prompt.
- **Git:** Committed `../app/` as `459a4da` (`Mobile polish, Grainient backdrop, Fraunces typography, snap deck, and sky ending`) and `./` on `master` per user request.

## 2026-12-16 — Replace apology photo with evening string-lights couple photo

- **Why:** User uploaded a preferred couple photo for the Chapter 3 `apology` scene.
- **Changed:** Replaced `../app/photos-source/apology-photo.jpg` (`196,509 B`), ran `npm.cmd run photos` (`optimize-photos.mjs`) to regenerate metadata-stripped `../app/public/assets/photos/apology-photo.jpg` (`768×1024`, `161,336 B`), and updated `us-1` `alt` and `focal` (`"50% 62%"`) in `../app/config/assets.config.ts`. Updated [ASSETS.md](ASSETS.md).
- **Verified:** `npm.cmd run photos`, `npm.cmd run lint`, and `npm.cmd run typecheck` passed (`exit 0`); visually inspected rendered `#apology` scene at `390×844` against `http://localhost:3000`.
- **Git:** `../app/` (`public/assets/photos/apology-photo.jpg`, `config/assets.config.ts`) and `./` updates left uncommitted.

## 2026-12-16 — Use story serif for date label and unbox achievement scene

- **Why:** User requested switching `"20/02/2025"` and `"Achievement Unlocked"` / `"UNC STATUS"` to the default story serif font and removing the card/box framing from the achievement scene.
- **Changed:** Switched `.label` in `../app/components/Story.module.css` to italic `--font-serif` (`--fs-story-sm`, dimmed cream, no uppercase tracking; kept `.soundToggle` on `--font-sans`) and used `oldstyle-nums` on `.mapScene .label`; removed the card box, circular medal badge, and `drop` animation override from `.achievement` in `../app/components/Story.module.css` and `../app/components/scenes/SceneContent.tsx` (rendering full unboxed `<Art name="trophy" />` above italic serif `"Achievement Unlocked"` and `"UNC STATUS"`). Updated [PROJECT.md](PROJECT.md).
- **Verified:** `npm.cmd run lint` and `npm.cmd run typecheck` passed (`exit 0`); visually inspected rendered `390×844` Chromium screenshots of `#map` and `#achievement` against `http://localhost:3000`. `npm.cmd run build` and `node scripts/review-story.mjs current` remain `NEEDS RECHECK` with `next dev` stopped.
- **Git:** Committed `../app/` as `4f70762` (`Auto-play music on scroll, use story serif labels, unbox achievement`) and committed `./` on `master` per user request.

## 2026-12-16 — Start music on scroll down and shorten initial fade-in

- **Why:** User requested music to play as soon as they scroll down instead of having to manually start it, and reported a slow initial ramp after scroll/click.
- **Changed:** Updated `../app/hooks/useAudio.ts` to auto-start audio on downward `scroll`/`wheel`/`touchmove`, handle browser `NotAllowedError` autoplay blocks without failing/hiding the toggle (retrying on `touchend`/`pointerdown`/`click`/`keydown` outside buttons, setting `started` only after `play()` resolves, and preserving manual mute preference); shortened `AUDIO_COVER_FADE_MS` from `2000` to `500` in `../app/config/settings.ts`; updated `../app/scripts/review-story.mjs` to expect `<audio>.paused === true` on `#cover` and `false` after scrolling to `#map`. Updated [PROJECT.md](PROJECT.md) and [ENGINEERING.md](ENGINEERING.md).
- **Verified:** `npm.cmd run lint`, `npm.cmd run typecheck`, and a Playwright Chromium probe against `http://localhost:3000` (`next dev`) passed (`exit 0`), covering scroll auto-start, mute/unmute across scroll, Chapter 3 silence / Chapter 4 resume, and `NotAllowedError` recovery via page click or Sound button. `npm.cmd run build` and `node scripts/review-story.mjs current` remain `NEEDS RECHECK` with `next dev` stopped.
- **Git:** Committed `../app/` as `4f70762` (`Auto-play music on scroll, use story serif labels, unbox achievement`) and committed `./` on `master` per user request.

## 2026-12-16 — Package review zip for external design and context audit

- **Why:** User requested a zip package explaining the storyboard flow with screenshots for Claude's review of `context/` and overall design.
- **Changed:** Captured fresh 24-scene `390×844` screenshots (`sheet-390.jpg` + `390-*.png`) of `26bca12` into `../outputs/review/current/` (cleaned 4 stale `04-portrait`/`05-gem` files from an earlier order); created `../outputs/storyboard-claude-review.zip` (`15.64 MB`, 100 entries) containing `REVIEW_GUIDE.md`, `AGENTS.md`, `Storyboard.code-workspace`, `context/`, `app/` source (excluding `node_modules/`, `.next/`, `out/`, `photos-source/`, and `public/assets/`), `screenshots/mobile-390/`, and `screenshots/desktop-1280/`.
- **Verified:** Verified zip integrity and entry list (`System.IO.Compression.ZipFile`), confirmed `390×844` capture of `26bca12` passed zero horizontal overflow across 24 scenes, and confirmed `../app/` remains clean on `26bca12` (also observed `localhost:3000` `next dev` PID `25440` currently returns HTTP 500 on `.next/server/app/page.js` until restarted).
- **Git:** `../app/` clean at `26bca12`; this `./CHANGES.md` entry left unstaged per [MAINTENANCE.md](MAINTENANCE.md).

## 2026-12-16 — Stop scroll cleanly at centered ending scene

- **Why:** User asked to prevent scrolling past the centered last page.
- **Changed:** Set `--ending-space: 0px` in `../app/styles/tokens.css`, set `.scene[data-kind="ending"]` to `min-height: 100svh; margin-bottom: var(--ending-space)` with balanced `--s-6` block padding in `../app/components/Story.module.css`, and updated [PROJECT.md](PROJECT.md).
- **Verified:** `npm.cmd run lint` and `npm.cmd run typecheck` passed (`exit 0`); `build` and `review-story.mjs` remain `NEEDS RECHECK` with `next dev` stopped.
- **Git:** Committed `../app/` as `26bca12` (`Refine cover, map, portraits, scroll smoothness, and ending`) and committed `./` on `master` per user request.

## 2026-12-16 — Update achievement and wheelchair copy

- **Why:** User requested removing `"23 / 23 years"` from `achievement` and adding `"but yk logistics"` to `wheelchair`.
- **Changed:** Removed `"23 / 23 years"` and added `"but yk logistics"` in `../app/config/story.config.ts`; removed unused `CountUp` dynamic import, `active`/`reduced` props, and `.years` markup/CSS from `../app/components/scenes/SceneContent.tsx`, `../app/components/Story.tsx`, and `../app/components/Story.module.css`. Updated [PROJECT.md](PROJECT.md), [ENGINEERING.md](ENGINEERING.md), and [HANDOFF.md](HANDOFF.md).
- **Verified:** `npm.cmd run lint` and `npm.cmd run typecheck` passed (`exit 0`) after final `app/` edit; `build` and `review-story.mjs` remain `NEEDS RECHECK` with `next dev` stopped.
- **Git:** Committed `../app/` as `26bca12` (`Refine cover, map, portraits, scroll smoothness, and ending`) and committed `./` on `master` per user request.

## 2026-12-16 — Add cover scroll-up arrow and first-page sound toggle

- **Why:** User requested a small scroll-up arrow and a top-right mute/sound icon toggle on the cover page.
- **Changed:** Restored `.scrollCue` on `cover` in `../app/components/scenes/SceneContent.tsx` and `../app/components/Story.module.css` as a subtle upward arrow with gentle `nudgeUp` animation (disabled under `prefers-reduced-motion`); enabled the top-right `SoundIcon` toggle on `cover` in `../app/components/Story.tsx` with `soundOn = audio.enabled && audio.started`. Updated [PROJECT.md](PROJECT.md), [ENGINEERING.md](ENGINEERING.md), [HANDOFF.md](HANDOFF.md), and [INDEX.md](INDEX.md).
- **Verified:** `npm.cmd run lint` and `npm.cmd run typecheck` passed (`exit 0`). `npm.cmd run build` collided with an active `next dev` process sharing `.next/`, so `build` and `review-story.mjs` are marked `NEEDS RECHECK`.
- **Git:** Committed `../app/` as `26bca12` (`Refine cover, map, portraits, scroll smoothness, and ending`) and committed `./` on `master` per user request.

## 2026-12-16 — Move first portrait after gem and append lol to sky line

- **Why:** User requested adding `lol` after `delhi pollution` in the sky line and placing her first portrait immediately after the `gem` scene.
- **Changed:** Updated `sky` caption and reordered `portrait` right after `gem` in `../app/config/story.config.ts`; updated chapter 2 order in [PROJECT.md](PROJECT.md).
- **Verified:** `npm run build` (`Route /` `26.2 kB`, `First Load JS` `129 kB`), `npm run lint`, `npm run typecheck`, and `node scripts/review-story.mjs current` passed across all 24 scenes at `390×844` and `1280×800`; inspected `1280-03-sky.png`, `1280-04-gem.png`, and `1280-05-portrait.png`.
- **Git:** Committed `../app/` as `26bca12` (`Refine cover, map, portraits, scroll smoothness, and ending`) and committed `./` on `master` per user request.

## 2026-12-16 — Cover, map, image sizing, scroll smoothness, and sky polish

- **Why:** User requested removing sub-captions (`"signature dish (recipe credit: you)"`), removing visible OSM credit beneath the map, stripping the cover to only `"For Akanksha"`, combining the map and first-date scene with `dd/mm/yyyy` dates and without the date rule or large `Socials, CyberHub` title, placing `portrait` before `gem`, removing rounded photo corners, enlarging photos, fixing scroll stutter, and updating the sky line text and font to the readable serif story style.
- **Changed:** Updated `../app/config/story.config.ts`, `../app/config/settings.ts`, `../app/components/Story.tsx`, `../app/components/scenes/SceneContent.tsx`, `../app/components/Story.module.css`, `../app/components/illustrations/Illustrations.module.css`, `../app/app/globals.css`, `../app/styles/tokens.css`, `../app/hooks/useScenes.ts`, and `../app/hooks/useScrollProgress.ts` (removed scroll-snap fighting, replaced mid-scroll `data-active` opacity jumps with one-way `data-revealed`, removed per-frame `setProgress` React re-renders, memoized `SceneContent`, replaced duplicate blurred ambient `<Image>` with lightweight `box-shadow`, set `--photo-radius: 0px`, widened photo/sky measures, switched `<Image>` loading to `eager`, and updated cover/map/sky layout and copy). Updated [PROJECT.md](PROJECT.md), [ENGINEERING.md](ENGINEERING.md), [ASSETS.md](ASSETS.md), [HANDOFF.md](HANDOFF.md), and [INDEX.md](INDEX.md).
- **Verified:** `npm run lint`, `npm run typecheck`, `npm run photos`, `npm run build` (`Route /` `26.2 kB`, `First Load JS` `129 kB`), and `node scripts/review-story.mjs current` against localhost `out/` passed with 0 errors across all 24 scenes at `390×844` and `1280×800`; inspected rendered PNGs in `../outputs/review/current/`.
- **Git:** Both `../app/` and `./` changes left uncommitted for user review per [MAINTENANCE.md](MAINTENANCE.md).

## 2026-12-16 — Reconcile context against full app source audit

- **Why:** User requested reading `../app/` thoroughly and updating `context/` to match current implementation and verification state.
- **Changed:** Expanded architectural, hook, styling, config, and scene-table documentation in [PROJECT.md](PROJECT.md); updated package versions, Git state, script behavior, and verification currency (`NEEDS RECHECK` for `01:55` edits postdating `app/out/`, incomplete `outputs/review/polish/`, and `lighthouse-final.json`) in [ENGINEERING.md](ENGINEERING.md); updated exact asset sizes, `optimize-photos.mjs` behavior, and integrated SVG viewBox in [ASSETS.md](ASSETS.md); added build/review recheck item in [HANDOFF.md](HANDOFF.md); updated status summary in [INDEX.md](INDEX.md).
- **Verified:** Read all source, config, style, hook, component, and script files in `../app/`, checked `package-lock.json` exact versions, inspected `app/public/assets/`, `app/photos-source/`, `outputs/lighthouse-final.json`, and `outputs/review/` file counts and mtimes.
- **Git:** Context updates committed on `master` per user instruction (initially left unstaged per [MAINTENANCE.md](MAINTENANCE.md)).

## 2026-12-16 — Initial Git commits for app and context

- **Why:** The user requested committing both `app/` and `context/` and supplied local Git author details (`prakhar <prakharyologupta@gmail.com>`).
- **Changed:** Configured local `user.name` and `user.email` in both repositories, created the initial commit in `../app/` (`ee0fd86`, 45 files), updated repository status in [ENGINEERING.md](ENGINEERING.md), and prepared the initial commit in `./`.
- **Verified:** `git status` and `git log -1 --oneline` confirm clean working trees and commits on `master` in both `../app/` and `./`.
- **Git:** Local commits created on `master` in `../app/` and `./`; no remotes configured or pushed.

## 2026-12-16 — Initialize Git repositories for app and context

- **Why:** The user requested initializing repositories for both `app/` and `context/`.
- **Changed:** Ran `git init` in `../app/` and `./`; updated repository status in [ENGINEERING.md](ENGINEERING.md).
- **Verified:** `git status` in both `../app/` and `./` reported initialized repositories on branch `master` with no commits yet (`../app/.gitignore` excludes `node_modules/`, `.next/`, `out/`, `photos-source/`, and `*.tsbuildinfo`).
- **Git:** Initialized `../app/.git/` and `./.git/`; left files unstaged and uncommitted (no `user.name` or `user.email` configured, and [MAINTENANCE.md](MAINTENANCE.md) forbids auto-staging/committing context updates).

## 2026-12-16 — Editor access to external context

- **Why:** The user requested access to the context from all IDEs.
- **Changed:** Added `../Storyboard.code-workspace` with the common parent as its relative root; expanded [INTEGRATIONS.md](INTEGRATIONS.md) with editor access procedures and VS Code Copilot discovery; clarified the direct `app/` limitation in [HANDOFF.md](HANDOFF.md).
- **Verified:** Workspace JSON parsed; its root resolved to the parent containing `app/`, `context/`, and `AGENTS.md`; context links and application contents were checked. No IDE or fresh agent session was launched, so product-specific loading remains untested.
- **Git:** No mutating Git operation.

## 2026-12-16 — Initial context system

- **Why:** The user requested persistent, maintained context for a dedicated storyboard or scrapbook.
- **Changed:** Added the workspace `../AGENTS.md` router and the canonical context documents in `./`. Did not change `../app/` or the pre-existing empty `../AGENTS.md.txt`.
- **Verified:** Initial directory inventory showed empty `app/` and `context/`; setup validation checked document paths, adapter placement, and the unchanged application directory. No application commands were run.
- **Git:** A read-only `git status` at the workspace root found no repository. No mutating Git operations were performed.

## 2026-12-16 — Cinematic birthday story rebuild

- Rebuilt the cover, scene compositions, typography, quiet chapter, controls and ending from the new supplied brief. Preserved the words and order. Replaced old game/TV graphics with text and the supplied film still. Source: app/components/Story.tsx, components/scenes/SceneContent.tsx, config/story.config.ts, styles/tokens.css. Verified all 27 scenes at both screenshot sizes twice.
- Drew the racket/shuttle, wheelchair, cake, pasta, dessert, trophy, pin and speaker. Added scene-driven draw-on, reduced-motion support, stamp settle, candle and wheel motion. Refined the three hero drawings after first-pass visual inspection. Source: app/components/illustrations/.
- Added the configured React Bits registry and project MCP definition. CLI browsed, inspected and installed Silk, BlurText and CountUp when MCP was unavailable. Adapted and credited all three in app/components/ui/ and CREDITS.md. Added development-only Playwright and Lighthouse. README documents editing, media, registry and export.
- Added the supplied black sky and cropped, colour-graded film still. Mapped explicit photo IDs/focal points and isolated the couple portrait. Photo prebuild verifies stripped metadata. Compared supplied media, both screenshot passes and alternate 3:4 crops. Source: app/scripts/optimize-photos.mjs, config/assets.config.ts and app/page.tsx in the application.
- Repaired sound control state and labels, cancellation and visibility handling. Gesture-delayed source assignment and on-demand CountUp loading improved mobile Lighthouse from 74/100 performance to 100/100; accessibility 100 in the final run. Verified both directions through silence, mute/resume, decoding failure and simulated visibility changes in Chromium.
- Kept native scroll, disabled snapping for tall scenes, removed controls at the ending, and associated confetti cleanup with its scene. Checked one-shot return visits, reduced motion, six viewport widths, no third-party requests, no browser storage, and cover reset. Compiled route returned the expected manifest with all optional assets missing.
- Final production build, lint and strict typecheck passed. Evidence: outputs/review/pass-1/, outputs/review/pass-2/, outputs/review/alternate-photo-crops.jpg and outputs/lighthouse-final.json. Local preview on 127.0.0.1:4183. No remote deployment.
