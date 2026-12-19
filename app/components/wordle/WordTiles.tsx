import type { CSSProperties } from "react";

type Tone = "correct" | "present" | "absent";

export function WordTiles({
  word,
  tone = "correct",
  tones,
  size = 44,
  delay = 0,
}: {
  word: string;
  tone?: Tone;
  tones?: Tone[];
  size?: number;
  delay?: number;
}) {
  const n = [...word].length;
  const tileVar = `min(${size}px, calc((100vw - 48px - ${(n - 1) * 4}px) / ${n}))`;
  return (
    <div className="wt" role="img" aria-label={word} style={{ "--s": tileVar } as CSSProperties}>
      {[...word].map((ch, i) =>
        ch === " " ? (
          <span key={i} className="wt-gap" />
        ) : (
          <span
            key={i}
            className={`wt-tile ${tones?.[i] ?? tone}`}
            style={{ animationDelay: `${delay + i * 110}ms` }}
          >
            {ch}
          </span>
        ),
      )}
    </div>
  );
}
