const STARS = [
  ["6%", "18%", 3, 0],
  ["47%", "6%", 2, 600],
  ["88%", "9%", 3, 3000],
  ["94%", "62%", 2, 1800],
  ["3%", "80%", 2, 4200],
] as const;

const SPARKLE = "M0 -5 Q0.9 -0.9 5 0 Q0.9 0.9 0 5 Q-0.9 0.9 -5 0 Q-0.9 -0.9 0 -5Z";
const SPARKLES = [
  [44, 46, 0.9, "0s"],
  [276, 40, 1, "0.6s"],
  [292, 96, 0.7, "1.2s"],
  [30, 108, 0.7, "1.8s"],
] as const;

/** The logo's sun and moon drift apart and come back together. */
function SuryaChandraTogether() {
  return (
    <svg
      className="sc-root"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 320 200"
      width="100%"
      role="img"
      aria-label="The OrbitUs sun and moon, drifting apart and coming back together"
    >
      {SPARKLES.map(([x, y, s, d]) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y}) scale(${s})`}>
          <path className="sc-tw" style={{ animationDelay: d }} d={SPARKLE} fill="#F4A437" />
        </g>
      ))}
      <defs>
        <radialGradient id="hero-glow">
          <stop offset=".45" stopColor="#F4A437" stopOpacity="0.38" />
          <stop offset="1" stopColor="#F4A437" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle
        className="sc-halo"
        style={{ transformOrigin: "160px 92px" }}
        cx="160"
        cy="92"
        r="96"
        fill="url(#hero-glow)"
      />
      <circle
        className="sc-rip"
        cx="164"
        cy="92"
        r="30"
        fill="none"
        stroke="#F4A437"
        strokeWidth="1.5"
      />
      <circle
        className="sc-rip"
        style={{ animationDelay: "0.25s" }}
        cx="164"
        cy="92"
        r="30"
        fill="none"
        stroke="#F4A437"
        strokeWidth="1.5"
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
      <g className="sc-apartL">
        <g transform="translate(133.6 92) scale(2.2)">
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
      <g className="sc-apartR">
        <g transform="translate(195.2 92) scale(2.2) translate(-78 -62)">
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
  );
}

export function Hero() {
  return (
    <section
      className="hb hb-white relative overflow-hidden border-b border-(color:--hb-frame)"
      id="top"
    >
      {STARS.map(([left, top, size, d]) => (
        <span
          key={`${left}-${top}`}
          className="star absolute rounded-full bg-(--hb-star)"
          style={{ left, top, width: size, height: size, "--d": `${d}ms` }}
          aria-hidden="true"
        />
      ))}
      <div className="relative max-w-[1200px] my-0 mx-auto pt-26 px-6 pb-28 flex flex-wrap gap-y-12 gap-x-20 items-center">
        <div className="flex-[1_1_480px] min-w-0 flex flex-col gap-6">
          <h1 className="fr en m-0 text-[clamp(34px,_4.4vw,_62px)] leading-[1.03] font-semibold tracking-[-0.025em] text-(color:--hb-fg) [--d:0ms]">
            <span className="whitespace-nowrap">A daily companion</span>
            <br />
            <span className="whitespace-nowrap">for couples.</span>
          </h1>
          <p className="en m-0 text-[20px] leading-[31px] text-(color:--hb-sub) max-w-[500px] [--d:90ms]">
            OrbitUs reads your match three ways: Vedic Kundli, Western zodiac and relationship
            science. Then it helps you two grow a little every day, with a five-minute ritual and
            Guru, an AI coach who knows you both.
          </p>
          <div className="en flex gap-3 flex-wrap [--d:160ms]">
            <a
              className="btn btn-p bg-primary text-primary-foreground h-13 py-0 px-6 rounded-full inline-flex items-center gap-2.5 text-[17px] font-semibold no-underline"
              href="#check"
            >
              Check your match free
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
            </a>
            <a
              className="btn btn-g text-(color:--hb-fg) border border-(color:--hb-line) h-13 py-0 px-6 rounded-full inline-flex items-center text-[17px] font-semibold no-underline"
              href="#how"
            >
              How it works
            </a>
          </div>
          <span className="en text-[14px] leading-[20px] text-(color:--hb-sub) [--d:220ms]">
            Free on the web · English, हिंदी and Hinglish · iPhone and Android coming soon
          </span>
        </div>
        <div className="en-art flex-[1_1_420px] min-w-0 max-w-[560px] mx-auto [--d:120ms]">
          <SuryaChandraTogether />
        </div>
      </div>
    </section>
  );
}
