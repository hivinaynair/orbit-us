import type { ReactNode } from "react";

/** Three ways people use OrbitUs: a one-time check, solo daily use, or both partners together. */
const WAYS = [
  {
    n: 1,
    title: "Check your match in a minute",
    body: "Two birth dates is all it takes. Pick Kundli, zodiac or relationship health. No account, no app.",
    tag: "Free, no sign-up",
    tagBg: "bg-saffron-tint",
    cta: "Check our match",
    href: "#check",
  },
  {
    n: 2,
    title: "Make it a daily ritual",
    body: "A short reading, one check-in and one small habit each morning. Your partner can be just a name and a birthday. They never have to sign up.",
    tag: "Works on your own",
    tagBg: "bg-chandra-tint",
    cta: "See a day in OrbitUs",
    href: "#daily",
  },
  {
    n: 3,
    title: "Better together",
    body: "When your partner joins, you share one orbit and grow a couple streak. Each of you chooses whether to share your mood. Invite them any time, or never.",
    tag: "Invite when ready",
    tagBg: "bg-success-tint",
    cta: "How inviting works",
    href: "#faq",
  },
] as const;

function MatchPreview() {
  return (
    <div className="flex flex-col gap-2 rounded-[16px] bg-secondary px-4 py-3.5">
      <span className="text-[12px] font-semibold leading-4 text-muted-foreground">
        Sample · Tradition
      </span>
      <span className="fr text-[26px] font-semibold leading-8">A good match</span>
      <span className="text-[13px] leading-[18px] text-muted-foreground">
        Higher than about 7 in 10 pairs
      </span>
      <div className="flex gap-[3px]" aria-hidden="true">
        {[1, 1, 1, 1, 1, 1, 0, 1].map((on, i) => (
          <span
            // biome-ignore lint/suspicious/noArrayIndexKey: fixed, decorative bar segments
            key={i}
            className={`h-[5px] flex-1 rounded-[3px] ${on ? "bg-saffron" : "bg-border"}`}
          />
        ))}
      </div>
    </div>
  );
}

function SoloPreview() {
  return (
    <div className="flex flex-col rounded-[16px] bg-secondary px-4 py-2">
      {["Read today's line", "Check in", "Today's habit"].map((t, i) => (
        <span
          key={t}
          className={`flex items-center gap-2.5 py-1.5 text-[14px] font-semibold leading-5 ${i ? "border-t border-border" : ""}`}
        >
          <span
            className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-[1.5px] ${i < 2 ? "border-success bg-success" : "border-input"}`}
          >
            {i < 2 && (
              <svg
                aria-hidden="true"
                width="11"
                height="11"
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
          {t}
        </span>
      ))}
    </div>
  );
}

function TogetherPreview() {
  return (
    <div className="flex items-center gap-3 rounded-[16px] bg-secondary px-4 py-3.5">
      <span className="inline-flex">
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-saffron-tint text-[14px] font-semibold">
          M
        </span>
        <span className="-ml-2.5 inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-chandra text-[14px] font-semibold text-[#1D1C31]">
          A
        </span>
      </span>
      <span className="flex flex-col">
        <span className="text-[14px] font-semibold leading-5">You both finished today</span>
        <span className="text-[13px] leading-[18px] text-muted-foreground">
          Couple streak: 12 days
        </span>
      </span>
    </div>
  );
}

const PREVIEWS: Record<number, ReactNode> = {
  1: <MatchPreview />,
  2: <SoloPreview />,
  3: <TogetherPreview />,
};

export function WaysToUse() {
  return (
    <section
      id="ways"
      className="mx-auto flex max-w-[1200px] flex-col gap-12 px-6 pt-32"
      aria-labelledby="ways-title"
    >
      <div className="rv flex flex-wrap items-end justify-between gap-x-16 gap-y-6">
        <h2
          id="ways-title"
          className="fr m-0 max-w-[620px] text-[clamp(36px,_4vw,_52px)] font-semibold leading-[1.08] tracking-[-0.02em]"
        >
          Use it once, on your own, or together
        </h2>
        <p className="m-0 max-w-[420px] text-muted-foreground">
          Curious about one match? Check it and go. Want more? Make it a habit, with or without your
          partner on board.
        </p>
      </div>
      <ol className="m-0 grid list-none grid-cols-1 gap-5 p-0 md:grid-cols-3">
        {WAYS.map((w) => (
          <li
            key={w.n}
            className="rv lift flex flex-col gap-4 rounded-[24px] border border-border bg-card p-6"
          >
            <span className="fr tab-num inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary text-[17px] font-semibold text-primary-foreground">
              {w.n}
            </span>
            <h3 className="fr m-0 text-[24px] font-semibold leading-[30px]">{w.title}</h3>
            <p className="m-0 text-[16px] leading-6 text-muted-foreground">{w.body}</p>
            <div className="mt-auto flex flex-col gap-4 pt-2">
              {PREVIEWS[w.n]}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span
                  className={`inline-flex h-7 items-center rounded-full px-3 text-[13px] font-semibold ${w.tagBg}`}
                >
                  {w.tag}
                </span>
                <a className="ul text-[15px] font-semibold text-foreground" href={w.href}>
                  {w.cta}
                </a>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
