"use client";

import { useState } from "react";

type Lang = "en" | "hi" | "hinglish";

const LANGS: [Lang, string][] = [
  ["en", "English"],
  ["hi", "हिंदी"],
  ["hinglish", "Hinglish"],
];

const DOW = ["T", "F", "S", "S", "M", "T", "W"] as const;
const BEST_DAYS = new Set([2, 6, 11]);

/** The next 14 days, starting today (10 Dec), with the three best days to talk. */
const days = Array.from({ length: 14 }, (_, i) => {
  const today = i === 0;
  const best = BEST_DAYS.has(i);
  return {
    dow: DOW[i % 7],
    n: ((10 + i - 1) % 31) + 1,
    bg: today ? "var(--primary)" : best ? "var(--saffron)" : "var(--secondary)",
    fg: today ? "var(--primary-foreground)" : best ? "#1D1C31" : "var(--foreground)",
    w: today || best ? 600 : 400,
  };
});

export function Features() {
  const [lang, setLang] = useState<Lang>("en");
  const langs = LANGS.map(([id, name]) => {
    const on = lang === id;
    return {
      name,
      sel: on,
      bg: on ? "var(--primary)" : "transparent",
      fg: on ? "var(--primary-foreground)" : "var(--foreground)",
      pick: () => setLang(id),
    };
  });
  const langEn = lang === "en";
  const langHi = lang === "hi";
  const langHing = lang === "hinglish";

  return (
    <section className="max-w-[1200px] my-0 mx-auto py-32 px-6 flex flex-col gap-12" id="features">
      <div className="rv flex flex-wrap gap-y-6 gap-x-16 items-end justify-between">
        <h2 className="fr m-0 text-[clamp(36px,_4vw,_52px)] leading-[1.08] font-semibold tracking-[-0.02em] max-w-[640px]">
          A few minutes a day, together
        </h2>
        <p className="m-0 max-w-[420px] text-muted-foreground">
          Everything in OrbitUs is built for two. Short, warm and in the language you think in.
        </p>
      </div>
      <div className="grid grid-cols-12 gap-5">
        <article className="lift s7 border border-border rounded-[28px] p-8 flex flex-col gap-5 bg-card min-w-0">
          <div className="flex justify-between gap-4 flex-wrap items-start">
            <div className="flex flex-col gap-1.5 max-w-[360px]">
              <h3 className="fr m-0 text-[26px] leading-[32px] font-semibold">
                A daily reading for two
              </h3>
              <p className="m-0 text-[16px] leading-[24px] text-muted-foreground">
                Written fresh each morning from both your charts. Listen to it, or share today's
                line on WhatsApp.
              </p>
            </div>
            <div
              className="inline-flex gap-0.5 p-[3px] rounded-full border border-border"
              role="tablist"
              aria-label="Language"
            >
              {langs.map((g) => (
                <button
                  key={g.name}
                  className="chip h-8 py-0 px-3 rounded-full border border-transparent text-[14px] font-semibold"
                  type="button"
                  role="tab"
                  aria-selected={g.sel}
                  onClick={g.pick}
                  style={{ background: g.bg, color: g.fg }}
                >
                  {g.name}
                </button>
              ))}
            </div>
          </div>
          <div className="rounded-[20px] bg-saffron-tint py-6 px-7 flex flex-col gap-3.5 min-h-[150px]">
            <span className="text-[13px] leading-[18px] font-semibold text-muted-foreground">
              From your charts today
            </span>
            <div className="grid">
              <p
                className={`[grid-area:1/1] fr m-0 text-[24px] leading-[33px] font-medium ${langEn ? "swap" : "invisible"}`}
                aria-hidden={!langEn}
                inert={!langEn}
              >
                Moon in Rohini today: a soft, steady day. Tell Arjun one thing you admire about
                them, out loud.
              </p>
              <p
                className={`[grid-area:1/1] m-0 font-hindi text-[24px] leading-[36px] ${langHi ? "swap" : "invisible"}`}
                aria-hidden={!langHi}
                inert={!langHi}
                lang="hi"
              >
                आज चंद्रमा रोहिणी में है: नरम, स्थिर दिन। अर्जुन की एक बात जो आपको अच्छी लगती है, ज़ोर से कहिए।
              </p>
              <p
                className={`[grid-area:1/1] fr m-0 text-[24px] leading-[33px] font-medium ${langHing ? "swap" : "invisible"}`}
                aria-hidden={!langHing}
                inert={!langHing}
              >
                Aaj Moon Rohini mein hai: ek soft, steady din. Arjun ki ek baat jo aapko pasand hai,
                bol ke batao.
              </p>
            </div>
            <div className="flex gap-4 text-[14px] font-semibold flex-wrap">
              <span className="inline-flex gap-1.5 items-center">
                <svg
                  aria-hidden="true"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M11 4.7a.7.7 0 0 0-1.2-.5L6.4 7.6A1.4 1.4 0 0 1 5.4 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.4a1.4 1.4 0 0 1 1 .4l3.4 3.4a.7.7 0 0 0 1.2-.5z" />
                  <path d="M16 9a5 5 0 0 1 0 6" />
                </svg>
                Listen
              </span>
              <span className="inline-flex gap-1.5 items-center">
                <svg
                  aria-hidden="true"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="14" height="14" x="8" y="8" rx="2" />
                  <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
                </svg>
                Copy
              </span>
              <span className="inline-flex gap-1.5 items-center">
                <svg
                  aria-hidden="true"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
                </svg>
                Share on WhatsApp
              </span>
            </div>
          </div>
        </article>
        <article className="lift s5 border border-border rounded-[28px] p-8 flex flex-col gap-5 bg-card min-w-0">
          <div className="flex flex-col gap-1.5">
            <h3 className="fr m-0 text-[26px] leading-[32px] font-semibold">A good time to talk</h3>
            <p className="m-0 text-[16px] leading-[24px] text-muted-foreground">
              Big conversation coming? See the calmer days in the next two weeks, and when to avoid
              Rahu Kaal.
            </p>
          </div>
          <div className="grid grid-cols-7 gap-1.5 mt-auto">
            {days.map((dy) => (
              <div
                key={dy.n}
                className="[aspect-ratio:1] rounded-[12px] flex flex-col items-center justify-center text-[13px] leading-[16px]"
                style={{ background: dy.bg, color: dy.fg, fontWeight: dy.w }}
              >
                <span className="text-[11px] leading-[14px] opacity-[.8]">{dy.dow}</span>
                <span className="tab-num">{dy.n}</span>
              </div>
            ))}
          </div>
          <div className="flex justify-between gap-3 text-[14px] leading-[20px] flex-wrap">
            <span>
              <b className="font-semibold">Best today:</b> after 6:40 pm
            </span>
            <span className="text-muted-foreground">Tradition</span>
          </div>
        </article>
        <article className="lift s4 border border-border rounded-[28px] p-7 flex flex-col gap-4.5 bg-card min-w-0">
          <div className="flex flex-col gap-1.5">
            <h3 className="fr m-0 text-[24px] leading-[30px] font-semibold">Practise hard talks</h3>
            <p className="m-0 text-[16px] leading-[24px] text-muted-foreground">
              Rehearse money, in-laws or chores with an AI partner first. Then get kind, specific
              feedback.
            </p>
          </div>
          <div className="flex flex-col gap-2 mt-auto text-[15px] leading-[21px]">
            <span className="self-start max-w-[85%] bg-secondary py-2.5 px-3.5 rounded-[18px_18px_18px_6px]">
              We spent a lot on the trip. I'm a bit worried.
            </span>
            <span className="self-end max-w-[85%] bg-primary text-primary-foreground py-2.5 px-3.5 rounded-[18px_18px_6px_18px]">
              I get it. Can we look at it together on Sunday?
            </span>
            <span className="self-start inline-flex gap-1.5 items-center bg-success-tint text-foreground py-1.5 px-3 rounded-full text-[13px] font-semibold">
              <svg
                aria-hidden="true"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#017272"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 6 9 17l-5-5" />
              </svg>
              You named a time. Nicely done.
            </span>
          </div>
        </article>
        <article className="lift s4 border border-border rounded-[28px] p-7 flex flex-col gap-4.5 bg-card min-w-0">
          <div className="flex flex-col gap-1.5">
            <h3 className="fr m-0 text-[24px] leading-[30px] font-semibold">A private journal</h3>
            <p className="m-0 text-[16px] leading-[24px] text-muted-foreground">
              One-tap check-ins, private by default. Over weeks, OrbitUs spots what makes your good
              days good. Share your mood only if you choose to.
            </p>
          </div>
          <div className="flex justify-between mt-auto">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="-34 -34 68 68"
              width="40"
              height="40"
              role="img"
              aria-label="Heavy"
            >
              <circle r="26" fill="#E4A08E" />
              <circle cx="-8" cy="-2" r="2.4" fill="#1D1C31" />
              <circle cx="8" cy="-2" r="2.4" fill="#1D1C31" />
              <path
                d="M-13 -9.5L-6 -11.5M13 -9.5L6 -11.5"
                stroke="#1D1C31"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M-6 11q6 -5 12 0"
                stroke="#1D1C31"
                strokeWidth="2.4"
                fill="none"
                strokeLinecap="round"
              />
            </svg>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="-34 -34 68 68"
              width="40"
              height="40"
              role="img"
              aria-label="Low"
            >
              <circle r="26" fill="#E88A6E" />
              <circle cx="-8" cy="-3" r="2.4" fill="#1D1C31" />
              <circle cx="8" cy="-3" r="2.4" fill="#1D1C31" />
              <path d="M-5 9h10" stroke="#1D1C31" strokeWidth="2.4" strokeLinecap="round" />
            </svg>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="-34 -34 68 68"
              width="40"
              height="40"
              role="img"
              aria-label="Okay"
            >
              <circle r="26" fill="#E2774F" />
              <path
                d="M-12 -3q4 4 8 0M4 -3q4 4 8 0"
                stroke="#1D1C31"
                strokeWidth="2.6"
                fill="none"
                strokeLinecap="round"
              />
              <path
                d="M-4 8q4 2.5 8 0"
                stroke="#1D1C31"
                strokeWidth="2.4"
                fill="none"
                strokeLinecap="round"
              />
              <circle cx="-15" cy="7" r="3.6" fill="#AC312A" opacity=".35" />
              <circle cx="15" cy="7" r="3.6" fill="#AC312A" opacity=".35" />
            </svg>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="-34 -34 68 68"
              width="40"
              height="40"
              role="img"
              aria-label="Good"
            >
              <circle r="26" fill="#DD6A47" />
              <circle cx="-8" cy="-3" r="2.4" fill="#1D1C31" />
              <circle cx="8" cy="-3" r="2.4" fill="#1D1C31" />
              <path
                d="M-6 7q6 5 12 0"
                stroke="#1D1C31"
                strokeWidth="2.4"
                fill="none"
                strokeLinecap="round"
              />
              <circle cx="-15" cy="7" r="3.6" fill="#AC312A" opacity=".35" />
              <circle cx="15" cy="7" r="3.6" fill="#AC312A" opacity=".35" />
            </svg>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="-34 -34 68 68"
              width="40"
              height="40"
              role="img"
              aria-label="Glowing"
            >
              <circle r="26" fill="#DB6143" />
              <path
                d="M-12 -1q4 -5 8 0M4 -1q4 -5 8 0"
                stroke="#1D1C31"
                strokeWidth="2.6"
                fill="none"
                strokeLinecap="round"
              />
              <path
                d="M-7 6q7 8 14 0z"
                stroke="#1D1C31"
                strokeWidth="2.2"
                fill="#1D1C31"
                strokeLinejoin="round"
              />
              <circle cx="-15" cy="7" r="3.6" fill="#AC312A" opacity=".35" />
              <circle cx="15" cy="7" r="3.6" fill="#AC312A" opacity=".35" />
            </svg>
          </div>
          <div className="bg-chandra-tint rounded-[16px] py-3 px-3.5 text-[15px] leading-[21px]">
            <span className="block text-[13px] font-semibold text-muted-foreground">
              From your journal
            </span>
            You feel closer on days you walk together.
          </div>
        </article>
        <article className="lift s4 border border-border rounded-[28px] p-7 flex flex-col gap-4.5 bg-card min-w-0">
          <div className="flex flex-col gap-1.5">
            <h3 className="fr m-0 text-[24px] leading-[30px] font-semibold">Streaks for two</h3>
            <p className="m-0 text-[16px] leading-[24px] text-muted-foreground">
              Finish today's orbit together and your sky grows. No points, no leaderboards, two rest
              days a month.
            </p>
          </div>
          <div className="flex gap-2.5 mt-auto items-stretch">
            <div className="flex-1 rounded-[16px] bg-saffron-tint p-3 flex flex-col gap-0.5">
              <span className="fr tab-num text-[24px] leading-[28px] font-semibold">7</span>
              <span className="text-[13px] leading-[17px]">First week</span>
            </div>
            <div className="flex-1 rounded-[16px] bg-secondary p-3 flex flex-col gap-0.5">
              <span className="fr tab-num text-[24px] leading-[28px] font-semibold">21</span>
              <span className="text-[13px] leading-[17px]">Saptapadi</span>
            </div>
            <div className="flex-1 rounded-[16px] bg-secondary p-3 flex flex-col gap-0.5">
              <span className="fr tab-num text-[24px] leading-[28px] font-semibold">108</span>
              <span className="text-[13px] leading-[17px]">Full sky</span>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
