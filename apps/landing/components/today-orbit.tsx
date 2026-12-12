"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/motion";

const STEPS = [
  "Read today's line",
  "Check in together",
  "Today's habit: just listen",
  "Answer one question",
];

/** The "Today's orbit" card. Once it scrolls into view, steps 3 and 4 tick themselves, then the streak grows. */
export function TodayOrbit() {
  const [done, setDone] = useState([true, true, false, false]);
  const mark = useCallback((i: number) => setDone((d) => d.map((x, j) => (j === i ? !x : x))), []);

  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setDone([true, true, true, true]);
      return;
    }
    const timers: ReturnType<typeof setTimeout>[] = [];
    const start = () => {
      timers.push(
        setTimeout(() => mark(2), 700),
        setTimeout(() => mark(3), 1400),
      );
    };
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) {
      start();
      return () => timers.forEach(clearTimeout);
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          start();
        }
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
    };
  }, [mark]);

  const all = done.every(Boolean);
  const streak = all ? 12 : 11;
  const streakCls = all ? "bump" : "";
  const hint = all ? "You both finished. The streak grew." : "Tap a step to finish it.";
  const items = STEPS.map((t, i) => ({
    t,
    done: done[i],
    bg: done[i] ? "#017272" : "transparent",
    bd: done[i] ? "#017272" : "#8A8796",
    toggle: () => mark(i),
  }));

  return (
    <div
      ref={ref}
      className="border border-[#E8E6EF] rounded-[20px] p-4.5 flex flex-col gap-1 min-w-0"
    >
      <div className="flex justify-between items-center gap-2 mb-1.5">
        <span className="fr text-[20px] font-semibold">Today's orbit</span>
        <span
          className={`inline-flex items-center gap-1 h-6.5 py-0 px-2.5 rounded-full bg-[#FBEBCF] text-[13px] font-semibold ${streakCls}`}
        >
          <svg aria-hidden="true" width="10" height="10" viewBox="0 0 24 24" fill="#DB6143">
            <circle cx="12" cy="12" r="10" />
          </svg>
          <span className="tab-num">{streak}</span> days
        </span>
      </div>
      {items.map((it) => (
        <button
          key={it.t}
          className="flex gap-3 items-center py-2.5 px-0 border-0 border-t border-[#E8E6EF] bg-transparent text-left text-[#1D1C31] cursor-pointer text-[15px] leading-[20px]"
          type="button"
          onClick={it.toggle}
        >
          <span
            className="shrink-0 w-6 h-6 rounded-full inline-flex items-center justify-center [transition:background-color_160ms,border-color_160ms]"
            style={{ border: `1.5px solid ${it.bd}`, background: it.bg }}
          >
            {it.done && (
              <svg
                className="ck"
                aria-hidden="true"
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 6 9 17l-5-5" />
              </svg>
            )}
          </span>
          <span className="font-semibold">{it.t}</span>
        </button>
      ))}
      <span className="mt-1.5 text-[13px] leading-[18px] text-[#56566B]">{hint}</span>
    </div>
  );
}
