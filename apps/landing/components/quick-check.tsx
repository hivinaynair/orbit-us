"use client";

import { type FormEvent, useState } from "react";

type Lens = "vedic" | "western" | "health";

const LENSES: { id: Lens; name: string }[] = [
  { id: "vedic", name: "Kundli" },
  { id: "western", name: "Zodiac" },
  { id: "health", name: "Relationship" },
];

/** Where the quick check lives once the web app serves it, for example https://app.example.com */
const APP_URL = process.env.NEXT_PUBLIC_APP_URL;

const inputCls =
  "h-13 border border-input rounded-[16px] px-4 text-[17px] bg-background text-foreground w-full min-w-0";

function Pill({ children, onDark }: { children: string; onDark?: boolean }) {
  return (
    <span
      className={`self-start h-6 px-2.5 rounded-full text-[13px] font-semibold inline-flex items-center ${
        onDark ? "bg-white/15" : "bg-white"
      }`}
    >
      {children}
    </span>
  );
}

function Row({ label, children, d }: { label: string; children: React.ReactNode; d: string }) {
  return (
    <div className="pop flex gap-3.5 py-3 border-t border-[#E8E6EF]" style={{ "--d": d }}>
      <span className="w-16 shrink-0 text-[13px] font-semibold text-[#56566B]">{label}</span>
      <span className="text-[15px] leading-[21px]">{children}</span>
    </div>
  );
}

function Quiz({ name, d }: { name: string; d: string }) {
  return (
    <div
      className="pop flex gap-3 items-center py-3 border-t border-[#E8E6EF]"
      style={{ "--d": d }}
    >
      <span className="w-2.5 h-2.5 rounded-full bg-[#C2577A] shrink-0" />
      <b className="flex-1 text-[15px] leading-[21px] font-semibold">{name}</b>
      <span className="text-[13px] text-[#56566B]">10 questions</span>
    </div>
  );
}

/**
 * All three samples sit in one grid cell, so the card is always as tall as the tallest one
 * and switching lenses never moves the page. Only the active one is visible.
 */
function Panel({
  id,
  active,
  children,
}: {
  id: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <div
      id={`lens-${id}`}
      role="tabpanel"
      aria-hidden={!active}
      inert={!active}
      className={`[grid-area:1/1] p-6 flex flex-col gap-4 ${active ? "swap" : "invisible"}`}
    >
      {children}
    </div>
  );
}

