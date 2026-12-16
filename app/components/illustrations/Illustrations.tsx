"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./Illustrations.module.css";

type Drawing = "badminton" | "wheelchair" | "cake" | "pasta" | "dessert" | "trophy";

function cx(...parts: (string | false | undefined)[]) {
  return parts.filter(Boolean).join(" ");
}

function Badminton() {
  return <>
    <defs><clipPath id="bd-head"><ellipse cx="60" cy="38" rx="16.5" ry="22.5" /></clipPath></defs>
    <g transform="rotate(-35 60 60)">
      <g clipPath="url(#bd-head)" className={styles.s} strokeWidth="1">
        <path className={styles.d} d="M48 12V66M54 12V66M60 12V66M66 12V66M72 12V66" />
        <path className={styles.d} d="M40 22H80M40 30H80M40 38H80M40 46H80M40 54H80M40 62H80" />
      </g>
      <ellipse className={styles.d} cx="60" cy="38" rx="18" ry="24" />
      <path className={styles.d} d="M50.5 58.4C54 66 58 70 60 76M69.5 58.4C66 66 62 70 60 76" />
      <path className={styles.d} d="M60 76V88" />
      <rect className={cx(styles.d, styles.at)} x="57" y="88" width="6" height="16" rx="3" />
      <path className={cx(styles.d, styles.ac)} strokeWidth="1" d="M57.6 94L62.4 96M57.6 99L62.4 101" />
    </g>
    <g transform="translate(86 38) rotate(45)">
      <path className={cx(styles.f, styles.af)} d="M-4.5 0A4.5 4.5 0 0 0 4.5 0Z" />
      <path className={styles.d} d="M-4.5 -1L-11 -24M4.5 -1L11 -24M-1.5 -2L-3.5 -24M1.5 -2L3.5 -24" />
      <path className={styles.d} d="M-11 -24Q0 -28 11 -24" />
      <path className={cx(styles.d, styles.s)} d="M-7.6 -12Q0 -9.5 7.6 -12" />
    </g>
  </>;
}

function Pasta() {
  return <>
    <path className={cx(styles.d, styles.s)} d="M40 24C36 18 44 14 40 8M52 21C48 15 56 11 52 5" />
    <path className={styles.d} d="M20 61C22 42 40 33 60 33C80 33 98 42 100 61" />
    <path className={cx(styles.d, styles.s)} d="M33 54C40 44 54 42 62 47M44 60C52 51 70 50 78 56M72 42C80 44 86 50 88 57M36 63C44 58 52 59 58 63" />
    <path className={cx(styles.f, styles.af)} d="M53 37C54 32 66 32 67 37C67 41 53 41 53 37Z" />
    <path className={cx(styles.d, styles.at)} d="M60 32C60 27 66 25 70 26C69 31 65 33 60 32Z" />
    <path className={styles.d} d="M18 62C18 66.4 37 70 60 70C83 70 102 66.4 102 62" />
    <path className={styles.d} d="M18 62C18 88 38 104 60 104C82 104 102 88 102 62" />
    <path className={cx(styles.d, styles.ac)} strokeWidth="1.2" d="M19.8 73C40 80 80 80 100.2 73" />
    <path className={styles.d} d="M47 107H73" />
    <ellipse className={cx(styles.d, styles.bg)} cx="0" cy="0" rx="9" ry="5.5" transform="translate(74 47) rotate(-45)" />
    <path className={styles.d} d="M78.5 38.5L99 18C100.6 16.4 103.6 19.4 102 21L82 42" />
  </>;
}

function Dessert() {
  return <>
    <path className={styles.d} d="M39 58A11 11 0 0 1 61 58M59 58A11 11 0 0 1 81 58M49 47A11 11 0 0 1 71 47" />
    <path className={cx(styles.d, styles.ac, styles.s)} d="M52 43Q56 39 60 43T68 43" />
    <path className={styles.d} d="M30 58H90C90 78 76 88 60 88C44 88 30 78 30 58Z" />
    <path className={cx(styles.d, styles.s)} d="M36 63C37 71 42 77 48 80" />
    <path className={styles.d} d="M60 88V103" />
    <ellipse className={styles.d} cx="60" cy="106" rx="17" ry="3.5" />
    <circle className={cx(styles.f, styles.af)} cx="60" cy="33" r="4.5" />
    <path className={cx(styles.d, styles.ac)} d="M60 28.5C60 22 64 18 70 16" />
  </>;
}

function Trophy() {
  return <>
    <path className={styles.d} d="M38 20H82V44C82 58 72 68 60 68C48 68 38 58 38 44Z" />
    <path className={styles.d} d="M38 27H31C28 27 26.5 28.5 26.5 31C26.5 39 32 45 40 48" />
    <path className={styles.d} d="M82 27H89C92 27 93.5 28.5 93.5 31C93.5 39 88 45 80 48" />
    <path className={cx(styles.d, styles.s)} d="M44 28V42" />
    <path className={cx(styles.f, styles.af)} strokeWidth="1" d="M60 31L62.1 37.1L68.6 37.2L63.4 41.1L65.3 47.3L60 43.6L54.7 47.3L56.6 41.1L51.4 37.2L57.9 37.1Z" />
    <path className={styles.d} d="M60 68V82" />
    <path className={styles.d} d="M50 82H70L73 94H47Z" />
    <rect className={styles.d} x="40" y="94" width="40" height="9" rx="2.5" />
    <path className={cx(styles.d, styles.ac)} d="M50 98.5H70" />
  </>;
}

