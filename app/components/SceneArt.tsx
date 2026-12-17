"use client";

import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import "./SceneArt.css";

/* Ember-ink scene art. Usage: <SceneArt scene="badminton" />
   scene: badminton | pasta | dessert | trophy | wheelchair */

export type SceneArtName = "badminton" | "pasta" | "dessert" | "trophy" | "wheelchair";

export interface SceneArtProps {
  scene: SceneArtName;
  size?: number;
}

// stroked path(s): k = l (line) | t (pressure) | g (gold hatch) | c (crimson)
const S = (k: "l" | "t" | "g" | "c", i: number, ...ds: string[]) =>
  ds.map((d) => (
    <path key={k + d} d={d} pathLength={1} className={`${k} d`} style={{ "--i": i } as CSSProperties} />
  ));

// soft filled shape
const F = (d: string, i: number, fill: string, o = 1) => (
  <g style={{ opacity: o }}>
    <path d={d} className="f" style={{ fill, "--i": i } as CSSProperties} />
  </g>
);

function BadmintonArt({ clipId }: { clipId: string }) {
  return (
    <>
      <g transform="rotate(-35 44 42)">
        <clipPath id={clipId}><ellipse cx="44" cy="42" rx="17" ry="24" /></clipPath>
        <g clipPath={`url(#${clipId})`}>
          {S("g", 4, ...[32, 38, 44, 50, 56].map((x) => `M${x} 14V70`))}
          {S("g", 5, ...[24, 31, 38, 45, 52, 59].map((y) => `M20 ${y}H68`))}
        </g>
        {S("l", 0, "M44 15C71 15 71 69 44 69C17 69 17 15 44 15Z", "M44 18.5C66 19 66 65 44 65.5C22 65 22 19 44 18.5")}
        {S("t", 1, "M62 30C68 46 60 69 44 69")}
        {S("l", 2, "M35 66Q43 73 43 82", "M53 66Q45 73 45 82", "M44 80V89")}
        {F("M40.5 89H47.5L48 111Q44 115 40 111Z", 6, "#B0243F")}
        {S("l", 3, "M40.5 89H47.5L48 111Q44 115 40 111Z")}
        {S("g", 7, "M40.5 95L47.5 92M40.3 101L47.8 98M40.2 107L47.9 104")}
      </g>
      <g transform="translate(91 29) rotate(40)">
        {F("M-7 8C-6 18 6 18 7 8Z", 6, "#B0243F")}
        {S("l", 4, "M-7 8C-6 18 6 18 7 8Z", "M-6 8L-15-18", "M-2 8L-5-21", "M2 8L5-21", "M6 8L15-18")}
        {S("l", 5, "M-15-18Q-10-25-5-21Q0-27 5-21Q10-25 15-18")}
        {S("g", 6, "M-10-4Q0 1 10-4", "M-12-10Q0-5 12-10")}
      </g>
      {S("g", 8, "M80 49Q74 56 66 58", "M91 54Q86 62 79 66")}
    </>
  );
}

