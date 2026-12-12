"use client";

import Image from "next/image";
import { useState } from "react";

const COLUMNS = [
  {
    title: "Product",
    links: [
      ["How it works", "#how"],
      ["Three lenses", "#lenses"],
      ["Features", "#features"],
      ["Guru AI", "#guru"],
      ["Pricing", "#pricing"],
      ["Check your match", "#check"],
    ],
  },
  {
    title: "Learn",
    links: [
      ["Guna Milan, explained", "#learn-guna"],
      ["Nakshatra pairs", "#learn-nakshatra"],
      ["Manglik, without the fear", "#learn-manglik"],
      ["Western compatibility", "#learn-western"],
      ["The science we use", "#science"],
    ],
  },
  {
    title: "Trust",
    links: [
      ["Privacy", "#privacy"],
      ["Your data and consent", "#data"],
      ["How we use AI", "#ai"],
      ["Safety and helplines", "#help"],
      ["Accessibility", "#a11y"],
    ],
  },
  {
    title: "Company",
    links: [
      ["About us", "#about"],
      ["Contact", "#contact"],
      ["Terms", "#terms"],
      ["Cookie settings", "#cookies"],
    ],
  },
] as const;

const LANGUAGES = ["English", "हिंदी", "Hinglish"] as const;

function PhoneIcon() {
  return (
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
      <rect x="6" y="2" width="12" height="20" rx="3" />
      <path d="M11 18h2" />
    </svg>
  );
}

export function SiteFooter() {
  const [lang, setLang] = useState<(typeof LANGUAGES)[number]>("English");

  return (
    <footer className="bg-secondary border-t border-border relative overflow-hidden">
      <div className="relative max-w-[1200px] mx-auto pt-22 px-6 flex flex-col gap-14">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,2fr)] gap-x-20 gap-y-14">
          <div className="flex flex-col gap-5 max-w-[360px]">
            <a
              href="#top"
              className="flex items-center gap-2.5 text-foreground no-underline self-start"
            >
              <Image
                className="rounded-[10px]"
                src="/brand/app-icon.svg"
                alt=""
                width="36"
                height="36"
                unoptimized
              />
              <span className="fr text-[24px] font-bold tracking-[-0.01em]">OrbitUs</span>
            </a>
            <p className="m-0 text-[16px] leading-[25px] text-muted-foreground">
              A daily companion for couples. Your match read three ways, then five minutes a day to
              grow together.
            </p>
            <fieldset className="flex flex-col gap-2.5 m-0 p-0 border-0 min-w-0">
              <legend className="text-[13px] leading-[18px] font-semibold mb-2.5 p-0">
                Read OrbitUs in
              </legend>
              <div className="flex gap-2 flex-wrap">
                {LANGUAGES.map((l) => {
                  const on = lang === l;
                  return (
                    <button
                      key={l}
                      type="button"
                      aria-pressed={on}
                      onClick={() => setLang(l)}
                      className={`chip h-9 px-3.5 rounded-full border text-foreground text-[14px] font-semibold ${
                        on ? "border-foreground bg-card" : "border-border bg-transparent"
                      }`}
                    >
                      {l}
                    </button>
                  );
                })}
              </div>
            </fieldset>
            <div className="flex gap-2 flex-wrap">
              {["iPhone app soon", "Android app soon"].map((t) => (
                <span
                  key={t}
                  className="h-9 px-3.5 rounded-full border border-dashed border-input inline-flex items-center gap-2 text-[14px] text-muted-foreground"
                >
                  <PhoneIcon />
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-10 text-[15px] leading-[22px]">
            {COLUMNS.map((c) => (
              <nav key={c.title} aria-label={c.title} className="flex flex-col gap-3">
                <span className="text-[13px] leading-[18px] font-semibold text-foreground">
                  {c.title}
                </span>
                {c.links.map(([t, h]) => (
                  <a key={t} className="ul text-muted-foreground self-start" href={h}>
                    {t}
                  </a>
                ))}
              </nav>
            ))}
          </div>
        </div>

        <div className="bg-card border border-border rounded-[20px] py-5 px-6 flex flex-wrap gap-x-6 gap-y-3 items-center">
          <span className="inline-flex items-center gap-2.5 font-semibold text-[15px]">
            <span className="w-8 h-8 rounded-full bg-rose-tint inline-flex items-center justify-center">
              <svg
                aria-hidden="true"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#C2577A"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
              </svg>
            </span>
            Need to talk to someone now?
          </span>
          <span className="flex-[1_1_420px] text-[15px] leading-[22px] text-muted-foreground">
            Emergency{" "}
            <a href="tel:112" className="text-foreground font-semibold">
              112
            </a>{" "}
            · Women Helpline{" "}
            <a href="tel:181" className="text-foreground font-semibold">
              181
            </a>{" "}
            · Tele-MANAS mental health{" "}
            <a href="tel:14416" className="text-foreground font-semibold">
              14416
            </a>
            . Free, 24 hours.
          </span>
          <a
            className="ul text-foreground text-[15px] font-semibold inline-flex items-center gap-1.5"
            href="#help"
          >
            All helplines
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
              <path d="M7 17 17 7" />
              <path d="M8 7h9v9" />
            </svg>
          </a>
        </div>

        <div
          aria-hidden="true"
          className="relative -mx-6 mt-2 h-[clamp(120px,17vw,220px)] overflow-hidden"
        >
          <svg
            viewBox="0 0 1200 240"
            preserveAspectRatio="xMidYMax meet"
            width="100%"
            height="100%"
            className="absolute inset-0"
            aria-hidden="true"
          >
            <path
              d="M 40 120 Q 600 -10 1160 120"
              fill="none"
              stroke="#8A8796"
              strokeWidth="1.4"
              strokeDasharray="3 7"
              strokeLinecap="round"
              opacity=".5"
            />
            <circle className="fo-a" r="7" fill="#DB6143" />
            <circle className="fo-b" r="7" fill="#CDCEEE" stroke="#26245E" strokeWidth="1" />
            <text
              x="600"
              y="262"
              textAnchor="middle"
              style={{ fontFamily: "var(--font-display)" }}
              fontWeight="700"
              fontSize="250"
              letterSpacing="-6"
              fill="#26245E"
              opacity=".07"
            >
              OrbitUs
            </text>
          </svg>
        </div>
      </div>
      <div className="border-t border-border bg-background">
        <div className="max-w-[1200px] mx-auto py-5 px-6 flex flex-wrap gap-x-6 gap-y-2 justify-between text-[14px] leading-[20px] text-muted-foreground">
          <span>© 2026 OrbitUs</span>
          <span>Astrology here is tradition and reflection, not prediction.</span>
        </div>
      </div>
    </footer>
  );
}
