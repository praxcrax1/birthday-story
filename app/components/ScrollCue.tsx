"use client";

import { useEffect, useState, type MouseEvent } from "react";
import styles from "./Story.module.css";

export function ScrollCue({
  dismissed,
  nudge,
  onNext,
}: {
  dismissed: boolean;
  nudge: boolean;
  onNext: (event: MouseEvent<HTMLButtonElement>) => void;
}) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <button
      type="button"
      className={styles.cue}
      data-ready={ready}
      data-dismissed={dismissed}
      data-nudge={nudge ? "true" : undefined}
      aria-label="Tap to begin"
      aria-hidden={dismissed || undefined}
      tabIndex={dismissed ? -1 : 0}
      onClick={(event) => {
        event.stopPropagation();
        onNext(event);
      }}
    >
      <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
        <path d="M5 9l7 7 7-7" />
      </svg>
      <span className={`${styles.tQuiet} ${styles.cueLabel}`}>Tap to begin</span>
    </button>
  );
}