const staticScenes = {
  pasta: (
    <>
      {F("M14 62C16 90 36 103 60 103S104 90 106 62C90 72 30 72 14 62Z", 5, "#B0243F", 0.14)}
      {S("l", 0, "M14 62C30 56 90 56 106 62C90 70 30 70 14 62")}
      {S("t", 1, "M14 62C16 90 36 103 60 103S104 90 106 62")}
      {S("l", 2, "M45 103Q60 110 75 103")}
      {S("c", 3, "M17 73C36 85 84 85 103 73")}
      {S("g", 7, "M88 87L96 78M82 93L94 81M76 97L86 88")}
      {S("l", 3, "M24 61C26 46 40 39 56 41C62 35 90 41 96 61")}
      {S("g", 4, "M29 60C34 46 56 46 58 56S40 62 44 52S70 41 78 52S68 65 62 56S80 46 90 60", "M34 62C40 52 52 66 66 62S80 54 86 63")}
      {F("M37 52C38 41 54 41 55 52Q46 55 37 52Z", 6, "#D4B483", 0.35)}
      {S("l", 5, "M37 52C38 41 54 41 55 52Q46 55 37 52Z", "M43 54Q42 59 45 61M49 54Q50 59 48 61")}
      {S("l", 5, "M76 50L99 24Q103 21 105 24T103 30L81 53C78 62 65 66 66 60S70 49 76 50Z")}
      {S("g", 8, "M46 33C38 25 52 20 45 10", "M62 34C55 26 69 19 62 7")}
    </>
  ),

  dessert: (
    <>
      {F("M22 58C24 82 42 89 60 89S96 82 98 58Q60 68 22 58Z", 5, "#B0243F", 0.14)}
      {S("l", 0, "M22 58C36 52 84 52 98 58C86 64 34 64 22 58")}
      {S("t", 1, "M22 58C24 82 42 89 60 89S96 82 98 58")}
      {S("l", 2, "M58 89Q60 99 56 107M62 89Q60 99 64 107", "M38 112C44 105 76 105 82 112C70 116 50 116 38 112Z")}
      {S("l", 3, "M29 57C24 42 38 35 49 41Q57 45 57 57", "M63 57Q63 45 72 41C83 35 96 43 91 57")}
      {S("l", 4, "M43 42C40 28 50 22 60 22S80 29 77 43Q70 47 66 41Q61 47 55 42Q50 47 43 42")}
      {S("g", 7, "M33 50Q35 43 43 42M84 52L89 47M80 49L87 43M66 32L73 30M68 37L74 35M31 70Q36 80 47 83")}
      {F("M60 11a6.5 6.5 0 1 1-.1 0Z", 6, "#B0243F")}
      {S("c", 5, "M60 11a6.5 6.5 0 1 1-.1 0Z")}
      {S("g", 8, "M61 12Q65 1 77 3")}
    </>
  ),

  trophy: (
    <>
      {F("M36 22H84C84 50 74 66 60 66S36 50 36 22Z", 5, "#D4B483", 0.13)}
      {S("l", 0, "M34 22C46 17 74 17 86 22C74 26 46 26 34 22")}
      {S("t", 1, "M36 23C36 50 46 66 60 66S84 50 84 23")}
      {S("l", 2, "M36 27C19 22 18 50 42.5 54M36.3 33C27 31 27 45 39.5 47", "M84 27C101 22 102 50 77.5 54M83.7 33C93 31 93 45 80.5 47")}
      {S("l", 3, "M56 66Q60 80 49 88H71Q60 80 64 66", "M42 88H78V96H42ZM34 96H86V108H34Z")}
      {F("M60 31L63.2 39.1L71.9 39.6L65.2 45.2L67.4 53.6L60 48.9L52.6 53.6L54.8 45.2L48.1 39.6L56.8 39.1Z", 6, "#B0243F")}
      {S("c", 4, "M60 31L63.2 39.1L71.9 39.6L65.2 45.2L67.4 53.6L60 48.9L52.6 53.6L54.8 45.2L48.1 39.6L56.8 39.1Z", "M49 102H71")}
      {S("g", 7, "M77 28Q77 45 69 57M73 29Q73 42 68 50")}
      {S("g", 8, "M28 92C10 80 8 60 14 46M92 92C110 80 112 60 106 46")}
      {S("g", 9, "M20 84q-10 0-11-6q8-1 11 6M13 70q-9-3-8-10q7 2 8 10M12 56q-6-6-2-11q5 4 2 11", "M100 84q10 0 11-6q-8-1-11 6M107 70q9-3 8-10q-7 2-8 10M108 56q6-6 2-11q-5 4-2 11")}
    </>
  ),

  wheelchair: (
    <>
      {S("t", 0, "M44 48C81 48 81 104 44 104S7 48 44 48Z")}
      {S("l", 1, "M44 53C74 53 74 99 44 99S14 53 44 53", "M44 72a4 4 0 1 1-.1 0")}
      {S("g", 4, "M44 53V99M21 76H67M28 60L60 92M60 60L28 92M35 55L53 97M53 55L35 97M23 67L65 85M65 67L23 85")}
      {S("t", 2, "M21 21H30Q33 22 33 26L39 62H78")}
      {S("l", 3, "M35 43H68V61", "M76 62L89 88L104 93", "M80 70L83 96", "M84 89a8 8 0 1 1-.1 0")}
      {F("M39 57H76V62H40Z", 6, "#B0243F")}
      {F("M27 22C15 8 10 27 27 22C40 6 46 27 27 22Z", 7, "#B0243F", 0.5)}
      {S("c", 6, "M27 22C15 8 10 27 27 22C40 6 46 27 27 22Z", "M27 23Q21 30 22 39M28 23Q36 29 35 37")}
      {S("g", 8, "M12 109H108M28 113H80")}
    </>
  ),
};

export default function SceneArt({ scene, size = 152 }: SceneArtProps) {
  const ref = useRef<SVGSVGElement>(null);
  const [on, setOn] = useState(false);
  const clipId = useId();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setOn(true);
          io.disconnect();
        }
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <svg ref={ref} className={`sa${on ? " on" : ""}`} width={size} height={size} viewBox="0 0 120 120" aria-hidden="true">
      {scene === "badminton" ? <BadmintonArt clipId={clipId} /> : staticScenes[scene]}
    </svg>
  );
}
