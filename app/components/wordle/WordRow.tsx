import { Tile, type TileState } from "./Tile";
import styles from "../Story.module.css";

export function WordRow({
  word,
  label,
  state,
  states,
  size,
  pop = false,
  popOffsetMs = 0,
  popStaggerMs = 90,
  reveal = false,
  revealOffsetMs = 0,
  bounce = false,
  bounceOffsetMs = 0,
  className,
}: {
  word: string;
  label?: string;
  state?: TileState;
  states?: readonly TileState[];
  size?: string;
  pop?: boolean;
  popOffsetMs?: number;
  popStaggerMs?: number;
  reveal?: boolean;
  revealOffsetMs?: number;
  bounce?: boolean;
  bounceOffsetMs?: number;
  className?: string;
}) {
  const chars = [...word];
  return (
    <div
      className={[styles.wordRow, "wordle", className].filter(Boolean).join(" ")}
      aria-label={label ?? word}
    >
      <span className={styles.srOnly}>{label ?? word}</span>
      {chars.map((char, i) => (
        <Tile
          key={i}
          letter={char}
          state={states?.[i] ?? state ?? "tbd"}
          index={i}
          size={size}
          pop={pop}
          popDelayMs={popOffsetMs + i * popStaggerMs}
          reveal={reveal}
          revealOffsetMs={revealOffsetMs}
          bounce={bounce}
          bounceOffsetMs={bounceOffsetMs}
        />
      ))}
    </div>
  );
}
