"use client";

import { useState } from "react";
import { KOOTAS } from "@/lib/sample-couple";

type Lens = "vedic" | "western" | "science";

const LENSES: [Lens, string][] = [
  ["vedic", "Vedic Kundli"],
  ["western", "Western zodiac"],
  ["science", "Relationship science"],
];

const kootaFixed = KOOTAS.map((k, i) => ({
  name: k.name,
  pts: `${k.points} / ${k.max}`,
  bg: k.points === 0 ? "var(--sindoor-tint)" : "var(--card)",
  d: `${i * 30}ms`,
}));

const western = [
  [
    "Sun",
    "Pisces and Leo",
    "Water and fire. You feel deeply, Arjun shows it loudly. Patience helps you both.",
  ],
  ["Moon", "Gemini and Scorpio", "Light and deep. Talk it out, then give each other some quiet."],
  ["Venus", "Aries and Cancer", "You love boldly. Arjun loves by looking after you."],
  ["Mars", "Virgo and Gemini", "Careful words meet quick ones. Pause before you reply in a fight."],
].map(([planet, pair, read], i) => ({ planet, pair, read, d: `${i * 50}ms` }));

export function Lenses() {
  const [lens, setLens] = useState<Lens>("vedic");
  const lenses = LENSES.map(([id, name]) => {
    const on = lens === id;
    return {
      name,
      sel: on,
      bg: on ? "var(--primary)" : "transparent",
      fg: on ? "var(--primary-foreground)" : "var(--foreground)",
      bd: on ? "var(--primary)" : "transparent",
      pick: () => setLens(id),
    };
  });
  const lensVedic = lens === "vedic";
  const lensWestern = lens === "western";
  const lensScience = lens === "science";

  return (
    <section className="bg-secondary border-t border-border border-b border-border" id="lenses">
      <div className="max-w-[1200px] my-0 mx-auto py-30 px-6 flex flex-wrap gap-14 items-start">
        <div className="rv flex-[1_1_360px] min-w-0 flex flex-col gap-5">
          <h2 className="fr m-0 text-[clamp(36px,_4vw,_52px)] leading-[1.08] font-semibold tracking-[-0.02em]">
            Three ways to see your match. You choose.
          </h2>
          <p className="m-0 text-muted-foreground">
            Some families trust the Kundli. Some friends swear by star signs. Researchers study real
            couples. OrbitUs shows all three side by side, and every card says where it comes from.
          </p>
          <div
            className="inline-flex self-start flex-wrap gap-1 p-1 rounded-full bg-background border border-border"
            role="tablist"
            aria-label="Lens"
          >
            {lenses.map((l) => (
              <button
                key={l.name}
                className="chip h-10 py-0 px-4.5 rounded-full text-[15px] font-semibold"
                type="button"
                role="tab"
                aria-selected={l.sel}
                onClick={l.pick}
                style={{ border: `1px solid ${l.bd}`, background: l.bg, color: l.fg }}
              >
                {l.name}
              </button>
            ))}
          </div>
          <div
            className="flex gap-3 py-4 px-4.5 rounded-[20px] bg-background border border-border mt-2"
            role="note"
          >
            <svg
              aria-hidden="true"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ flexShrink: "0", marginTop: "2px" }}
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M12 16v-4" />
              <path d="M12 8h.01" />
            </svg>
            <span className="text-[15px] leading-[22px]">
              <b className="font-semibold">Guidance, not a verdict.</b> A low score is a place to
              take care, never a reason to give up. Where tradition and research disagree, we show
              both.
            </span>
          </div>
        </div>
        <div className="flex-[1.3_1_520px] min-w-0 min-h-[560px]">
          <div className="grid">
            <div
              className={`[grid-area:1/1] bg-card border border-border rounded-[28px] p-8 flex flex-col gap-5 ${lensVedic ? "swap" : "invisible"}`}
              aria-hidden={!lensVedic}
              inert={!lensVedic}
            >
              <div className="flex justify-between items-start gap-4 flex-wrap">
                <div className="flex flex-col gap-1">
                  <span className="text-[13px] font-semibold text-muted-foreground">Tradition</span>
                  <h3 className="fr m-0 text-[28px] leading-[34px] font-semibold">Vedic Kundli</h3>
                </div>
                <span className="flex flex-col items-end text-right">
                  <span className="fr text-[26px] leading-[32px] font-semibold">
                    A strong match
                  </span>
                  <span className="tab-num text-[14px] leading-[20px] text-muted-foreground">
                    28 of 36 gunas · 18 is the usual bar
                  </span>
                </span>
              </div>
              <div className="grid grid-cols-4 gap-2.5">
                {kootaFixed.map((k) => (
                  <div
                    key={k.name}
                    className="pop border border-border rounded-[16px] py-3 px-3.5 flex flex-col gap-0.5"
                    style={{ background: k.bg, "--d": k.d }}
                  >
                    <span className="text-[13px] leading-[18px] text-muted-foreground">
                      {k.name}
                    </span>
                    <span className="fr tab-num text-[20px] leading-[26px] font-semibold">
                      {k.pts}
                    </span>
                  </div>
                ))}
              </div>
              <div className="flex flex-col gap-0">
                <div className="flex justify-between gap-4 py-3.5 px-0 border-t border-border">
                  <span>Manglik</span>
                  <span className="font-semibold">Neither of you</span>
                </div>
                <div className="flex justify-between gap-4 py-3.5 px-0 border-t border-border">
                  <span>Porutham, 10 checks</span>
                  <span className="font-semibold">8 of 10 agree</span>
                </div>
                <div className="flex justify-between gap-4 py-3.5 px-0 border-t border-border">
                  <span>Your tradition's rules</span>
                  <span className="font-semibold">Ashtakoota · Lahiri</span>
                </div>
              </div>
            </div>
            <div
              className={`[grid-area:1/1] bg-card border border-border rounded-[28px] p-8 flex flex-col gap-5 ${lensWestern ? "swap" : "invisible"}`}
              aria-hidden={!lensWestern}
              inert={!lensWestern}
            >
              <div className="flex flex-col gap-1">
                <span className="text-[13px] font-semibold text-muted-foreground">Tradition</span>
                <h3 className="fr m-0 text-[28px] leading-[34px] font-semibold">Western zodiac</h3>
              </div>
              {western.map((w) => (
                <div
                  key={w.planet}
                  className="pop grid grid-cols-[96px_minmax(0,_1fr)] gap-4 py-4 px-0 border-t border-border"
                  style={{ "--d": w.d }}
                >
                  <span className="font-semibold">{w.planet}</span>
                  <span className="flex flex-col gap-0.5">
                    <span className="font-semibold">{w.pair}</span>
                    <span className="text-[16px] leading-[24px] text-muted-foreground">
                      {w.read}
                    </span>
                  </span>
                </div>
              ))}
            </div>
            <div
              className={`[grid-area:1/1] bg-card border border-border rounded-[28px] p-8 flex flex-col gap-5 ${lensScience ? "swap" : "invisible"}`}
              aria-hidden={!lensScience}
              inert={!lensScience}
            >
              <div className="flex flex-col gap-1">
                <span className="text-[13px] font-semibold text-muted-foreground">
                  Research-backed
                </span>
                <h3 className="fr m-0 text-[28px] leading-[34px] font-semibold">
                  Relationship science
                </h3>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="pop bg-rose-tint rounded-[20px] py-4.5 px-5 [--d:40ms]">
                  <span className="text-[13px] font-semibold text-muted-foreground">
                    How you attach
                  </span>
                  <div className="fr text-[22px] leading-[28px] font-semibold">
                    Secure + anxious
                  </div>
                  <span className="text-[15px] leading-[22px]">Common, and very workable.</span>
                </div>
                <div className="pop bg-success-tint rounded-[20px] py-4.5 px-5 [--d:100ms]">
                  <span className="text-[13px] font-semibold text-muted-foreground">
                    When you argue
                  </span>
                  <div className="fr text-[22px] leading-[28px] font-semibold">
                    Talk now vs. wait
                  </div>
                  <span className="text-[15px] leading-[22px]">Agree on a pause word.</span>
                </div>
              </div>
              <div className="flex flex-col gap-0">
                <div className="pop flex gap-3 py-3.5 px-0 border-t border-border [--d:150ms]">
                  <svg
                    aria-hidden="true"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#017272"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ flexShrink: "0", marginTop: "3px" }}
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  <span>
                    You both say thank you often. That is one of the strongest signs of a happy
                    couple.
                  </span>
                </div>
                <div className="pop flex gap-3 py-3.5 px-0 border-t border-border [--d:190ms]">
                  <svg
                    aria-hidden="true"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#C2577A"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ flexShrink: "0", marginTop: "3px" }}
                  >
                    <path d="M12 5v14" />
                    <path d="M5 12h14" />
                  </svg>
                  <span>Money talks get tense. We'll help you practise one this week.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
