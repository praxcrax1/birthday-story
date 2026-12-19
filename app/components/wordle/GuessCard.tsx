import type { CSSProperties } from "react";
import styles from "../Story.module.css";

export type GuessTone = "absent" | "correct" | "present";

export function GuessCard({
  text,
  lines,
  tone,
  index = 0,
  active = false,
}: {
  text?: string;
  lines?: readonly string[];
  tone: GuessTone;
  index?: number;
  active?: boolean;
}) {
  const items = lines ?? (text ? [text] : []);
  return (
    <div
      className={`${styles.guessCard} wordle`}
      data-tone={tone}
      data-submitted={active ? "true" : "false"}
      style={{ "--card-delay": `${index * 140}ms` } as CSSProperties}
    >
      {items.map((line) => (
        <p key={line} className={styles.prose}>
          {line}
        </p>
      ))}
    </div>
  );
}
