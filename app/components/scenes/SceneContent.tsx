import { memo, type CSSProperties, type MouseEvent } from "react";
import Image from "next/image";
import { PillButton } from "@/components/wordle/PillButton";
import PlayableConnections from "@/components/wordle/PlayableConnections";
import { ResultGrid } from "@/components/wordle/ResultGrid";
import { StatsCard } from "@/components/wordle/StatsCard";
import { WordRow } from "@/components/wordle/WordRow";
import { WordTiles } from "@/components/wordle/WordTiles";
import { ASSETS, type AssetManifest } from "@/config/assets.config";
import { CONFIG } from "@/config/settings";
import type { SceneConfig } from "@/config/story.config";
import styles from "../Story.module.css";

type KeywordSpec = {
  word: string;
  tone?: "correct" | "present" | "absent";
  tones?: ("correct" | "present" | "absent")[];
  size?: number;
};

/* Keyword tiles (auto-fitted single row) */
const KEYWORD_BY_SCENE: Record<string, KeywordSpec> = {
  "table-photo": { word: "SOCIALS", size: 34 },
  gem: { word: "GEM", size: 34 },
  badminton: { word: "BADMINTON", size: 44 },
  pasta: { word: "PASTA", size: 44 },
  dessert: { word: "COOKIES", size: 44 },
  wheelchair: { word: "WHEELCHAIR", size: 44 },
  "sorry-a": { word: "SORRY", tones: ["absent", "present", "absent", "absent", "absent"], size: 34 },
  apology: { word: "GRATEFUL", size: 34 },
  wish: { word: "MOM DAD", size: 34 },
};

function MediaFrame({
  src,
  alt,
  focal,
  caption,
  hero = false,
  width = 1200,
  height = 1500,
}: {
  src: string;
  alt: string;
  focal: string;
  caption?: string;
  hero?: boolean;
  width?: number;
  height?: number;
}) {
  return (
    <div className={hero ? styles.endPhotoWrap : styles.mediaBlock}>
      <div className={hero ? styles.endPhoto : styles.media}>
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading="eager"
          style={{ "--focal": focal } as CSSProperties}
        />
      </div>
      {caption && !hero && <p className={styles.caption}>{caption}</p>}
    </div>
  );
}

function Placeholder({ label }: { label: string }) {
  return CONFIG.DEV_PLACEHOLDERS ? <div className={styles.placeholder}>{label}</div> : null;
}

