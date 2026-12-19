import styles from "../Story.module.css";

export function QuietProse({ text }: { text: string }) {
  return <p className={styles.proseQuiet}>{text}</p>;
}