/** "Check your match in a minute": two birth dates, plus a sample result that follows the lens. */
export function QuickCheck() {
  const [lens, setLens] = useState<Lens>("vedic");
  const [you, setYou] = useState("");
  const [them, setThem] = useState("");
  const [soon, setSoon] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (APP_URL) {
      const q = new URLSearchParams({ you, them, lens });
      window.location.assign(`${APP_URL}/check?${q}`);
      return;
    }
    setSoon(true);
  };

  return (
    <section className="bg-secondary border-b border-border" id="check">
      <div className="max-w-[1200px] my-0 mx-auto py-28 px-6 flex flex-wrap gap-y-12 gap-x-20 items-center">
        <div className="rv flex-[1_1_440px] min-w-0 flex flex-col gap-5">
          <h2 className="fr m-0 text-[clamp(36px,_4vw,_52px)] leading-[1.08] font-semibold tracking-[-0.02em]">
            Check your match in a minute
          </h2>
          <p className="m-0 text-muted-foreground max-w-[440px]">
            Two birth dates are enough to start. Free, no sign-up. Save it only if you want to come
            back.
          </p>
          <form onSubmit={submit} className="flex flex-col gap-3 max-w-[520px] mt-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="flex flex-col gap-1.5 min-w-0">
                <span className="text-[14px] font-semibold">Your birth date</span>
                <input
                  className={inputCls}
                  type="date"
                  required
                  value={you}
                  onChange={(e) => setYou(e.target.value)}
                />
              </label>
              <label className="flex flex-col gap-1.5 min-w-0">
                <span className="text-[14px] font-semibold">Their birth date</span>
                <input
                  className={inputCls}
                  type="date"
                  required
                  value={them}
                  onChange={(e) => setThem(e.target.value)}
                />
              </label>
            </div>
            <button
              type="submit"
              className="btn btn-p bg-primary text-primary-foreground h-14 rounded-full flex items-center justify-center gap-2.5 text-[17px] font-semibold border-0 cursor-pointer"
            >
              See our match
              <svg
                className="arr"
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
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </button>
            <span className="text-[13px] leading-[18px] text-muted-foreground" aria-live="polite">
              {soon
                ? "Personal results open with our web app very soon. Until then, the sample shows how yours will read."
                : "Nothing is kept unless you save it. For adults 18 and over."}
            </span>
          </form>
        </div>

        <div className="rv flex-[1_1_460px] min-w-0">
          <div className="bg-white text-[#1D1C31] border border-[#E8E6EF] rounded-[28px] overflow-hidden shadow-(--hb-shadow) [--hb-shadow:0_1px_2px_rgba(29,28,49,.06),0_24px_64px_rgba(29,28,49,.12)]">
            <div className="flex items-center gap-3 py-3.5 pr-4 pl-5 border-b border-[#E8E6EF] flex-wrap">
              <span className="text-[13px] font-semibold text-[#56566B]">
                Sample · Meera and Arjun
              </span>
              <div
                role="tablist"
                aria-label="Which lens"
                className="ml-auto flex gap-1 p-1 rounded-full bg-[#F4F3F8]"
              >
                {LENSES.map((l) => {
                  const on = lens === l.id;
                  return (
                    <button
                      key={l.id}
                      type="button"
                      role="tab"
                      aria-selected={on}
                      aria-controls={`lens-${l.id}`}
                      className={`chip h-9 px-3.5 rounded-full border-0 text-[14px] font-semibold ${
                        on ? "bg-white text-[#1D1C31]" : "bg-transparent text-[#56566B]"
                      }`}
                      onClick={() => setLens(l.id)}
                    >
                      {l.name}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid">
              <Panel id="vedic" active={lens === "vedic"}>
                <div className="bg-[#26245E] text-white rounded-[22px] p-6 flex flex-col gap-2">
                  <Pill onDark>Tradition</Pill>
                  <span className="fr text-[30px] leading-[36px] font-semibold">
                    A good match, strong in temperament
                  </span>
                  <span className="text-[15px] leading-[22px] text-[#E4E4F6]">
                    25 of 36 gunas. Higher than about 7 in 10 pairs, and 18 is the usual bar.
                  </span>
                  <div aria-hidden="true" className="flex gap-1 mt-1.5">
                    {[1, 1, 1, 1, 1, 1, 0, 1].map((on, i) => (
                      <span
                        // biome-ignore lint/suspicious/noArrayIndexKey: fixed decorative bars
                        key={i}
                        className={`flex-1 h-1.5 rounded-[3px] ${on ? "bg-[#F5AE4B]" : "bg-white/20"}`}
                      />
                    ))}
                  </div>
                </div>
                <span className="text-[15px] leading-[22px] text-[#56566B]">
                  Where you click: a similar temperament. Worth a talk: Bhakoot, which many
                  traditions cancel for you two.
                </span>
              </Panel>

              <Panel id="western" active={lens === "western"}>
                <div className="bg-[#EFEFFB] rounded-[22px] p-6 flex flex-col gap-2">
                  <Pill>Tradition</Pill>
                  <span className="fr text-[30px] leading-[36px] font-semibold">
                    Warm together, at different speeds
                  </span>
                  <span className="text-[15px] leading-[22px] text-[#4A4A66]">
                    Water meets fire. One of you feels deeply, the other shows it loudly. Patience
                    helps you both.
                  </span>
                </div>
                <div className="flex flex-col">
                  <Row label="Sun" d="60ms">
                    <b className="font-semibold">Pisces and Leo.</b> Plans help more than surprises.
                  </Row>
                  <Row label="Moon" d="110ms">
                    <b className="font-semibold">Gemini and Scorpio.</b> Talk it out, then give each
                    other quiet.
                  </Row>
                </div>
              </Panel>

              <Panel id="health" active={lens === "health"}>
                <div className="bg-[#FBE8EF] rounded-[22px] p-6 flex flex-col gap-2">
                  <Pill>Research-backed</Pill>
                  <span className="fr text-[30px] leading-[36px] font-semibold">
                    How you two handle the hard days
                  </span>
                  <span className="text-[15px] leading-[22px] text-[#4A4A66]">
                    No stars here. You each answer 10 short questions in private, and you see
                    results once you both finish.
                  </span>
                </div>
                <div className="flex flex-col">
                  <Quiz name="Making up after a fight" d="60ms" />
                  <Quiz name="Feeling appreciated" d="110ms" />
                </div>
                <span className="text-[13px] leading-[18px] text-[#56566B]">
                  Built on research from 11,196 couples (Joel et al., 2020), not on star signs.
                </span>
              </Panel>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
