import { WordRow } from "./WordRow";
import styles from "../Story.module.css";

export function StatsCard({
  label,
  title,
  active = false,
}: {
  label: string;
  title: string;
  active?: boolean;
}) {
  const parts = title.trim().split(/\s+/);
  const row1 = parts[0] ?? "UNC";
  const row2 = parts.slice(1).join(" ") || "STATUS";

  return (
    <div className={`${styles.achievementBlock} wordle`}>
      <p className={styles.caption}>{label}</p>
      <div className={styles.uncRows}>
        <WordRow
          word={row1}
          label={row1}
          state="correct"
          size="min(52px, calc((100vw - 48px - 30px) / 6))"
          reveal={active}
          revealOffsetMs={250}
          bounce={active}
          bounceOffsetMs={1600}
          className={styles.uncRow}
        />
        <WordRow
          word={row2}
          label={row2}
          state="correct"
          size="min(52px, calc((100vw - 48px - 30px) / 6))"
          reveal={active}
          revealOffsetMs={650}
          bounce={active}
          bounceOffsetMs={1750}
          className={styles.uncRow}
        />
      </div>
    </div>
  );
}
