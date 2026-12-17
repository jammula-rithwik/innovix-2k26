"use client";

import { useEffect, useState } from "react";

import { SITE } from "@/lib/innovix-content";

const TARGET = new Date(SITE.targetDate).getTime();
const CELLS = [
  { key: "d", label: "Days" },
  { key: "h", label: "Hours" },
  { key: "m", label: "Minutes" },
  { key: "s", label: "Seconds" },
] as const;

function getRemaining(now: number) {
  const diff = Math.max(0, TARGET - now);
  return {
    d: Math.floor(diff / 86_400_000),
    h: Math.floor((diff / 3_600_000) % 24),
    m: Math.floor((diff / 60_000) % 60),
    s: Math.floor((diff / 1000) % 60),
  };
}

const pad = (value: number) => String(Math.max(0, value)).padStart(2, "0");

export function Countdown() {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setNow(Date.now());
    const timeout = window.setTimeout(tick, 0);
    const interval = window.setInterval(tick, 1000);
    return () => {
      window.clearTimeout(timeout);
      window.clearInterval(interval);
    };
  }, []);

  const remaining = now === null ? { d: 0, h: 0, m: 0, s: 0 } : getRemaining(now);

  return (
    <div className="clock" role="timer" aria-label="Countdown to INNOVIX 2026">
      {CELLS.map((cell) => (
        <div key={cell.key} className="clock__unit">
          <span className="clock__value">{pad(remaining[cell.key])}</span>
          <span className="clock__label">{cell.label}</span>
        </div>
      ))}
    </div>
  );
}
