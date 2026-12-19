"use client";

import { useEffect, useRef } from "react";
import { CONFIG } from "@/config/settings";
import styles from "./Story.module.css";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  angle: number;
  spin: number;
  spawnAt: number;
};

type ConfettiProps = {
  count: number;
  mode: "trophy" | "strip" | "top" | "tiles";
  origin?: { x: number; y: number };
  onDone: () => void;
};

const WORDLE_CONFETTI = ["#538d4e", "#b59f3b", "#ffffff", "#818384"] as const;

export function Confetti({ count, mode, origin, onDone }: ConfettiProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      onDone();
      return;
    }

    let frame = 0;
    const start = performance.now();
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      canvas.width = Math.round(window.innerWidth * ratio);
      canvas.height = Math.round(window.innerHeight * ratio);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const duration = CONFIG.CONFETTI_DURATION_MS;
    const burstOrigin = origin ?? { x: window.innerWidth * 0.5, y: window.innerHeight * 0.34 };
    const half = Math.ceil(count / 2);

    const particles: Particle[] = Array.from({ length: count }, (_, i) => {
      const size = 6 + Math.random() * 4;
      if (mode === "trophy") {
        const spreadAngle = -Math.PI / 2 + (Math.random() - 0.5) * 1.9;
        const speed = 4 + Math.random() * 4.5;
        return {
          x: burstOrigin.x + (Math.random() - 0.5) * 28,
          y: burstOrigin.y + (Math.random() - 0.5) * 8,
          vx: Math.cos(spreadAngle) * speed,
          vy: Math.sin(spreadAngle) * speed,
          size,
          color: WORDLE_CONFETTI[i % WORDLE_CONFETTI.length],
          angle: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 0.14,
          spawnAt: i < half ? 0 : 120,
        };
      }
      if (mode === "tiles") {
        const spreadAngle = (Math.random() - 0.5) * Math.PI * 1.1;
        const speed = 2.0 + Math.random() * 2.8;
        return {
          x: burstOrigin.x + (Math.random() - 0.5) * 140,
          y: burstOrigin.y + (Math.random() - 0.5) * 18,
          vx: Math.sin(spreadAngle) * speed,
          vy: 0.4 + Math.random() * 1.8,
          size: 5 + Math.random() * 4,
          color: WORDLE_CONFETTI[i % WORDLE_CONFETTI.length],
          angle: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 0.14,
          spawnAt: i < half ? 0 : 100,
        };
      }
      if (mode === "top") {
        // Constrained strictly inside top 35% of viewport, fading before text
        return {
          x: window.innerWidth * (0.08 + Math.random() * 0.84),
          y: -10 - Math.random() * 40,
          vx: (Math.random() - 0.5) * 2.2,
          vy: 1.4 + Math.random() * 2.1,
          size: 5 + Math.random() * 4,
          color: WORDLE_CONFETTI[i % WORDLE_CONFETTI.length],
          angle: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 0.1,
          spawnAt: Math.random() * 450,
        };
      }
      return {
        x: window.innerWidth * (0.15 + Math.random() * 0.7),
        y: window.innerHeight * 0.22,
        vx: (Math.random() - 0.5) * 7,
        vy: -2.5 - Math.random() * 5,
        size,
        color: WORDLE_CONFETTI[i % WORDLE_CONFETTI.length],
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.12,
        spawnAt: 0,
      };
    });

    let previous = start;
    const draw = (now: number) => {
      const elapsed = now - start;
      const step = Math.min((now - previous) / 16.7, 2);
      previous = now;
      context.clearRect(0, 0, window.innerWidth, window.innerHeight);

      for (const p of particles) {
        if (elapsed < p.spawnAt) continue;
        p.x += p.vx * step;
        p.y += p.vy * step;
        p.angle += p.spin * step;
        if (mode === "tiles") {
          p.vy = p.vy * 0.992 + 0.09 * step;
          p.vx *= 0.985;
        } else if (mode === "top") {
          p.vy = p.vy * 0.996 + 0.04 * step;
        } else {
          p.vy = p.vy * 0.992 + 0.12 * step;
          p.vx *= 0.988;
        }

        const life = (elapsed - p.spawnAt) / (duration - p.spawnAt);
        let alpha = life < 0.75 ? 1 : Math.max(0, 1 - (life - 0.75) / 0.25);
        if (mode === "top") {
          const fadeStart = window.innerHeight * 0.18;
          const fadeEnd = window.innerHeight * 0.34;
          const yAlpha = p.y <= fadeStart ? 1 : Math.max(0, 1 - (p.y - fadeStart) / (fadeEnd - fadeStart));
          alpha = Math.min(alpha, yAlpha);
        }
        if (alpha <= 0) continue;

        context.save();
        context.globalAlpha = alpha;
        context.translate(p.x, p.y);
        context.rotate(p.angle);
        context.fillStyle = p.color;
        context.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        context.restore();
      }

      if (elapsed < duration) frame = requestAnimationFrame(draw);
      else onDone();
    };
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, [count, mode, onDone, origin]);

  return <canvas ref={canvasRef} className={styles.confetti} aria-hidden="true" />;
}
