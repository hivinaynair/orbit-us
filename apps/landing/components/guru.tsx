"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/motion";

type Phase = "thinking" | "typing" | "done";

const ANSWERS = [
  {
    ask: "Why do we keep fighting about money?",
    text: "You're not alone: money is the fight couples repeat most, and it rarely settles by itself. Your quiz says Arjun goes quiet under stress, while you want to talk it through right away. Try a 20-minute money talk this Sunday, when you're both rested. Start with one shared goal, not last month's spending. Want to practise the first line with me?",
    src: [
      ["Research-backed", "var(--success-tint)"],
      ["From your quiz", "var(--rose-tint)"],
      ["From your journal", "var(--chandra-tint)"],
    ],
  },
  {
    ask: "Our Bhakoot score is 0. Should we worry?",
    text: "No need to worry. Bhakoot looks at where your two Moon signs sit from each other. Many traditions cancel a low Bhakoot when the sign lords are friends, and yours are. It is one of eight kootas, and your other seven are strong. Research also finds that how you treat each other every day matters far more than any score.",
    src: [
      ["From your charts", "var(--saffron-tint)"],
      ["Tradition", "var(--secondary)"],
      ["Research-backed", "var(--success-tint)"],
    ],
  },
  {
    ask: "How do I ask to visit my parents more often?",
    text: 'Pick a calm moment, not right after a visit. Start with what you feel, not what Arjun does: "I miss Mumma. Can we plan a trip together?" Your journal shows you two feel closest after weekends with no plans, so offer one of those in return. Today is a good day to talk: after 6:40 pm, outside Rahu Kaal.',
    src: [
      ["From your journal", "var(--chandra-tint)"],
      ["Research-backed", "var(--success-tint)"],
      ["Tradition", "var(--secondary)"],
    ],
  },
] as const;

const SOURCE_DELAYS = ["0ms", "70ms", "150ms"];