export const SceneContent = memo(function SceneContent({
  scene,
  manifest,
  isActive = false,
  coverSolved = false,
  cueDismissed = false,
  nudge = false,
  onNext,
}: {
  scene: SceneConfig;
  manifest: AssetManifest;
  isActive?: boolean;
  coverSolved?: boolean;
  cueDismissed?: boolean;
  nudge?: boolean;
  onNext?: (event: MouseEvent<HTMLButtonElement>) => void;
}) {
  const lines = scene.text ?? [];
  const keyword = KEYWORD_BY_SCENE[scene.id];

  switch (scene.kind) {
    case "quietBlank":
      return null;

    case "cover":
      return (
        <>
          <span className={styles.srOnly}>{lines[0]}</span>
          <div className={`${styles.coverBoard} wordle`}>
            <WordRow
              word="HI"
              label="Hi"
              state="present"
              pop
              popOffsetMs={60}
              reveal
              revealOffsetMs={640}
            />
            <WordRow
              word="AKANKSHA"
              label="Akanksha,"
              state="correct"
              pop
              popOffsetMs={260}
              reveal
              revealOffsetMs={1100}
              bounce={coverSolved}
            />
          </div>
          {lines[1] && <p className={styles.secondary}>{lines[1]}</p>}
          {onNext && <PillButton dismissed={cueDismissed} nudge={nudge} onNext={onNext} />}
        </>
      );

    case "table":
      return (
        <>
          {scene.label && <p className={styles.secondary}>{scene.label}</p>}
          {keyword && <WordTiles {...keyword} />}
          {lines[0] && <p className={styles.prose}>{lines[0]}</p>}
          {manifest.table ? (
            <MediaFrame src={`/assets/photos/${manifest.table.file}`} {...manifest.table} />
          ) : (
            <Placeholder label="Table photograph" />
          )}
        </>
      );

    case "photo": {
      const photo = manifest.memory;
      return photo ? <MediaFrame src={`/assets/photos/${photo.file}`} {...photo} /> : null;
    }

    case "apology":
      return (
        <>
          {manifest.apology ? (
            <MediaFrame src={`/assets/photos/${manifest.apology.file}`} {...manifest.apology} />
          ) : (
            <Placeholder label="Photograph" />
          )}
          {keyword && <WordTiles {...keyword} />}
          {lines[0] && <p className={styles.prose}>{lines[0]}</p>}
        </>
      );

    case "achievement":
      return <StatsCard label={lines[0] ?? "Achievement unlocked"} title={lines[1] ?? "UNC STATUS"} active={isActive} />;

    case "ending":
      return (
        <>
          {manifest.birthday && <MediaFrame src={`/assets/photos/${manifest.birthday.file}`} {...manifest.birthday} hero />}
          <div className={styles.endText}>
            <h2 className={styles.endTitle}>
              <span className={styles.line}>Happy birthday,</span>
              <span className={styles.line}>Akanksha.</span>
            </h2>
            <p className={styles.endSign}>{lines[1]}</p>
          </div>
        </>
      );

    default: {
      if (scene.id === "anyway") {
        return (
          <div className={styles.anywayBlock}>
            <p className={styles.secondary}>{lines[0]}</p>
            <p className={styles.prose}>{(lines[1] ?? "").replace(/\s*23\.?$/, "")}</p>
            <WordRow
              word="23"
              label="23"
              state="correct"
              size="min(96px, 12dvh)"
              reveal={isActive}
              revealOffsetMs={250}
              bounce={isActive}
              bounceOffsetMs={1100}
              className={styles.hero23Tiles}
            />
          </div>
        );
      }

      if (scene.id === "wheelchair") {
        return (
          <>
            {keyword && <WordTiles {...keyword} />}
            <div className={styles.textStack}>
              {lines[0] && <p className={styles.prose}>{lines[0]}</p>}
              {lines[1] && <p className={styles.secondary}>{lines[1]}</p>}
            </div>
          </>
        );
      }

      if (scene.id === "games") {
        return (
          <div className={styles.gamesScene}>
            {lines.map((line) => (
              <p key={line} className={`${styles.prose} ${styles.gamesProse}`}>
                {line}
              </p>
            ))}
            <ResultGrid active={isActive} />
          </div>
        );
      }

      if (scene.id === "games-b") {
        return (
          <div className={styles.gamesScene}>
            {lines.map((line) => (
              <p key={line} className={`${styles.prose} ${styles.gamesProse}`}>
                {line}
              </p>
            ))}
            <PlayableConnections />
          </div>
        );
      }

      const filmSrc = scene.still === "still2" ? manifest.still2 : manifest.still;
      const filmAlt =
        scene.still === "still2"
          ? "Peter Kavinsky and Lara Jean facing each other on the lacrosse field in To All the Boys I've Loved Before"
          : "Kat and Patrick facing each other in 10 Things I Hate About You";
      const filmFocal = scene.still === "still2" ? ASSETS.still2Focal : ASSETS.stillFocal;

      return (
        <>
          {scene.kind === "film" &&
            (filmSrc ? (
              <MediaFrame
                src={filmSrc}
                alt={filmAlt}
                focal={filmFocal}
                width={scene.still === "still2" ? 1024 : 2048}
                height={scene.still === "still2" ? 716 : 1365}
              />
            ) : <Placeholder label="Film still" />)}
          {keyword && <WordTiles {...keyword} />}
          <div className={styles.textStack}>
            {lines.map((line) => (
              <p key={line} className={styles.prose}>
                {line}
              </p>
            ))}
          </div>
        </>
      );
    }
  }
});
