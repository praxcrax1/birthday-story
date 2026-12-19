import type { CSSProperties } from "react";
import styles from "../Story.module.css";

export type TileState = "empty" | "tbd" | "absent" | "present" | "correct" | "ember";

type TileRowProps = {
  letters?: readonly string[];
  states: readonly TileState[];
  size?: "cover" | "digit" | "mini" | "badge";
  reveal?: boolean;
  bounce?: boolean;
  filled?: boolean;
  revealOffsetMs?: number;
  showTileLetters?: boolean;
  className?: string;
};

function stateColor(state: TileState): string {
  switch (state) {
    case "correct":
      return "var(--tile-correct)";
    case "present":
      return "var(--tile-present)";
    case "absent":
      return "var(--tile-absent)";
    case "ember":
      return "var(--ember)";
    default:
      return "transparent";
  }
}

function sizeClass(size: NonNullable<TileRowProps["size"]>): string {
  switch (size) {
    case "digit":
      return styles.tileDigit;
    case "mini":
      return styles.tileMini;
    case "badge":
      return styles.tileBadge;
    default:
      return styles.tileCover;
  }
}

export function TileRow({
  letters = [],
  states,
  size = "cover",
  reveal = false,
  bounce = false,
  filled = false,
  revealOffsetMs = 0,
  showTileLetters = true,
  className,
}: TileRowProps) {
  const rowClass = [styles.tileRow, "wordle", className].filter(Boolean).join(" ");
  const tileSize = sizeClass(size);

  return (
    <div
      className={rowClass}
      data-size={size}
      style={{ "--reveal-offset": `${revealOffsetMs}ms` } as CSSProperties}
      aria-hidden="true"
    >
      {states.map((state, index) => {
        const letter = showTileLetters ? (letters[index] ?? "") : "";
        const isJudged = state === "absent" || state === "present" || state === "correct" || state === "ember";
        return (
          <span
            key={index}
            className={`${styles.tile} ${tileSize}`}
            data-state={state}
            data-filled={filled && letter ? "1" : undefined}
            data-reveal={reveal && isJudged ? "1" : undefined}
            data-bounce={bounce ? "1" : undefined}
            style={{
              "--i": index,
              "--to": stateColor(state),
            } as CSSProperties}
          >
            {letter}
          </span>
        );
      })}
    </div>
  );
}
