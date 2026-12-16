# Credits

## React Bits

Installed through the configured shadcn registry using the CLI fallback. The scene observer supplies activation and the shared tokens control timing.

| Source | Local adaptation |
| --- | --- |
| [BlurText TS + Tailwind](https://reactbits.dev/r/BlurText-TS-TW.json) | Word grouping and stagger for the three key lines, using CSS opacity and translation. |
| [Grainient TS + Tailwind](https://reactbits.dev/r/Grainient-TS-TW.json) | Flowing WebGL2 OKLab gradient and fine film grain backdrop in deep espresso and burgundy tones. |
| [Particles TS + Tailwind](https://reactbits.dev/r/Particles-TS-TW.json) | Twinkling 3D WebGL2 sparkle-particle star overlay in cream, ember, and crimson over the gradient backdrop. |
| [CountUp TS + Tailwind](https://reactbits.dev/r/CountUp-TS-TW.json) | Motion-driven integer interpolation and a stable accessible final value. Loaded at the achievement scene. |

## Art and media

- Photographs, sky chart, the supplied still from *10 Things I Hate About You* and “Earrings” by Malcolm Todd came from the sender's files.
- The bespoke line drawings (`Badminton`, `Pasta`, `Dessert`, `Trophy`, `Wheelchair`, `Cake`, `MapPin`) and speaker glyph were crafted for this story.
- The Nocturne map uses the supplied geometry. Map data © OpenStreetMap contributors under ODbL. [OpenStreetMap copyright and licence](https://www.openstreetmap.org/copyright).
- Fraunces is self-hosted through next/font.

## Packages

Next.js provides routing, static export, local image markup and font compilation. React and React DOM render and hydrate the story. Motion powers the adapted CountUp. The shared shadcn button uses Radix Slot for composition, class-variance-authority for variants, clsx and tailwind-merge for class composition.

Tailwind CSS and its PostCSS integration compile styles. TypeScript and the Node, React and React DOM type packages provide type checking. ESLint and eslint-config-next check source. Sharp processes and verifies media during the build. Playwright and Lighthouse are development-only acceptance tools.
