import { SoundIcon } from "@/components/SoundIcon";
import styles from "./Story.module.css";

export function Header({
  activeIndex,
  totalScenes,
  chapter,
  ending,
  soundAvailable,
  soundOn,
  soundHiddenOnEnding,
  hintVisible,
  onSoundClick,
}: {
  activeIndex: number;
  totalScenes: number;
  chapter: 0 | 1 | 2 | 3 | 4;
  ending: boolean;
  soundAvailable: boolean;
  soundOn: boolean;
  soundHiddenOnEnding: boolean;
  hintVisible: boolean;
  onSoundClick: () => void;
}) {
  const quiet = chapter === 3;
  return (
    <header
      className={styles.header}
      data-chapter={chapter}
      data-ending={ending ? "true" : undefined}
    >
      {!ending && (
        <div
          className={styles.sceneProgress}
          role="progressbar"
          aria-label="Story progress"
          aria-valuemin={1}
          aria-valuemax={totalScenes}
          aria-valuenow={activeIndex + 1}
        >
          {Array.from({ length: totalScenes }, (_, i) => {
            const state = i < activeIndex ? "seen" : i === activeIndex ? "current" : "upcoming";
            return <span key={i} className={styles.sceneSquare} data-state={state} aria-hidden="true" />;
          })}
        </div>
      )}
      <div className={styles.headerRight}>
        {soundAvailable && !quiet && (
          <>
            <button
              type="button"
              data-sound-toggle="true"
              data-theme={ending ? "light-photo" : undefined}
              data-ending-hidden={soundHiddenOnEnding ? "true" : undefined}
              data-hint={hintVisible ? "true" : undefined}
              className={styles.soundToggle}
              onClick={onSoundClick}
              aria-label={soundHiddenOnEnding ? "Show sound control" : "Sound"}
              aria-pressed={soundHiddenOnEnding ? undefined : soundOn}
            >
              <SoundIcon enabled={soundOn} />
            </button>
            <span
              className={styles.soundHint}
              data-theme={ending ? "light-photo" : undefined}
              data-show={hintVisible}
              aria-hidden="true"
            >
              Tap for sound
            </span>
          </>
        )}
      </div>
    </header>
  );
}
