# Asset inventory and provenance

Reconciled 2026-12-16. Keep private original media out of context. These paths document placement, not additional authorization to publish.

## Photos and music

| Source | Gitignored `app/photos-source/` | Tracked `app/public/assets/` | Placement |
| --- | --- | --- | --- |
| User upload (`media_1797376037345_1de57a6a.jpg`) | `cyber-hub-social.jpg` | `photos/cyber-hub-social.jpg` (`1024×682`) | First-date booth photo (`table`, `table-photo`), shown uncropped at its `1024:682` ratio in chapter 1 |
| User upload (`media_1797533289882_5579a656.jpg`, unoptimized) | Not in `photos-source/` | `photos/photo-01.jpg` (`1712×2000`) | First solo photo (`her-1`, `memory`, `focal: "50% 60%"`, caption `"(proof you’re hot)"`), chapter 2 |
| IMG_0907.PNG (`photo-02.png`, lossless EXIF strip) | `photo-02.png` (242,099 B) | `photos/photo-02.jpg` (`1206×1574`, `241,817` B) | Beach portrait (`her-2`, `birthday`), chapter 4 ending |
| User upload (`media_1797370470377_3783480d.jpg`, unoptimized) | `apology-photo.jpg` (196,509 B) | `photos/apology-photo.jpg` (`768×1024`, `196,509` B) | Couple photo (`us-1`, `apology`), chapter 3 |
| Earrings.mp3 | Not in `photos-source/` | `audio/earrings.mp3` (3,638,262 B) | Gesture-started looping soundtrack |
| Vector burgundy hollow heart (`app/icon.svg`) | Generated via `sharp` | `cover-art-192.png`, `cover-art-512.png`, `app/apple-icon.png` (`180×180`) | Browser favicon, iOS `apple-touch-icon`, and `MediaSession` Now Playing artwork in `useAudio.ts` |

[optimize-photos.mjs](../app/scripts/optimize-photos.mjs) reads `app/photos-source/` (ignoring `ENOENT` if absent), matches `cyber-hub-social` (`.jpg/.jpeg/.png/.webp/.heic`), `rom-com-still.jpg`, and `rom-com-still-2` (`.jpg/.jpeg/.png/.webp/.heic`), auto-orients with `.rotate()`, fits within `1600×1600` (`withoutEnlargement: true`), crops `rom-com-still.jpg` at `{ left: 45, top: 32, width: 1956, height: 1304 }`, encodes progressive JPEGs (`quality: 86`), and throws if `exif`, `xmp`, `iptc`, or `icc` metadata remains. (`photo-01`, `photo-02`, and `apology-photo` are kept unoptimized / pixel-exact in `public/assets/photos/` so `prebuild` never recompresses them; `star-sky-3pm` was removed with the star-chart scene.)

| Additional source in `app/photos-source/` | Tracked `app/public/assets/` | Placement |
| --- | --- | --- |
| `rom-com-still.jpg` (828,226 B, from sender's slide) | `stills/rom-com-still.jpg` (206,603 B) | `tv` (`film`) scene, focal `50% 46%` |
| User upload (`media_1797411114606_708a6838.webp` -> `rom-com-still-2.webp`) | `stills/rom-com-still-2.jpg` (`1024×716`) | `tv-2` (`film`) scene, focal `50% 35%` |

[assets.config.ts](../app/config/assets.config.ts) maps `table` (`focal: "100% 60%"`), `her-1` (`focal: "50% 60%"`, `caption: "(proof you’re hot)"`), `her-2` (`focal: "49% 66%"`), and `us-1` (`focal: "50% 62%"`) to `table`, `memory`, `birthday`, and `apology`, plus `stillFocal: "50% 46%"` and `still2Focal: "50% 35%"`. [app/page.tsx](../app/app/page.tsx) checks asset existence at build time (`still2` added alongside `still`). Missing `memory` removes the `photo` scene in [Story.tsx](../app/components/Story.tsx); missing `birthday` leaves the ending text; missing `apology` keeps the gratitude line (`DEV_PLACEHOLDERS` shows dashed boxes only when `true`). Note: `photos-source/` is excluded by `.gitignore`, while `public/assets/` is tracked in `app` Git (`ee0fd86`).

## Map variants

Source directory: `C:/Users/praxc/Documents/Codex/2026-12-16/svg-data-v-79791a15-xmlns-http/outputs/`. Geometry comes from cyberhub-socials-map-only.svg; its PNG was a visual reference. External source files remain unchanged.

| Treatment | Files | Visual treatment |
| --- | --- | --- |
| Nocturne | [SVG](../outputs/cyberhub-socials-01-nocturne.svg), [PNG](../outputs/cyberhub-socials-01-nocturne.png) | Near-black, cream roads, burgundy marker, italic serif label |
| Oxblood | [SVG](../outputs/cyberhub-socials-02-oxblood.svg), [PNG](../outputs/cyberhub-socials-02-oxblood.png) | Wine background, burgundy arterial, cream marker, bottom serif label |
| Etching | [SVG](../outputs/cyberhub-socials-03-etching.svg), [PNG](../outputs/cyberhub-socials-03-etching.png) | Outlined buildings, crosshair marker, sans label |

The integrated [street plan](../app/public/assets/maps/socials-cyberhub.svg) (307,865 B) uses `width="1240" height="1080" viewBox="180 260 1240 1080"` centred around `(800, 800)` from the Nocturne geometry, with narrower road strokes and a single location heading in the page font. The archived variants retain their original treatments (`0 0 1600 1600`, responsive, no external asset references, local Georgia/Arial font fallbacks).

[generate_maps.py](../outputs/generate_maps.py) preserves 1,599 source geometry paths and changes styling. Marker source position (800,800) corresponds to **28.495057026407185, 77.08890497790931**; exact coordinates and OSM/ODbL attribution remain in SVG data/metadata. Do not move the marker independently of the source projection.

[render_previews.py](../outputs/render_previews.py) creates 1600px PNGs with a custom Pillow renderer. Previews were visually inspected; opacity/text and some SVG features are approximate, not pixel-exact browser rendering. The selected map was browser-reviewed at mobile and desktop widths. Generator requires Python and the source SVG path; preview script requires Pillow. Neither runs in the npm build.

## Visible attribution

Per user request (`2026-12-16`), [SceneContent.tsx](../app/components/scenes/SceneContent.tsx) no longer displays visible `© OpenStreetMap contributors` text beneath the map, and the story contains no outbound link. OSM/ODbL copyright and coordinate attribution remain in the SVG `<metadata>` inside [socials-cyberhub.svg](../app/public/assets/maps/socials-cyberhub.svg) and in [CREDITS.md](../app/CREDITS.md). The pin overlay uses the configured projected coordinate within the centred image bounds.
