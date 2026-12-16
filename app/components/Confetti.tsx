"use client";

import { useEffect, useRef } from "react";
import { CONFIG } from "@/config/settings";
import styles from "./Story.module.css";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  width: number;
  height: number;
  color: string;
  angle: number;
  spin: number;
  spawnAt: number;
};

type ConfettiProps = {
  count: number;
  mode: "trophy" | "strip";
  origin?: { x: number; y: number };
  onDone: () => void;
};

const TROPHY_DURATION_MS = 2800;

export function Confetti({ count, mode, origin, onDone }: ConfettiProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) { onDone(); return; }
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
    const palette = getComputedStyle(canvas);
    const colorKeys = mode === "trophy"
      ? ["--crimson", "--ember", "--cream"]
      : ["--accent-bright", "--accent", "--text", "--ember"];
    const colors = colorKeys.map(key => palette.getPropertyValue(key).trim());
    const duration = mode === "trophy" ? TROPHY_DURATION_MS : CONFIG.CONFETTI_DURATION_MS;
    const burstOrigin = origin ?? { x: window.innerWidth * 0.24, y: window.innerHeight * 0.34 };
    const half = Math.ceil(count / 2);

    const particles: Particle[] = Array.from({ length: count }, (_, i) => {
      if (mode === "trophy") {
        const spreadAngle = -Math.PI / 2 + (Math.random() - 0.5) * 1.95;
        const speed = 3.8 + Math.random() * 4.2;
        const drift = (Math.random() - 0.35) * 1.3;
        return {
          x: burstOrigin.x + (Math.random() - 0.5) * 24,
          y: burstOrigin.y + (Math.random() - 0.5) * 6,
          vx: Math.cos(spreadAngle) * speed + drift,
          vy: Math.sin(spreadAngle) * speed,
          width: 2 + Math.random() * 2.5,
          height: Math.random() > 0.45 ? 2.5 : 8,
          color: colors[i % colors.length],
          angle: Math.random() * Math.PI,
          spin: (Math.random() - 0.5) * 0.14,
          spawnAt: i < half ? 0 : 120,
        };
      }
      return {
        x: window.innerWidth * (0.2 + Math.random() * 0.6),
        y: window.innerHeight * 0.27,
        vx: (Math.random() - 0.5) * 7,
        vy: -2 - Math.random() * 5,
        width: 2 + Math.random() * 3,
        height: Math.random() > .5 ? 2 : 9,
        color: colors[i % colors.length],
        angle: Math.random() * Math.PI,
        spin: 0,
        spawnAt: 0,
      };
    });

    let previous = start;
    const draw = (now: number) => {
      const elapsed = now - start;
      const step = Math.min((now - previous) / 16.7, 2);
      previous = now;
      context.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (const particle of particles) {
        if (elapsed < particle.spawnAt) continue;
        particle.x += particle.vx * step;
        particle.y += particle.vy * step;
        particle.angle += particle.spin * step;
        if (mode === "trophy") {
          particle.vy = particle.vy * 0.993 + 0.15 * step;
          particle.vx *= 0.986;
        } else {
          particle.vy += .085 * step;
          particle.vx *= .997;
        }

        let alpha = 1;
        if (mode === "trophy") {
          const life = (elapsed - particle.spawnAt) / (duration - particle.spawnAt);
          const timeAlpha = life < 0.72 ? 1 : Math.max(0, 1 - (life - 0.72) / 0.28);
          const bottomStart = window.innerHeight * 0.72;
          const bottomEnd = window.innerHeight * 0.96;
          const yAlpha = particle.y <= bottomStart ? 1 : Math.max(0, 1 - (particle.y - bottomStart) / (bottomEnd - bottomStart));
          alpha = Math.min(timeAlpha, yAlpha);
          if (alpha <= 0) continue;
        }

        context.save();
        context.globalAlpha = alpha;
        context.translate(particle.x, particle.y);
        context.rotate(particle.angle);
        context.fillStyle = particle.color;
        if (particle.height === 2 || particle.height === 2.5) {
          context.beginPath();
          context.arc(0, 0, particle.width / 2, 0, Math.PI * 2);
          context.fill();
        } else context.fillRect(0, 0, particle.width, particle.height);
        context.restore();
      }
      if (elapsed < duration) frame = requestAnimationFrame(draw);
      else onDone();
    };
    frame = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("resize", resize); };
  }, [count, mode, onDone, origin]);
  return <canvas ref={canvasRef} className={styles.confetti} aria-hidden="true" />;
}
