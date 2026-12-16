"use client";

import { animate } from "motion";
import { useEffect, useRef } from "react";

// React Bits CountUp, retaining the simple count and the accessible final value.
export default function CountUp({ line, active, reduced }: { line: string; active: boolean; reduced: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const end = parseInt(line, 10);
  useEffect(() => {
    const element = ref.current;
    if (!active || reduced || !element) return;
    const duration = parseFloat(getComputedStyle(element).getPropertyValue("--dur-in")) / 1000;
    const controls = animate(0, end, { duration, ease: "easeOut", onUpdate(value) { element.textContent = String(Math.round(value)); } });
    return () => { controls.stop(); element.textContent = String(end); };
  }, [active, reduced, end]);
  return <><span className="sr-only">{line}</span><span aria-hidden="true"><span ref={ref}>{end}</span>{line.slice(String(end).length)}</span></>;
}
