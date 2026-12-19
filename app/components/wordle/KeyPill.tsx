import styles from "../Story.module.css";

export function KeyPill({ text }: { text: string }) {
  return <span className={`${styles.keyPill} wordle`}>{text}</span>;
}
