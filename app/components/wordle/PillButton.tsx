"use client";

import type { MouseEvent } from "react";
import styles from "../Story.module.css";

export function PillButton({
  dismissed,
  nudge,
  onNext,
}: {
  dismissed: boolean;
  nudge: boolean;
  onNext: (event: MouseEvent<HTMLButtonElement>) => void;
}) {
  return (
    <button
      type="button"
      className={`${styles.pillButton} wordle`}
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
      Tap to begin
    </button>
  );
}
