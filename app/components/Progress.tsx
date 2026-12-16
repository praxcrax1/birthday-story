import styles from "./Story.module.css";

export function Progress({
  index,
  total,
  theme,
}: {
  index: number;
  total: number;
  theme: "default" | "apology" | "light";
}) {
  const pct = total > 1 ? (index / (total - 1)) * 100 : 0;
  return (
    <div
      className={styles.progress}
      data-theme={theme}
      data-hidden={index === 0}
      role="progressbar"
      aria-label="Story progress"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(pct)}
    >
      <i style={{ transform: `scaleX(${pct / 100})` }} />
    </div>
  );
}
