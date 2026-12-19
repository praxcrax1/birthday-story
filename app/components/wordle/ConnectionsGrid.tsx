import type { CSSProperties } from "react";
import styles from "../Story.module.css";

export type ConnectionGroup = {
  title: string;
  words: readonly [string, string, string, string];
  colorVar: string;
};

export const CONNECTIONS: readonly ConnectionGroup[] = [
  { title: "FIRST DATE", words: ["SOCIAL", "DOLO", "DRINK", "PG"], colorVar: "var(--conn-1)" },
  { title: "LATE NIGHT", words: ["PASTA", "ROADIES", "ROMCOM", "COOKIES"], colorVar: "var(--conn-2)" },
  { title: "GAMES WE PLAY", words: ["WORDLE", "CONNECTIONS", "LINKEDIN", "BADDY"], colorVar: "var(--conn-3)" },
  { title: "JUST YOU", words: ["SMART", "FUNNY", "KIND", "CARING"], colorVar: "var(--conn-4)" },
];

export function ConnectionsGrid({ active = false }: { active?: boolean }) {
  return (
    <div
      className={`${styles.connBoard} wordle`}
      data-active={active ? "true" : "false"}
      aria-label="Connections puzzle solving into four category bars"
    >
      {CONNECTIONS.map((group, r) => (
        <div
          key={group.title}
          className={styles.connSolvedWrap}
          style={{ "--bar-delay": `${r * 400 + 250}ms` } as CSSProperties}
        >
          <div className={styles.connTilesRow} aria-hidden="true">
            {group.words.map((word) => (
              <span key={word} className={styles.connTileCard}>
                {word}
              </span>
            ))}
          </div>
          <div
            className={styles.connSolvedBar}
            style={{ backgroundColor: group.colorVar }}
          >
            <span className={styles.connBarTitle}>{group.title}</span>
            <span className={styles.connBarWords} data-long={group.title === "GAMES WE PLAY" ? "true" : undefined}>
              {group.words.join(", ")}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
