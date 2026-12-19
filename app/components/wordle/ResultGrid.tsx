import type { CSSProperties } from "react";
import type { TileState } from "./Tile";
import styles from "../Story.module.css";

export const WORDLE_WORD = "SMILE";

type WordleRowData = {
  letters: string;
  states: readonly TileState[];
};

const WORDLE_ROWS: readonly WordleRowData[] = [
  { letters: "CRANE", states: ["absent", "absent", "absent", "absent", "correct"] },
  { letters: "SLOPE", states: ["correct", "present", "absent", "absent", "correct"] },
  { letters: WORDLE_WORD, states: ["correct", "correct", "correct", "correct", "correct"] },
];

export function ResultGrid({ active = false }: { active?: boolean }) {
  return (
    <div
      className={`${styles.wordleBoard} wordle`}
      data-active={active ? "true" : "false"}
      aria-label={`Wordle solved in three tries with the word ${WORDLE_WORD}`}
    >
      {WORDLE_ROWS.map((row, r) => (
        <div key={r} className={styles.wordleBoardRow}>
          {[...row.letters].map((ch, c) => {
            const state = row.states[c];
            const delayMs = r * 400 + c * 220;
            return (
              <span
                key={c}
                className={styles.wordleBoardTile}
                data-state={state}
                data-reveal={active ? "1" : undefined}
                style={{ "--delay": `${delayMs}ms` } as CSSProperties}
                aria-hidden="true"
              >
                {ch}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
}