/** Guru demo: thinking dots, then the answer types out, then its sources pop in. */
export function Guru() {
  const [q, setQ] = useState(0);
  const [phase, setPhase] = useState<Phase>("done");
  const [chars, setChars] = useState<number>(ANSWERS[0].text.length);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clear = useCallback(() => {
    for (const t of timers.current) {
      clearTimeout(t);
      clearInterval(t);
    }
    timers.current = [];
  }, []);
  useEffect(() => clear, [clear]);

  const ask = (i: number) => {
    clear();
    const full = (ANSWERS[i] ?? ANSWERS[0]).text.length;
    setQ(i);
    if (prefersReducedMotion()) {
      setPhase("done");
      setChars(full);
      return;
    }
    setPhase("thinking");
    setChars(0);
    timers.current.push(
      setTimeout(() => {
        setPhase("typing");
        const iv = setInterval(() => {
          setChars((n) => {
            const next = n + 3;
            if (next >= full) {
              clearInterval(iv);
              setPhase("done");
              return full;
            }
            return next;
          });
        }, 18);
        timers.current.push(iv);
      }, 750),
    );
  };

  const A = ANSWERS[q] ?? ANSWERS[0];
  const questions = ANSWERS.map((a, i) => {
    const on = q === i;
    return {
      text: a.ask,
      sel: on,
      bg: on ? "var(--card)" : "transparent",
      bd: on ? "var(--foreground)" : "var(--border)",
      pick: () => ask(i),
    };
  });
  const askText = A.ask;
  const thinking = phase === "thinking";
  const answering = phase !== "thinking";
  const typing = phase === "typing";
  const answerDone = phase === "done";
  const typed = A.text.slice(0, chars);
  const sources = A.src.map(([label, bg], i) => ({ label, bg, d: SOURCE_DELAYS[i] }));

  return (
    <section className="bg-secondary border-t border-border border-b border-border" id="guru">
      <div className="max-w-[1200px] my-0 mx-auto py-30 px-6 flex flex-wrap gap-14 items-center">
        <div className="rv flex-[1_1_380px] min-w-0 flex flex-col gap-5">
          <div className="w-50 -ml-4">
            <svg
              className="sc-root"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 320 200"
              width="100%"
              role="img"
              aria-label="The moon listening while the sun talks"
            >
              <g transform="translate(44 46) scale(0.9)">
                <path
                  className="sc-tw"
                  d="M0 -5 Q0.9 -0.9 5 0 Q0.9 0.9 0 5 Q-0.9 0.9 -5 0 Q-0.9 -0.9 0 -5Z"
                  fill="#F4A437"
                  style={{ animationDelay: "0.0s" }}
                />
              </g>
              <g transform="translate(276 40) scale(1)">
                <path
                  className="sc-tw"
                  d="M0 -5 Q0.9 -0.9 5 0 Q0.9 0.9 0 5 Q-0.9 0.9 -5 0 Q-0.9 -0.9 0 -5Z"
                  fill="#F4A437"
                  style={{ animationDelay: "0.6s" }}
                />
              </g>
              <g transform="translate(292 96) scale(0.7)">
                <path
                  className="sc-tw"
                  d="M0 -5 Q0.9 -0.9 5 0 Q0.9 0.9 0 5 Q-0.9 0.9 -5 0 Q-0.9 -0.9 0 -5Z"
                  fill="#F4A437"
                  style={{ animationDelay: "1.2s" }}
                />
              </g>
              <g transform="translate(30 108) scale(0.7)">
                <path
                  className="sc-tw"
                  d="M0 -5 Q0.9 -0.9 5 0 Q0.9 0.9 0 5 Q-0.9 0.9 -5 0 Q-0.9 -0.9 0 -5Z"
                  fill="#F4A437"
                  style={{ animationDelay: "1.8s" }}
                />
              </g>
              <defs>
                <radialGradient id="gplistening">
                  <stop offset=".45" stopColor="#F4A437" stopOpacity="0.38" />
                  <stop offset="1" stopColor="#F4A437" stopOpacity="0" />
                </radialGradient>
              </defs>
              <circle
                className="sc-halo"
                cx="160"
                cy="104"
                r="92"
                fill="url(#gplistening)"
                style={{ transformOrigin: "160px 104px" }}
              />
              <path
                d="M40 150 Q160 206 280 150"
                fill="none"
                stroke="#56566B"
                strokeWidth="1.6"
                strokeDasharray="3 6"
                strokeLinecap="round"
                opacity="0.55"
              />
              <g className="sc-sun">
                <g transform="translate(118 108) rotate(6) scale(1.9)">
                  <circle r="26" fill="#DB6143" />
                  <circle cx="-9" cy="-3" r="2.5" fill="#1D1C31" />
                  <circle cx="9" cy="-3" r="2.5" fill="#1D1C31" />
                  <path
                    d="M-5 8q5 4 10 0"
                    stroke="#1D1C31"
                    strokeWidth="2.4"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="-15" cy="7" r="3.6" fill="#AC312A" opacity=".35" />
                  <circle cx="15" cy="7" r="3.6" fill="#AC312A" opacity=".35" />
                </g>
              </g>
              <g className="sc-moon">
                <g transform="translate(212 104) rotate(-10) scale(1.9) translate(-78 -62)">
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
              <circle
                className="sc-pulse"
                cx="150"
                cy="58"
                r="4"
                fill="#F4A437"
                style={{ animationDelay: "0s" }}
              />
              <circle
                className="sc-pulse"
                cx="164"
                cy="52"
                r="4"
                fill="#F4A437"
                style={{ animationDelay: "0.3s" }}
              />
              <circle
                className="sc-pulse"
                cx="178"
                cy="58"
                r="4"
                fill="#F4A437"
                style={{ animationDelay: "0.6s" }}
              />
            </svg>
          </div>
          <h2 className="fr m-0 text-[clamp(36px,_4vw,_52px)] leading-[1.08] font-semibold tracking-[-0.02em]">
            Ask Guru. It knows you both.
          </h2>
          <p className="m-0 text-muted-foreground">
            Guru is a calm AI coach that has read your charts, your quiz and the journal entries you
            choose to share. Ask anything, any time, in English, Hindi or Hinglish. Try one:
          </p>
          <div className="flex flex-col gap-2 items-start">
            {questions.map((q) => (
              <button
                key={q.text}
                className="chip text-left min-h-[44px] py-2.5 px-4 rounded-full text-foreground text-[16px] leading-[22px] font-medium"
                type="button"
                onClick={q.pick}
                aria-pressed={q.sel}
                style={{ border: `1px solid ${q.bd}`, background: q.bg }}
              >
                {q.text}
              </button>
            ))}
          </div>
        </div>
        <div className="flex-[1.2_1_500px] min-w-0 bg-card border border-border rounded-[28px] flex flex-col h-150 overflow-hidden">
          <div className="flex items-center gap-3 py-4 px-5.5 border-b border-border">
            <span className="w-9 h-9 rounded-full bg-[#26245E] inline-flex items-center justify-center">
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24">
                <circle cx="10" cy="12" r="5" fill="#DB6143" />
                <path d="M15.5 7.2a5 5 0 1 0 2.2 8.7 4 4 0 1 1-2.2-8.7z" fill="#CDCEEE" />
              </svg>
            </span>
            <span className="flex flex-col">
              <span className="font-semibold text-[16px] leading-[20px]">Guru</span>
              <span className="text-[13px] leading-[18px] text-muted-foreground">
                Knows Meera and Arjun's charts
              </span>
            </span>
          </div>
          <div className="flex-1 p-5.5 flex flex-col gap-3.5 overflow-hidden">
            <span className="pop self-end max-w-[80%] bg-primary text-primary-foreground py-3 px-4 rounded-[20px_20px_6px_20px] text-[16px] leading-[23px]">
              {askText}
            </span>
            {thinking && (
              <span
                className="self-start bg-secondary py-3.5 px-4.5 rounded-[20px_20px_20px_6px] inline-flex gap-1.5"
                role="status"
                aria-label="Guru is thinking"
              >
                <span className="tdot [--d:0ms]"></span>
                <span className="tdot [--d:150ms]"></span>
                <span className="tdot [--d:300ms]"></span>
              </span>
            )}
            {answering && (
              <div className="self-start max-w-[92%] flex flex-col gap-3">
                <p
                  className="m-0 bg-secondary py-3.5 px-4.5 rounded-[20px_20px_20px_6px] text-[16px] leading-[25px]"
                  aria-live="polite"
                >
                  {typed}
                  {typing && <span className="caret" aria-hidden="true"></span>}
                </p>
                {answerDone && (
                  <div className="flex flex-wrap gap-1.5">
                    {sources.map((src) => (
                      <span
                        key={src.label}
                        className="pop inline-flex items-center gap-1.5 h-7 py-0 px-3 rounded-full text-[13px] font-semibold"
                        style={{ background: src.bg, "--d": src.d }}
                      >
                        {src.label}
                      </span>
                    ))}
                    <span className="pop inline-flex items-center gap-1.5 h-7 py-0 px-3 rounded-full text-[13px] font-semibold border border-border [--d:260ms]">
                      <svg
                        aria-hidden="true"
                        width="14"
                        height="14"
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
                      Read aloud
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>
          <div className="py-3.5 px-4.5 border-t border-border flex gap-2.5 items-center">
            <label
              className="absolute w-[1px] h-[1px] overflow-hidden [clip:rect(0_0_0_0)]"
              htmlFor="guru-ask"
            >
              Ask Guru
            </label>
            <input
              className="flex-1 min-w-0 h-11 rounded-full border border-input py-0 px-4.5 bg-card text-foreground text-[16px]"
              id="guru-ask"
              type="text"
              placeholder="Ask anything about you two"
            />
            <button
              className="btn btn-g w-11 h-11 rounded-full border border-border bg-card text-foreground inline-flex items-center justify-center"
              type="button"
              aria-label="Speak your question"
            >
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
                <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
                <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                <path d="M12 19v3" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
