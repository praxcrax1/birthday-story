import { Tile, type TileState } from "./Tile";
import styles from "../Story.module.css";

const SHOW_CHAPTER_PIPS = true;

export function ChapterPips({
  chapter,
  ending = false,
}: {
  chapter: 0 | 1 | 2 | 3 | 4;
  ending?: boolean;
}) {
  if (!SHOW_CHAPTER_PIPS || chapter === 0) return null;

  const states: readonly TileState[] = [
    chapter > 1 ? "correct" : "tbd",
    chapter > 2 ? "correct" : chapter === 2 ? "tbd" : "empty",
    chapter > 3 ? "absent" : chapter === 3 ? "tbd" : "empty",
    ending ? "present" : chapter === 4 ? "tbd" : "empty",
  ];

  return (
    <div className={styles.chapterPips} aria-hidden="true">
      {states.map((state, i) => (
        <Tile
          key={i}
          state={state}
          index={i}
          size="14px"
          reveal={state === "correct" || state === "absent" || state === "present"}
          className={styles.pipTile}
        />
      ))}
    </div>
  );
}
