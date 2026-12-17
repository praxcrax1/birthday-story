"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CONFIG } from "@/config/settings";

export type AudioFade = { target: number; ms: number };

function getAudioContextCtor(): typeof AudioContext | undefined {
  if (typeof window === "undefined") return undefined;
  return window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
}

export function useAudio(src: string | null, fade: AudioFade) {
  const ref = useRef<HTMLAudioElement>(null);
  const ctx = useRef<AudioContext | null>(null);
  const gain = useRef<GainNode | null>(null);
  const source = useRef<MediaElementAudioSourceNode | null>(null);
  const unlocked = useRef(false);
  const pending = useRef(false);
  const want = useRef(true);
  const fadeRef = useRef(fade);
  const [soundOn, setSoundOn] = useState(true);
  const [locked, setLocked] = useState(true);
  const [failed, setFailed] = useState(false);

  const ramp = useCallback((to: number, ms: number) => {
    const c = ctx.current;
    const g = gain.current;
    if (!c || !g) return;
    const now = c.currentTime;
    g.gain.cancelScheduledValues(now);
    g.gain.setValueAtTime(g.gain.value, now);
    g.gain.linearRampToValueAtTime(to, now + Math.max(ms, 30) / 1000);
  }, []);

  const graph = useCallback(() => {
    if (!ctx.current) {
      const Ctor = getAudioContextCtor();
      if (!Ctor || !ref.current) return null;
      const c = new Ctor();
      const g = c.createGain();
      g.gain.value = 0;
      const s = c.createMediaElementSource(ref.current);
      s.connect(g);
      g.connect(c.destination);
      ref.current.volume = 1;
      ctx.current = c;
      gain.current = g;
      source.current = s;
    }
    return ctx.current;
  }, []);

  const fail = useCallback(() => {
    unlocked.current = false;
    pending.current = false;
    ref.current?.pause();
    setLocked(true);
    setFailed(true);
  }, []);

  const syncMediaSession = useCallback(() => {
    if (typeof navigator === "undefined" || !("mediaSession" in navigator)) return;
    try {
      if (typeof MediaMetadata !== "undefined" && !navigator.mediaSession.metadata) {
        navigator.mediaSession.metadata = new MediaMetadata({
          title: "For Akanksha",
          artwork: [
            { src: new URL("/assets/cover-art-192.png", window.location.origin).href, sizes: "192x192", type: "image/png" },
            { src: new URL("/assets/cover-art-512.png", window.location.origin).href, sizes: "512x512", type: "image/png" },
          ],
        });
      }
      navigator.mediaSession.playbackState = unlocked.current && want.current && !ref.current?.paused ? "playing" : "paused";
    } catch {}
  }, []);

  // Unlock strictly synchronously inside click/keydown gestures (no awaits before play).
  const unlock = useCallback(() => {
    const a = ref.current;
    if (!a || !src || failed || document.hidden || unlocked.current || pending.current) return;
    pending.current = true;
    if (!a.getAttribute("src")) a.src = src;
    try {
      const session = (navigator as unknown as { audioSession?: { type?: string } }).audioSession;
      if (session) session.type = "playback";
    } catch {}
    const c = graph();
    if (!c) {
      pending.current = false;
      fail();
      return;
    }
    const resumed = c.resume();
    const played = a.play();
    Promise.all([resumed, played])
      .then(() => {
        pending.current = false;
        if (c.state !== "running") throw new Error("suspended");
        unlocked.current = true;
        setLocked(false);
        ramp(want.current ? fadeRef.current.target : 0, Math.max(fadeRef.current.ms, CONFIG.AUDIO_COVER_FADE_MS));
        syncMediaSession();
      })
      .catch(() => {
        pending.current = false;
        unlocked.current = false;
        setLocked(true);
      });
  }, [fail, failed, graph, ramp, src, syncMediaSession]);

  useEffect(() => {
    fadeRef.current = fade;
    if (unlocked.current) ramp(want.current ? fade.target : 0, fade.ms);
  }, [fade, ramp]);

  useEffect(() => {
    if (!src || failed) return;
    const onGesture = (event: Event) => {
      if (unlocked.current) return;
      if (event instanceof KeyboardEvent && (event.key === "Escape" || event.key === "Tab")) return;
      if ((event.target as Element | null)?.closest?.("[data-sound-toggle]")) return;
      unlock();
    };
    const warm = () => {
      const a = ref.current;
      if (a && !a.getAttribute("src")) {
        a.src = src;
        a.load();
      }
    };
    const onVisible = () => {
      const c = ctx.current;
      if (!c || document.hidden || !unlocked.current) return;
      c.resume()
        .then(() => {
          if (c.state !== "running" || ref.current?.paused) {
            unlocked.current = false;
            setLocked(true);
          } else {
            ramp(want.current ? fadeRef.current.target : 0, 350);
          }
        })
        .catch(() => {
          unlocked.current = false;
          setLocked(true);
        });
    };
    window.addEventListener("click", onGesture, true);
    window.addEventListener("keydown", onGesture, true);
    window.addEventListener("touchstart", warm, { passive: true, once: true });
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      window.removeEventListener("click", onGesture, true);
      window.removeEventListener("keydown", onGesture, true);
      window.removeEventListener("touchstart", warm);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [failed, ramp, src, unlock]);

  useEffect(() => {
    if (!src || failed || typeof navigator === "undefined" || !("mediaSession" in navigator)) return;
    try {
      navigator.mediaSession.setActionHandler("play", () => {
        if (!unlocked.current) return;
        want.current = true;
        setSoundOn(true);
        void ctx.current?.resume().catch(() => {});
        void ref.current?.play().catch(() => {});
        ramp(fadeRef.current.target, 350);
        syncMediaSession();
      });
      navigator.mediaSession.setActionHandler("pause", () => {
        if (!unlocked.current) return;
        want.current = false;
        setSoundOn(false);
        ramp(0, 350);
        ref.current?.pause();
        syncMediaSession();
      });
    } catch {}
    return () => {
      try {
        navigator.mediaSession.setActionHandler("play", null);
        navigator.mediaSession.setActionHandler("pause", null);
      } catch {}
    };
  }, [failed, ramp, src, syncMediaSession]);

  useEffect(() => () => {
    source.current?.disconnect();
    gain.current?.disconnect();
    void ctx.current?.close().catch(() => {});
  }, []);

  const toggle = useCallback(() => {
    if (!unlocked.current) {
      want.current = true;
      setSoundOn(true);
      unlock();
      return;
    }
    want.current = !want.current;
    setSoundOn(want.current);
    if (want.current && ref.current?.paused) {
      void ctx.current?.resume().catch(() => {});
      void ref.current.play().catch(() => {});
    }
    ramp(want.current ? fadeRef.current.target : 0, 350);
    syncMediaSession();
  }, [ramp, syncMediaSession, unlock]);

  return {
    ref,
    fail,
    available: Boolean(src) && !failed,
    soundOn: soundOn && !locked,
    locked,
    unlock,
    toggle,
  };
}
