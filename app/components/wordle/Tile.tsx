import type { CSSProperties } from "react";
import styles from "../Story.module.css";

export type TileState = "empty" | "tbd" | "absent" | "present" | "correct";

export function stateColor(state: TileState): string {
  switch (state) {
    case "correct":
      return "var(--correct)";
    case "present":
      return "var(--present)";
    case "absent":
      return "var(--absent)";
    default:
      return "transparent";
  }
}

export function Tile({
  letter = "",
  state,
  index = 0,
  size,
  pop = false,
  popDelayMs = 0,
  reveal = false,
  revealOffsetMs = 0,
  bounce = false,
  bounceOffsetMs = 0,
  className,
}: {
  letter?: string;
  state: TileState;
  index?: number;
  size?: string;
  pop?: boolean;
  popDelayMs?: number;
  reveal?: boolean;
  revealOffsetMs?: number;
  bounce?: boolean;
  bounceOffsetMs?: number;
  className?: string;
}) {
  const isJudged = state === "absent" || state === "present" || state === "correct";
  return (
    <span
      className={[styles.tile, className].filter(Boolean).join(" ")}
      data-state={state}
      data-pop={pop ? "1" : undefined}
      data-reveal={reveal && isJudged ? "1" : undefined}
      data-bounce={bounce ? "1" : undefined}
      style={{
        "--i": index,
        "--to": stateColor(state),
        "--pop-delay": `${popDelayMs}ms`,
        "--reveal-offset": `${revealOffsetMs}ms`,
        "--bounce-offset": `${bounceOffsetMs}ms`,
        ...(size ? { "--tile-size": size } : {}),
      } as CSSProperties}
      aria-hidden="true"
    >
      {letter}
    </span>
  );
}
