"use client";

import { useEffect, useRef, useState } from "react";

const GROUPS = [
  { name: "First date", color: "#f9df6d", words: ["SOCIAL", "DOLO", "DRINK", "PG"] },
  { name: "Late night", color: "#a0c35a", words: ["PASTA", "ROADIES", "ROMCOM", "COOKIES"] },
  { name: "Games we play", color: "#b0c4ef", words: ["WORDLE", "CONNECTIONS", "LINKEDIN", "BADDY"] },
  { name: "Just you", color: "#ba81c5", words: ["SMART", "FUNNY", "KIND", "CARING"] },
];

const MAX_MISTAKES = 4;

function shuffle<T>(a: T[]) {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}

const owner = (w: string) => GROUPS.findIndex((g) => g.words.includes(w));

export default function PlayableConnections() {
  const [rest, setRest] = useState<string[]>(() => GROUPS.flatMap((g) => g.words));
  const [solved, setSolved] = useState<number[]>([]);
  const [sel, setSel] = useState<string[]>([]);
  const [mistakesLeft, setMistakesLeft] = useState(MAX_MISTAKES);
  const [msg, setMsg] = useState("");
  const [shake, setShake] = useState(false);
  const [revealing, setRevealing] = useState(false);
  const revealTimers = useRef<number[]>([]);

  const done = solved.length === GROUPS.length;
  const lost = mistakesLeft === 0 && !done;

  useEffect(() => {
    setRest(shuffle(GROUPS.flatMap((g) => g.words)));
    const timers = revealTimers.current;
    return () => {
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  const revealRemaining = (alreadySolved: number[]) => {
    setRevealing(true);
    setSel([]);
    setMsg("Next time!");
    const missing = GROUPS.map((_, i) => i).filter((i) => !alreadySolved.includes(i));
    missing.forEach((gi, idx) => {
      const id = window.setTimeout(() => {
        setSolved((s) => (s.includes(gi) ? s : [...s, gi]));
        setRest((r) => r.filter((w) => !GROUPS[gi].words.includes(w)));
      }, (idx + 1) * 450);
      revealTimers.current.push(id);
    });
  };

  const toggle = (w: string) => {
    if (revealing || done) return;
    setMsg("");
    setSel((s) => (s.includes(w) ? s.filter((x) => x !== w) : s.length < 4 ? [...s, w] : s));
  };

  const submit = () => {
    if (sel.length !== 4 || revealing || done) return;
    const owners = sel.map(owner);
    const best = Math.max(...[0, 1, 2, 3].map((i) => owners.filter((o) => o === i).length));
    if (best === 4) {
      const nextSolved = [...solved, owners[0]];
      setSolved(nextSolved);
      setRest((r) => r.filter((w) => !sel.includes(w)));
      setSel([]);
      setMsg("");
    } else {
      const nextMistakes = Math.max(0, mistakesLeft - 1);
      setMistakesLeft(nextMistakes);
      setShake(true);
      setTimeout(() => setShake(false), 400);
      if (nextMistakes === 0) {
        revealRemaining(solved);
      } else {
        setMsg(best === 3 ? "One away..." : "Not quite.");
      }
    }
  };

  return (
    <div
      className="cx"
      data-no-nav
      onPointerDown={(e) => e.stopPropagation()}
      onTouchStart={(e) => e.stopPropagation()}
      onClick={(e) => e.stopPropagation()}
    >
      <p className="cx-sub">Create four groups of four!</p>
      {solved.map((gi) => (
        <div key={gi} className="cx-bar" style={{ background: GROUPS[gi].color }}>
          <b>{GROUPS[gi].name}</b>
          <span>{GROUPS[gi].words.join(", ")}</span>
        </div>
      ))}
      {!done && (
        <div className={`cx-grid${shake ? " shake" : ""}`}>
          {rest.map((w) => (
            <button
              key={w}
              type="button"
              disabled={revealing}
              aria-pressed={sel.includes(w)}
              onClick={() => toggle(w)}
              className={`cx-tile${sel.includes(w) ? " on" : ""}${w.length > 8 ? " long" : ""}`}
            >
              {w}
            </button>
          ))}
        </div>
      )}
      {!done && !revealing && (
        <div className="cx-mistakes" aria-label={`Mistakes remaining: ${mistakesLeft}`}>
          <span>Mistakes Remaining:</span>
          <span className="cx-dots" aria-hidden="true">
            {Array.from({ length: MAX_MISTAKES }, (_, i) => (
              <i key={i} className={i < mistakesLeft ? "cx-dot on" : "cx-dot"} />
            ))}
          </span>
        </div>
      )}
      {(msg || (done && !revealing)) && (
        <div className="cx-msg" aria-live="polite">
          {done && !revealing ? (lost ? "Next time!" : "Solved!") : msg}
        </div>
      )}
      {!done && !revealing && (
        <div className="cx-ctl">
          <button type="button" onClick={() => setRest((r) => shuffle(r))}>Shuffle</button>
          <button type="button" onClick={() => setSel([])} disabled={!sel.length}>Deselect All</button>
          <button type="button" className="go" onClick={submit} disabled={sel.length !== 4}>Submit</button>
        </div>
      )}
    </div>
  );
}
