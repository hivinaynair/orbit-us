"use client";

import { useState } from "react";

const STEPS = [
  ["Add your birth details", "Date, time and city. Don't know your time? We'll still help."],
  ["We do the maths", "Your Kundli, your zodiac and a 5-minute quiz about how you love."],
  ["See your match, three ways", "Tradition and science side by side, explained in plain words."],
  [
    "Grow a little every day",
    "A short daily orbit, on your own or together, and Guru when you need it.",
  ],
] as const;

const ORBIT = [
  ["Read today's line", "Done at 7:12 am", true],
  ["Check in", "You felt Good. Arjun felt Glowing.", true],
  ["Today's habit", "Ask about their day, then just listen for five minutes.", false],
  ["Answer together", "One question for both of you, tonight.", false],
] as const;

const orbit = ORBIT.map(([t, s, done], i) => ({
  t,
  s,
  done,
  bg: done ? "var(--success)" : "transparent",
  bd: done ? "var(--success)" : "var(--input)",
  d: `${i * 50}ms`,
}));

export function HowItWorks() {
  const [step, setStep] = useState(0);
  const steps = STEPS.map(([title, body], i) => {
    const on = step === i;
    return {
      n: i + 1,
      title,
      body,
      sel: on,
      bg: on ? "var(--card)" : "transparent",
      bd: on ? "var(--border)" : "transparent",
      numBg: on ? "var(--primary)" : "var(--secondary)",
      numFg: on ? "var(--primary-foreground)" : "var(--foreground)",
      pick: () => setStep(i),
    };
  });
  const stepLabel = `Step ${step + 1} of 4`;
  const [step0, step1, step2, step3] = [0, 1, 2, 3].map((i) => step === i);

  return (
    <section className="max-w-[1200px] my-0 mx-auto pt-32 px-6 pb-28 flex flex-col gap-14" id="how">
      <div className="rv flex flex-wrap gap-y-6 gap-x-16 items-end justify-between">
        <h2 className="fr m-0 text-[clamp(36px,_4vw,_52px)] leading-[1.08] font-semibold tracking-[-0.02em] max-w-[620px]">
          From two birth dates to a better week together
        </h2>
        <p className="m-0 max-w-[420px] text-muted-foreground">
          Most match sites give you a number and leave. OrbitUs starts there, then stays with you
          two every day.
        </p>
      </div>
      <div className="flex flex-wrap gap-10 items-stretch">
        <div
          className="flex-[1_1_340px] min-w-0 flex flex-col gap-2"
          role="tablist"
          aria-label="How OrbitUs works"
        >
          {steps.map((s) => (
            <button
              key={s.title}
              className="step text-left rounded-[20px] py-5 px-5.5 flex gap-4.5 items-start text-foreground"
              type="button"
              role="tab"
              aria-selected={s.sel}
              onClick={s.pick}
              style={{ background: s.bg, border: `1px solid ${s.bd}` }}
            >
              <span
                className="fr tab-num shrink-0 w-9 h-9 rounded-full inline-flex items-center justify-center text-[17px] font-semibold"
                style={{ background: s.numBg, color: s.numFg }}
              >
                {s.n}
              </span>
              <span className="flex flex-col gap-1">
                <span className="fr text-[21px] leading-[27px] font-semibold">{s.title}</span>
                <span className="text-[16px] leading-[24px] text-muted-foreground">{s.body}</span>
              </span>
            </button>
          ))}
        </div>
        <div className="flex-[1.35_1_480px] min-w-0 border border-border rounded-[28px] bg-secondary p-7 min-h-[520px] flex flex-col">
          <div className="flex items-center justify-between mb-5 text-[13px] leading-[18px] font-semibold text-muted-foreground">
            <span>orbitus.app</span>
            <span>{stepLabel}</span>
          </div>
          <div className="grid flex-1">
            <div
              className={`[grid-area:1/1] flex-1 bg-card border border-border rounded-[20px] p-7 flex flex-col gap-4 ${step0 ? "swap" : "invisible"}`}
              aria-hidden={!step0}
              inert={!step0}
            >
              <h3 className="fr m-0 text-[26px] leading-[32px] font-semibold">
                When were you born?
              </h3>
              <div className="grid grid-cols-2 gap-3.5">
                <div className="flex flex-col gap-1.5">
                  <span className="text-[14px] font-semibold">Birth date</span>
                  <span className="h-12 border border-input rounded-[16px] py-0 px-4 flex items-center">
                    14 Mar 1997
                  </span>
                </div>
                <div className="flex flex-col gap-1.5">
                  <span className="text-[14px] font-semibold">Birth time</span>
                  <span className="h-12 border border-input rounded-[16px] py-0 px-4 flex items-center">
                    6:40 am
                  </span>
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <span className="text-[14px] font-semibold">Birth city</span>
                <span className="h-12 border border-input rounded-[16px] py-0 px-4 flex items-center gap-2.5">
                  <svg
                    aria-hidden="true"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 10c0 4.99-5.54 10.19-7.4 11.8a1 1 0 0 1-1.2 0C9.54 20.19 4 14.99 4 10a8 8 0 0 1 16 0" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  Pune, Maharashtra
                </span>
              </div>
              <span className="flex gap-2.5 items-center text-[15px] text-muted-foreground">
                <span className="w-5 h-5 border-[1.5px] border-input rounded-[6px]"></span>I don't
                know my birth time
              </span>
              <div className="mt-auto flex gap-3 items-center py-3.5 px-4 rounded-[16px] bg-chandra-tint">
                <span className="w-9 h-9 rounded-full bg-chandra inline-flex items-center justify-center font-semibold text-[15px] text-[#1D1C31]">
                  A
                </span>
                <span className="text-[15px] leading-[21px]">
                  Invite Arjun with a code, or add their details yourself.
                </span>
              </div>
            </div>
            <div
              className={`[grid-area:1/1] flex-1 flex flex-col gap-3.5 ${step1 ? "swap" : "invisible"}`}
              aria-hidden={!step1}
              inert={!step1}
            >
              <div className="hz rounded-[20px] pt-5 px-6 pb-2 flex flex-col items-center">
                <span className="self-start text-[13px] leading-[18px] font-semibold text-[#CDCEEE]">
                  From your charts
                </span>
                <div className="w-full max-w-[400px]">
                  <svg
                    className="sc-root"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 320 200"
                    width="100%"
                    role="img"
                    aria-label="Rohini and Swati, your two nakshatras, joined above the sun and moon"
                  >
                    <circle cx="20" cy="24" r="1.1" fill="#F6EDE0" opacity="0.45" />
                    <circle cx="58" cy="12" r="1.1" fill="#F6EDE0" opacity="0.45" />
                    <circle cx="140" cy="8" r="1.1" fill="#F6EDE0" opacity="0.45" />
                    <circle cx="200" cy="14" r="1.1" fill="#F6EDE0" opacity="0.45" />
                    <circle cx="300" cy="22" r="1.1" fill="#F6EDE0" opacity="0.45" />
                    <circle cx="306" cy="140" r="1.1" fill="#F6EDE0" opacity="0.45" />
                    <circle cx="14" cy="150" r="1.1" fill="#F6EDE0" opacity="0.45" />
                    <circle cx="96" cy="188" r="1.1" fill="#F6EDE0" opacity="0.45" />
                    <circle cx="230" cy="190" r="1.1" fill="#F6EDE0" opacity="0.45" />
                    <circle cx="150" cy="180" r="1.1" fill="#F6EDE0" opacity="0.45" />
                    <circle cx="284" cy="180" r="1.1" fill="#F6EDE0" opacity="0.45" />
                    <circle cx="12" cy="80" r="1.1" fill="#F6EDE0" opacity="0.45" />
                    <defs>
                      <radialGradient id="gnk">
                        <stop offset=".45" stopColor="#CDCEEE" stopOpacity="0.28" />
                        <stop offset="1" stopColor="#CDCEEE" stopOpacity="0" />
                      </radialGradient>
                    </defs>
                    <circle
                      className="sc-halo"
                      cx="160"
                      cy="124"
                      r="74"
                      fill="url(#gnk)"
                      style={{ transformOrigin: "160px 124px" }}
                    />
                    <circle
                      className="sc-tw"
                      cx="70"
                      cy="32.4"
                      r="1.6"
                      fill="#F6EDE0"
                      opacity="0.45"
                      style={{ animationDelay: "0.0s" }}
                    />
                    <circle
                      className="sc-tw"
                      cx="107.4"
                      cy="77.7"
                      r="1.6"
                      fill="#F6EDE0"
                      opacity="0.45"
                      style={{ animationDelay: "0.7s" }}
                    />
                    <path
                      className="sc-seg"
                      d="M24.2 30.4 L43 53"
                      pathLength="100"
                      stroke="#F5AE4B"
                      strokeWidth="2"
                      strokeLinecap="round"
                      style={{ animationDelay: "0.00s" }}
                    />
                    <path
                      className="sc-seg"
                      d="M43 53 L59.6 75.6"
                      pathLength="100"
                      stroke="#F5AE4B"
                      strokeWidth="2"
                      strokeLinecap="round"
                      style={{ animationDelay: "0.45s" }}
                    />
                    <path
                      className="sc-seg"
                      d="M59.6 75.6 L82.5 53"
                      pathLength="100"
                      stroke="#F5AE4B"
                      strokeWidth="2"
                      strokeLinecap="round"
                      style={{ animationDelay: "0.90s" }}
                    />
                    <path
                      className="sc-seg"
                      d="M82.5 53 L105.4 28.3"
                      pathLength="100"
                      stroke="#F5AE4B"
                      strokeWidth="2"
                      strokeLinecap="round"
                      style={{ animationDelay: "1.35s" }}
                    />
                    <circle cx="24.2" cy="30.4" r="7.68" fill="#F5AE4B" opacity=".16" />
                    <circle
                      className="sc-dot"
                      cx="24.2"
                      cy="30.4"
                      r="3.2"
                      fill="#F5AE4B"
                      style={{ animationDelay: "0.00s" }}
                    />
                    <circle cx="43" cy="53" r="7.68" fill="#F5AE4B" opacity=".16" />
                    <circle
                      className="sc-dot"
                      cx="43"
                      cy="53"
                      r="3.2"
                      fill="#F5AE4B"
                      style={{ animationDelay: "0.45s" }}
                    />
                    <circle cx="59.6" cy="75.6" r="7.68" fill="#F5AE4B" opacity=".16" />
                    <circle
                      className="sc-dot"
                      cx="59.6"
                      cy="75.6"
                      r="3.2"
                      fill="#F5AE4B"
                      style={{ animationDelay: "0.90s" }}
                    />
                    <circle cx="82.5" cy="53" r="7.68" fill="#F5AE4B" opacity=".16" />
                    <circle
                      className="sc-dot"
                      cx="82.5"
                      cy="53"
                      r="3.2"
                      fill="#F5AE4B"
                      style={{ animationDelay: "1.35s" }}
                    />
                    <circle cx="105.4" cy="28.3" r="7.68" fill="#F5AE4B" opacity=".16" />
                    <circle
                      className="sc-dot"
                      cx="105.4"
                      cy="28.3"
                      r="3.2"
                      fill="#F5AE4B"
                      style={{ animationDelay: "1.80s" }}
                    />
                    <circle
                      className="sc-tw"
                      cx="223"
                      cy="32.4"
                      r="1.6"
                      fill="#F6EDE0"
                      opacity="0.45"
                      style={{ animationDelay: "0.0s" }}
                    />
                    <circle
                      className="sc-tw"
                      cx="285.4"
                      cy="53"
                      r="1.6"
                      fill="#F6EDE0"
                      opacity="0.45"
                      style={{ animationDelay: "0.7s" }}
                    />
                    <circle
                      className="sc-tw"
                      cx="239.6"
                      cy="81.8"
                      r="1.6"
                      fill="#F6EDE0"
                      opacity="0.45"
                      style={{ animationDelay: "1.4s" }}
                    />
                    <circle
                      className="sc-tw"
                      cx="212.6"
                      cy="63.3"
                      r="1.6"
                      fill="#F6EDE0"
                      opacity="0.45"
                      style={{ animationDelay: "2.1s" }}
                    />
                    <circle
                      cx="250"
                      cy="53"
                      r="15"
                      fill="none"
                      stroke="#F5AE4B"
                      strokeWidth="1"
                      strokeDasharray="1.5 4"
                      strokeLinecap="round"
                      opacity=".55"
                    />
                    <circle
                      className="sc-pulse"
                      cx="250"
                      cy="53"
                      r="9"
                      fill="#F5AE4B"
                      opacity=".22"
                    />
                    <g transform="translate(250 53) scale(1.3)">
                      <path
                        className="sc-pulse"
                        d="M0 -5 Q0.9 -0.9 5 0 Q0.9 0.9 0 5 Q-0.9 0.9 -5 0 Q-0.9 -0.9 0 -5Z"
                        fill="#F5AE4B"
                      />
                    </g>
                    <path
                      className="sc-bridge"
                      d="M105.4 28.3 Q169.7 2 234 53"
                      pathLength="100"
                      fill="none"
                      stroke="#F5AE4B"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeDasharray="100"
                      opacity=".7"
                      style={{ animationDelay: "2.20s" }}
                    />
                    <text
                      x="70"
                      y="104"
                      textAnchor="middle"
                      fontFamily="Fraunces, Georgia, serif"
                      fontWeight="600"
                      fontSize="10"
                      letterSpacing="1.8"
                      fill="#F6EDE0"
                      opacity=".85"
                    >
                      ROHINI
                    </text>
                    <text
                      x="250"
                      y="104"
                      textAnchor="middle"
                      fontFamily="Fraunces, Georgia, serif"
                      fontWeight="600"
                      fontSize="10"
                      letterSpacing="1.8"
                      fill="#F6EDE0"
                      opacity=".85"
                    >
                      SWATI
                    </text>
                    <g className="sc-sun">
                      <g transform="translate(136 128) scale(1.7)">
                        <circle r="26" fill="#DB6143" />
                        <path
                          d="M-10 0q5 5 10 0"
                          stroke="#1D1C31"
                          strokeWidth="3.5"
                          fill="none"
                          strokeLinecap="round"
                        />
                        <circle cx="-11" cy="9" r="3.6" fill="#AC312A" opacity=".35" />
                      </g>
                    </g>
                    <g className="sc-moon">
                      <g transform="translate(186 128) scale(1.7) translate(-78 -62)">
                        <path
                          d="M80.31 40.12 A22 22 0 1 0 100.00 62.00 A15 15 0 1 1 80.31 40.12Z"
                          fill="#CDCEEE"
                        />
                        <path
                          d="M63.6 64.4q3.7 3.7 7.4 0"
                          stroke="#1D1C31"
                          strokeWidth="2.6"
                          fill="none"
                          strokeLinecap="round"
                        />
                        <circle cx="66" cy="72" r="2.9" fill="#AC312A" opacity=".3" />
                      </g>
                    </g>
                  </svg>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3.5">
                <div className="pop bg-card border border-border rounded-[20px] py-4.5 px-5 [--d:80ms]">
                  <span className="text-[13px] font-semibold text-muted-foreground">
                    Your Moon nakshatra
                  </span>
                  <div className="fr text-[22px] leading-[28px] font-semibold">Rohini, pada 2</div>
                </div>
                <div className="pop bg-card border border-border rounded-[20px] py-4.5 px-5 [--d:140ms]">
                  <span className="text-[13px] font-semibold text-muted-foreground">
                    Arjun's Moon nakshatra
                  </span>
                  <div className="fr text-[22px] leading-[28px] font-semibold">Swati, pada 3</div>
                </div>
                <div className="pop bg-card border border-border rounded-[20px] py-4.5 px-5 [--d:190ms]">
                  <span className="text-[13px] font-semibold text-muted-foreground">Zodiac</span>
                  <div className="fr text-[22px] leading-[28px] font-semibold">Pisces and Leo</div>
                </div>
                <div className="pop bg-card border border-border rounded-[20px] py-4.5 px-5 [--d:230ms]">
                  <span className="text-[13px] font-semibold text-muted-foreground">
                    5-minute quiz
                  </span>
                  <div className="fr text-[22px] leading-[28px] font-semibold">
                    Secure and anxious
                  </div>
                </div>
              </div>
            </div>
            <div
              className={`[grid-area:1/1] flex-1 flex flex-col gap-3.5 ${step2 ? "swap" : "invisible"}`}
              aria-hidden={!step2}
              inert={!step2}
            >
              <div className="bg-card border border-border rounded-[20px] p-6 flex gap-5 items-center flex-wrap">
                <div className="flex flex-col">
                  <span className="text-[13px] font-semibold text-muted-foreground">
                    Vedic · Tradition
                  </span>
                  <span className="fr text-[32px] leading-[38px] font-semibold tracking-[-0.01em]">
                    A strong match
                  </span>
                  <span className="tab-num text-[14px] leading-[20px] text-muted-foreground">
                    28 of 36 gunas. 18 is the usual bar.
                  </span>
                </div>
                <p className="m-0 flex-[1_1_220px] text-[16px] leading-[24px]">
                  Seven of eight kootas are strong. Bhakoot is low, and your tradition's rules
                  cancel it.
                </p>
              </div>
              <div className="pop bg-chandra-tint rounded-[20px] py-5 px-6 flex flex-col gap-1 [--d:80ms]">
                <span className="text-[13px] font-semibold text-muted-foreground">
                  Western · Tradition
                </span>
                <span className="text-[16px] leading-[24px]">
                  Water meets fire. Arjun brings warmth, you bring depth. Plans help more than
                  surprises.
                </span>
              </div>
              <div className="pop bg-rose-tint rounded-[20px] py-5 px-6 flex flex-col gap-1 [--d:150ms]">
                <span className="text-[13px] font-semibold text-muted-foreground">
                  Relationship science · Research-backed
                </span>
                <span className="text-[16px] leading-[24px]">
                  You want closeness when stressed. Arjun needs a little space first. Reassure, then
                  solve.
                </span>
              </div>
            </div>
            <div
              className={`[grid-area:1/1] flex-1 bg-card border border-border rounded-[20px] py-6 px-7 flex flex-col gap-3.5 ${step3 ? "swap" : "invisible"}`}
              aria-hidden={!step3}
              inert={!step3}
            >
              <div className="flex justify-between items-center gap-3 flex-wrap">
                <h3 className="fr m-0 text-[26px] leading-[32px] font-semibold">Today's orbit</h3>
                <span className="bg-saffron-tint h-7 py-0 px-3 rounded-full inline-flex items-center gap-1.5 text-[14px] font-semibold">
                  <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="#DB6143">
                    <circle cx="12" cy="12" r="6" />
                  </svg>
                  12 days together
                </span>
              </div>
              {orbit.map((o) => (
                <div
                  key={o.t}
                  className="pop flex gap-3.5 items-center py-3.5 px-0 border-t border-border"
                  style={{ "--d": o.d }}
                >
                  <span
                    className="shrink-0 w-7 h-7 rounded-full inline-flex items-center justify-center"
                    style={{ background: o.bg, border: `1.5px solid ${o.bd}` }}
                  >
                    {o.done && (
                      <svg
                        aria-hidden="true"
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#FFFFFF"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                    )}
                  </span>
                  <span className="flex flex-col">
                    <span className="font-semibold text-[16px] leading-[22px]">{o.t}</span>
                    <span className="text-[14px] leading-[20px] text-muted-foreground">{o.s}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
