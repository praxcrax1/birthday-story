"use client";

import { useEffect, useState, type RefObject } from "react";

export function useScenes(ids: readonly string[], deckRef: RefObject<HTMLElement | null>) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [visibleIndex, setVisibleIndex] = useState<number | null>(0);
  const [leftCover, setLeftCover] = useState(false);
  const [seenIds, setSeenIds] = useState<ReadonlySet<string>>(() => new Set(ids[0] ? [ids[0]] : []));

  useEffect(() => {
    const deckEl = deckRef.current;
    if (!deckEl) return;

    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((node): node is HTMLElement => Boolean(node));

    const ratios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        }
        let bestId: string | null = null;
        let bestRatio = 0;
        for (const [id, ratio] of ratios) {
          if (ratio >= 0.6 && ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }
        if (bestId) {
          if (bestId !== ids[0]) setLeftCover(true);
          const idx = ids.indexOf(bestId);
          if (idx >= 0) {
            setVisibleIndex(idx);
            setActiveIndex(idx);
            setSeenIds((prev) => {
              if (prev.has(bestId)) return prev;
              const next = new Set(prev);
              next.add(bestId);
              return next;
            });
          }
        } else {
          if ((ratios.get(ids[0]) ?? 1) < 0.6) setLeftCover(true);
          setVisibleIndex(null);
        }
      },
      { root: deckEl, threshold: [0, 0.25, 0.6, 0.85, 1] },
    );

    elements.forEach((element) => observer.observe(element));

    const measure = () => {
      for (const element of elements) {
        element.dataset.long = String(element.scrollHeight > element.clientHeight + 1);
      }
    };
    const resize = new ResizeObserver(measure);
    elements.forEach((element) => resize.observe(element));
    window.addEventListener("resize", measure);
    measure();

    return () => {
      observer.disconnect();
      resize.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [deckRef, ids]);

  return { activeIndex, visibleIndex, leftCover, seenIds };
}
