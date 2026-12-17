"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useMemo, useRef, useState, type SyntheticEvent } from "react";
import { Button } from "@/components/ui/button";
import { Confetti } from "@/components/Confetti";
import { Progress } from "@/components/Progress";
import { SceneContent } from "@/components/scenes/SceneContent";
import { SoundIcon } from "@/components/illustrations/Illustrations";
import type { AssetManifest } from "@/config/assets.config";
import { CONFIG } from "@/config/settings";
import { STORY } from "@/config/story.config";
import { useAudio } from "@/hooks/useAudio";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useScenes } from "@/hooks/useScenes";
import styles from "./Story.module.css";

const Grainient = dynamic(() => import("./ui/Grainient"), { ssr: false });
const Particles = dynamic(() => import("./ui/Particles"), { ssr: false });
const GRAINIENT_COLORS = ["#080506", "#12070a", "#2c0b15", "#19080d", "#090506"];
const PARTICLE_COLORS = ["#fff5f7", "#f6c1cf", "#fff1d6"];
const PARTICLE_STYLE = { position: "absolute", inset: 0, pointerEvents: "none" } as const;

export function Story({ manifest }: { manifest: AssetManifest }) {
  const deckRef = useRef<HTMLElement>(null);
  const scenes = useMemo(() => STORY.filter(scene => scene.kind !== "photo" || manifest.memory), [manifest.memory]);
  const ids = useMemo(() => scenes.map(scene => scene.id), [scenes]);
  const { activeIndex, visibleIndex, leftCover, seenIds } = useScenes(ids, deckRef);
  const active = scenes[activeIndex];
  const quiet = active.chapter === 3;
  const flatBackdrop = quiet && active.kind !== "apology";
  const ending = active.kind === "ending";
  const progressTheme = ending ? "light" : quiet ? "apology" : "default";
  const labels = STORY.find(s => s.kind === "cover")!.text!;
  const reduced = useReducedMotion();
  const audioTarget = active.on?.audio ?? 0;
  const audioFadeMs = active.chapter === 1
    ? 1500
    : active.chapter === 3
      ? CONFIG.AUDIO_QUIET_FADE_MS
      : active.chapter === 4
        ? CONFIG.AUDIO_RETURN_FADE_MS
        : CONFIG.AUDIO_COVER_FADE_MS;
  const audioFade = useMemo(() => ({ target: audioTarget, ms: audioFadeMs }), [audioTarget, audioFadeMs]);
  const audio = useAudio(manifest.audio, audioFade);
  const { soundOn, toggle, unlock } = audio;
  const fired = useRef(new Set<string>());
  const [gated, setGated] = useState(true);
  const [nudge, setNudge] = useState(false);
  const nudgeTimerRef = useRef(0);
  const [showHint, setShowHint] = useState(false);
  const [endingSoundVisible, setEndingSoundVisible] = useState(false);
  const soundHiddenOnEnding = ending && !endingSoundVisible;

  const begin = useCallback((event?: SyntheticEvent) => {
    if ((event?.target as Element | undefined)?.closest?.("[data-sound-toggle]")) return;
    unlock();
    setGated(false);
    const deck = deckRef.current;
    if (deck) {
      deck.dataset.gated = "false";
      deck.scrollBy({
        top: deck.clientHeight,
        behavior: reduced ? "auto" : "smooth",
      });
    }
  }, [reduced, unlock]);

  useEffect(() => {
    if (!gated) return;
    const deck = deckRef.current;
    if (!deck) return;
    let startY: number | null = null;
    let nudgedTouch = false;
    const triggerNudge = () => {
      setNudge(true);
      clearTimeout(nudgeTimerRef.current);
      nudgeTimerRef.current = window.setTimeout(() => setNudge(false), 700);
    };
    const onTouchStart = (event: TouchEvent) => {
      startY = event.touches[0]?.clientY ?? null;
      nudgedTouch = false;
    };
    const onTouchMove = (event: TouchEvent) => {
      const y = event.touches[0]?.clientY;
      if (!nudgedTouch && startY !== null && y !== undefined && Math.abs(startY - y) > 12) {
        nudgedTouch = true;
        triggerNudge();
      }
    };
    const onWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaY) > 0) triggerNudge();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.target as Element | null)?.closest?.("button")) return;
      if (["ArrowDown", "PageDown", " ", "Enter"].includes(event.key)) {
        event.preventDefault();
        begin();
      }
    };
    deck.addEventListener("touchstart", onTouchStart, { passive: true });
    deck.addEventListener("touchmove", onTouchMove, { passive: true });
    deck.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    return () => {
      deck.removeEventListener("touchstart", onTouchStart);
      deck.removeEventListener("touchmove", onTouchMove);
      deck.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKeyDown);
      clearTimeout(nudgeTimerRef.current);
    };
  }, [begin, gated]);

  useEffect(() => {
    if (!leftCover || !audio.locked || quiet || !audio.available) return;
    const showTimer = window.setTimeout(() => setShowHint(true), 1200);
    const hideTimer = window.setTimeout(() => setShowHint(false), 6200);
    return () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(hideTimer);
    };
  }, [audio.available, audio.locked, leftCover, quiet]);
  const hintVisible = showHint && !gated && audio.locked && !quiet && audio.available && !soundHiddenOnEnding;
  const [burst, setBurst] = useState<{
    scene: string;
    count: number;
    mode: "trophy" | "strip";
    origin?: { x: number; y: number };
  } | null>(null);
  const finishBurst = useCallback(() => setBurst(null), []);
  const handleSoundButtonClick = useCallback(() => {
    if (ending && !endingSoundVisible) {
      setEndingSoundVisible(true);
      return;
    }
    toggle();
  }, [ending, endingSoundVisible, toggle]);

  const handleDeckScroll = useCallback(() => {
    if (!ending && endingSoundVisible) {
      setEndingSoundVisible(false);
    }
  }, [ending, endingSoundVisible]);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    history.scrollRestoration = "manual";
    deckRef.current?.scrollTo(0, 0);
    deckRef.current?.focus({ preventScroll: true });
    const sync = () => setVisible(!document.hidden);
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, []);

  useEffect(() => {
    const kind = active.on?.confetti;
    if (!visible || reduced || !kind || visibleIndex !== activeIndex || fired.current.has(active.id)) {
      if (!kind) setBurst(null);
      return;
    }
    if (kind === "achievement") {
      const timer = window.setTimeout(() => {
        fired.current.add(active.id);
        const svgRect = document.querySelector(`#${active.id} svg`)?.getBoundingClientRect();
        const origin = svgRect
          ? { x: svgRect.left + svgRect.width * 0.5, y: svgRect.top + svgRect.height * 0.24 }
          : undefined;
        setBurst({ scene: active.id, count: CONFIG.CONFETTI_ACHIEVEMENT, mode: "trophy", origin });
      }, 1200);
      return () => window.clearTimeout(timer);
    }
    fired.current.add(active.id);
    setBurst({ scene: active.id, count: CONFIG.CONFETTI_FINAL, mode: "strip" });
  }, [active, activeIndex, reduced, visible, visibleIndex]);

  return <>
    <div aria-hidden="true" className={styles.backdrop}>
      <div className={styles.backdropLayer}>
        {visible && !reduced && <>
          <Grainient
            colors={GRAINIENT_COLORS}
            type="linear"
            angle={145}
            speed={0.18}
            flow={0.42}
            softness={1.1}
            silk={0.22}
            grainAmount={0.055}
            grainSize={1.3}
            grainAnimated={false}
            contrast={1.04}
            saturation={0.92}
            interactive={false}
            clickSwirl={false}
            intro={false}
            dpr={1}
          />
          <Particles
            particleColors={PARTICLE_COLORS}
            particleCount={200}
            particleSpread={10}
            speed={0.1}
            particleBaseSize={240}
            glow={0.5}
            twinkle={0.45}
            opacity={0.78}
            moveParticlesOnHover
            hoverEffect="parallax"
            clickBurst={false}
            shape="heart"
            intro={false}
            pixelRatio={1}
            paused={flatBackdrop || ending}
            style={PARTICLE_STYLE}
          />
        </>}
      </div>
      <div className={styles.quietBackdrop} data-active={flatBackdrop} />
    </div>
    {manifest.audio && <audio ref={audio.ref} src={manifest.audio} loop preload="auto" onError={audio.fail} />}
    {audio.available && !quiet && <>
      <Button
        variant="ghost"
        size="icon"
        data-sound-toggle="true"
        data-theme={ending ? "light-photo" : undefined}
        data-ending-hidden={soundHiddenOnEnding ? "true" : undefined}
        data-hint={hintVisible ? "true" : undefined}
        className={styles.soundToggle}
        onClick={handleSoundButtonClick}
        aria-label={soundHiddenOnEnding ? "Show sound control" : "Sound"}
        aria-pressed={soundHiddenOnEnding ? undefined : soundOn}
      >
        <SoundIcon enabled={soundOn} />
      </Button>
      <span className={`${styles.tQuiet} ${styles.soundHint}`} data-theme={ending ? "light-photo" : undefined} data-show={hintVisible} aria-hidden="true">
        Tap for sound
      </span>
    </>}
    <Progress index={activeIndex} total={scenes.length} theme={progressTheme} />
    <main ref={deckRef} tabIndex={0} className={styles.deck} data-gated={gated} onScroll={handleDeckScroll}>
      {scenes.map((scene, index) => (
        <section
          key={scene.id}
          id={scene.id}
          tabIndex={-1}
          aria-label={scene.kind === "cover" ? labels[0] : undefined}
          className={styles.scene}
          data-chapter={scene.chapter}
          data-kind={scene.kind}
          data-theme={scene.kind === "ending" ? "light-photo" : undefined}
          data-active={visibleIndex === index ? "true" : "false"}
          data-seen={seenIds.has(scene.id) ? "true" : "false"}
          onClick={
            scene.kind === "cover" && gated
              ? begin
              : scene.kind === "ending" && endingSoundVisible
                ? () => setEndingSoundVisible(false)
                : undefined
          }
        >
          <SceneContent
            scene={scene}
            manifest={manifest}
            cueDismissed={scene.kind === "cover" ? !gated || leftCover : undefined}
            nudge={scene.kind === "cover" ? nudge : undefined}
            onNext={scene.kind === "cover" ? begin : undefined}
          />
        </section>
      ))}
    </main>
    {burst && burst.scene === active.id && visible && !reduced && (
      <Confetti key={burst.scene} count={burst.count} mode={burst.mode} origin={burst.origin} onDone={finishBurst} />
    )}
  </>;
}
