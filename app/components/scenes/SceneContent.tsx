import { memo, type CSSProperties, type MouseEvent } from "react";
import Image from "next/image";
import { ScrollCue } from "@/components/ScrollCue";
import { Illustration } from "@/components/illustrations/Illustrations";
import { ASSETS, type AssetManifest } from "@/config/assets.config";
import { CONFIG } from "@/config/settings";
import type { SceneConfig } from "@/config/story.config";
import styles from "../Story.module.css";

function Art({ name }: { name: Parameters<typeof Illustration>[0]["name"] }) {
  if (CONFIG.ILLUSTRATIONS === "none" || (CONFIG.ILLUSTRATIONS === "minimal" && !["badminton", "wheelchair", "cake"].includes(name))) return null;
  return <div className={styles.artWrap}><Illustration name={name} /></div>;
}

function MediaPhoto({ src, alt, focal, caption, hero = false, square = false }: {
  src: string; alt: string; focal: string; caption?: string; hero?: boolean; square?: boolean;
}) {
  return <>
    <div className={hero ? styles.endPhoto : square ? `${styles.media} ${styles.tableMedia}` : styles.media}>
      <Image
        src={src}
        alt={alt}
        width={1200}
        height={square ? 1200 : 1500}
        loading="eager"
        style={{ "--focal": focal } as CSSProperties}
      />
    </div>
    {caption && <p className={styles.tQuiet}>{caption}</p>}
  </>;
}

function Placeholder({ label }: { label: string }) {
  return CONFIG.DEV_PLACEHOLDERS ? <div className={`${styles.placeholder} ${styles.tQuiet}`}>{label}</div> : null;
}

export const SceneContent = memo(function SceneContent({ scene, manifest, cueDismissed = false, nudge = false, onNext }: {
  scene: SceneConfig;
  manifest: AssetManifest;
  cueDismissed?: boolean;
  nudge?: boolean;
  onNext?: (event: MouseEvent<HTMLButtonElement>) => void;
}) {
  const lines = scene.text ?? [];

  switch (scene.kind) {
    case "quietBlank":
      return null;

    case "cover":
      return <>
        <h1 className={`${styles.tDisplay} ${styles.coverTitle}`}>
          <span className={styles.line}>Hi</span>
          <span className={styles.line}>Akanksha,</span>
        </h1>
        {lines[1] && <p className={`${styles.tQuiet} ${styles.coverSub}`}>{lines[1]}</p>}
        {onNext && <ScrollCue dismissed={cueDismissed} nudge={nudge} onNext={onNext} />}
      </>;

    case "table":
      return <>
        {scene.label && <p className={`${styles.tQuiet} ${styles.tabular}`}>{scene.label}</p>}
        {lines[0] && <p className={styles.tBody}>{lines[0]}</p>}
        {manifest.table ? (
          <MediaPhoto src={`/assets/photos/${manifest.table.file}`} {...manifest.table} square />
        ) : <Placeholder label="Table photograph" />}
      </>;

    case "photo": {
      const photo = manifest.memory;
      return photo ? <MediaPhoto src={`/assets/photos/${photo.file}`} {...photo} /> : null;
    }

    case "apology":
      return <>
        {manifest.apology ? <MediaPhoto src={`/assets/photos/${manifest.apology.file}`} {...manifest.apology} /> : <Placeholder label="Photograph" />}
        {lines[0] && <p className={styles.tBody}>{lines[0]}</p>}
      </>;

    case "achievement":
      return <>
        <Art name="trophy" />
        <p className={styles.tQuiet}>{lines[0]}</p>
        <h2 className={styles.tDisplay}>{lines[1]}</h2>
      </>;

    case "ending":
      return <>
        {manifest.birthday && <MediaPhoto src={`/assets/photos/${manifest.birthday.file}`} {...manifest.birthday} hero />}
        <div className={styles.endText}>
          <h2 className={`${styles.tDisplay} ${styles.endTitle}`}>
            <span className={styles.line}>Happy birthday,</span>
            <span className={styles.line}>Akanksha.</span>
          </h2>
          <p className={`${styles.tQuiet} ${styles.endSign}`}>{lines[1]}</p>
        </div>
      </>;

    default: {
      const filmSrc = scene.still === "still2" ? manifest.still2 : manifest.still;
      const filmAlt = scene.still === "still2"
        ? "Peter Kavinsky and Lara Jean facing each other on the lacrosse field in To All the Boys I've Loved Before"
        : "Kat and Patrick facing each other in 10 Things I Hate About You";
      const filmFocal = scene.still === "still2" ? ASSETS.still2Focal : ASSETS.stillFocal;
      return <>
        {scene.art && <Art name={scene.art} />}
        {scene.on?.wheelchair && <Art name="wheelchair" />}
        {scene.kind === "film" && (filmSrc ? (
          <MediaPhoto src={filmSrc} alt={filmAlt} focal={filmFocal} />
        ) : <Placeholder label="Film still" />)}
        {lines.map((line) => (
          <p className={styles.tBody} key={line}>{line}</p>
        ))}
      </>;
    }
  }
});