function Wheelchair() {
  return <>
    <path className={cx(styles.d, styles.s)} d="M10 107.5H112" />
    <circle className={styles.d} cx="44" cy="78" r="26" />
    <circle className={cx(styles.d, styles.s)} cx="44" cy="78" r="21.5" />
    <path className={cx(styles.d, styles.s)} strokeWidth="1" d="M44 56.5V99.5M22.5 78H65.5M28.8 62.8L59.2 93.2M59.2 62.8L28.8 93.2" />
    <circle className={styles.d} cx="44" cy="78" r="3" />
    <circle className={styles.d} cx="82" cy="100" r="7" />
    <path className={styles.d} d="M82 93V85" />
    <path className={styles.d} d="M38 66H84" />
    <path className={cx(styles.d, styles.s)} d="M40 62.5H80" />
    <path className={styles.d} d="M38 66L33 30H24" />
    <path className={styles.d} d="M39 51H66M62 51V66" />
    <path className={styles.d} d="M84 66L98 94M91 95.5H107" />
    <path className={styles.d} d="M44 78L82 86M70 66V83.4" />
    <path className={cx(styles.d, styles.at)} d="M34 40C28 31 20 36 24 42C27 46 32 43 34 40Z" />
    <path className={cx(styles.d, styles.at)} d="M34 40C40 31 48 36 44 42C41 46 36 43 34 40Z" />
    <path className={cx(styles.d, styles.ac)} d="M34 41.5L29.5 49M34 41.5L38.5 49" />
    <circle className={cx(styles.f, styles.af)} cx="34" cy="40" r="2.6" />
  </>;
}

function Cake() {
  return <>
    <defs>
      <radialGradient id="ck-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0" stopColor="#D4B483" stopOpacity=".38" />
        <stop offset="1" stopColor="#D4B483" stopOpacity="0" />
      </radialGradient>
    </defs>
    <circle cx="60" cy="24" r="16" fill="url(#ck-glow)" stroke="none" className={styles.f} />
    <path className={cx(styles.d, styles.em, styles.s)} d="M14 104H106" />
    <rect className={styles.d} x="22" y="78" width="76" height="26" rx="5" />
    <rect className={styles.d} x="34" y="54" width="52" height="24" rx="5" />
    <path className={cx(styles.d, styles.ac)} d="M34 60Q40 68 46 60T58 60T70 60T82 60L86 60" />
    <path className={cx(styles.d, styles.em, styles.s)} d="M22 85Q28 93 34 85T46 85T58 85T70 85T82 85T94 85L98 85" />
    <circle className={cx(styles.f, styles.emf)} cx="34" cy="96" r="1.1" />
    <circle className={cx(styles.f, styles.emf)} cx="48" cy="98" r="1.1" />
    <circle className={cx(styles.f, styles.emf)} cx="62" cy="95" r="1.1" />
    <circle className={cx(styles.f, styles.emf)} cx="76" cy="98" r="1.1" />
    <circle className={cx(styles.f, styles.emf)} cx="89" cy="95" r="1.1" />
    <rect className={cx(styles.d, styles.at)} x="58" y="36" width="4" height="18" rx="1.5" />
    <path className={cx(styles.d, styles.ac)} strokeWidth="1" d="M58 42L62 40M58 48L62 46" />
    <path className={styles.d} d="M60 36V32" />
    <g className={cx(styles.flame, styles.f)}>
      <path d="M60 31C55.5 26.5 56 20 60 14C64 20 64.5 26.5 60 31Z" fill="#D4B483" stroke="none" />
      <path d="M60 29C58.2 26.5 58.6 23.5 60 21C61.4 23.5 61.8 26.5 60 29Z" fill="#EDE4D3" stroke="none" opacity=".9" />
    </g>
  </>;
}

const drawings: Record<Drawing, [string, ReactNode]> = {
  badminton: ["Badminton racket and shuttlecock", <Badminton key="b" />],
  wheelchair: ["A wheelchair with a crimson gift bow", <Wheelchair key="w" />],
  cake: ["Two-tier birthday cake with a single lit candle", <Cake key="c" />],
  pasta: ["A steaming bowl of pasta with a spoon resting inside", <Pasta key="p" />],
  dessert: ["Three ice cream scoops in a stemmed coupe with a cherry", <Dessert key="d" />],
  trophy: ["A trophy with a crimson star", <Trophy key="t" />],
};

export function Illustration({ name }: { name: Drawing }) {
  const ref = useRef<SVGSVGElement>(null);
  const [label, art] = drawings[name];

  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;
    svg.querySelectorAll<SVGGeometryElement>(`.${styles.d}`).forEach((el, i) => {
      el.setAttribute("pathLength", "1");
      el.style.setProperty("--i", String(i));
    });
  }, [name]);

  return (
    <svg ref={ref} className={styles.art} viewBox="0 0 120 120" role="img" aria-label={label}>
      {art}
    </svg>
  );
}

export function SoundIcon({ enabled }: { enabled: boolean }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3.5 9h4l5-4v14l-5-4h-4z" />{enabled ? <path d="M16 8q4 4 0 8m2.8-10.7q6.6 6.7 0 13.4" /> : <path d="m17 9 5 6m0-6-5 6" />}</svg>;
}
