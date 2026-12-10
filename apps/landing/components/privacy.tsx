export function Privacy() {
  return (
    <section className="max-w-[1200px] my-0 mx-auto pt-0 px-6 pb-32" id="privacy">
      <div className="rv bg-chandra-tint rounded-[32px] p-14 flex flex-wrap gap-y-10 gap-x-16 items-center">
        <div className="flex-[1_1_360px] min-w-0 flex flex-col gap-4">
          <div className="w-55 -ml-3">
            <svg
              className="sc-root"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 320 200"
              width="100%"
              role="img"
              aria-label="The moon resting its head on the sun"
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
                <radialGradient id="gpcud">
                  <stop offset=".45" stopColor="#F4A437" stopOpacity="0.38" />
                  <stop offset="1" stopColor="#F4A437" stopOpacity="0" />
                </radialGradient>
              </defs>
              <circle
                className="sc-halo"
                cx="160"
                cy="100"
                r="92"
                fill="url(#gpcud)"
                style={{ transformOrigin: "160px 100px" }}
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
                <g transform="translate(142 100) rotate(0) scale(2.1)">
                  <circle r="26" fill="#DB6143" />
                  <path
                    d="M-14 -3q4 4 8 0"
                    stroke="#1D1C31"
                    strokeWidth="2.6"
                    fill="none"
                    strokeLinecap="round"
                  />
                  <circle cx="-11" cy="9" r="3.6" fill="#AC312A" opacity=".35" />
                </g>
              </g>
              <g className="sc-moon">
                <g transform="translate(186 92) rotate(-18) scale(2) translate(-78 -62)">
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
              <g transform="translate(214 44) scale(1.5)">
                <path
                  className="sc-tw"
                  d="M0 -5 Q0.9 -0.9 5 0 Q0.9 0.9 0 5 Q-0.9 0.9 -5 0 Q-0.9 -0.9 0 -5Z"
                  fill="#F4A437"
                  style={{ animationDelay: "0s" }}
                />
              </g>
              <g transform="translate(232 60) scale(0.9)">
                <path
                  className="sc-tw"
                  d="M0 -5 Q0.9 -0.9 5 0 Q0.9 0.9 0 5 Q-0.9 0.9 -5 0 Q-0.9 -0.9 0 -5Z"
                  fill="#F4A437"
                  style={{ animationDelay: "0.8s" }}
                />
              </g>
            </svg>
          </div>
          <h2 className="fr m-0 text-[clamp(32px,_3.4vw,_44px)] leading-[1.1] font-semibold tracking-[-0.02em]">
            Private by default. Yours to share.
          </h2>
          <p className="m-0 text-muted-foreground">
            Love is personal. So is your data. You decide, step by step, what OrbitUs may use and
            what Arjun can see.
          </p>
        </div>
        <ul className="flex-[1_1_420px] min-w-0 [list-style:none] m-0 p-0 flex flex-col">
          <li className="flex gap-4 py-4.5 px-0 border-b border-[color-mix(in_oklab,_var(--foreground)_12%,_transparent)]">
            <svg
              aria-hidden="true"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ flexShrink: "0", marginTop: "2px" }}
            >
              <rect width="18" height="11" x="3" y="11" rx="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
            <span>
              <b className="font-semibold block">Stored in Singapore, never sold</b>
              <span className="text-[15px] leading-[22px] text-muted-foreground">
                Encrypted, and deleted when you ask.
              </span>
            </span>
          </li>
          <li className="flex gap-4 py-4.5 px-0 border-b border-[color-mix(in_oklab,_var(--foreground)_12%,_transparent)]">
            <svg
              aria-hidden="true"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ flexShrink: "0", marginTop: "2px" }}
            >
              <path d="M9 11 12 14 22 4" />
              <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
            </svg>
            <span>
              <b className="font-semibold block">Consent for each use</b>
              <span className="text-[15px] leading-[22px] text-muted-foreground">
                Readings, Guru and reminders each ask first, as India's DPDP Act expects.
              </span>
            </span>
          </li>
          <li className="flex gap-4 py-4.5 px-0 border-b border-[color-mix(in_oklab,_var(--foreground)_12%,_transparent)]">
            <svg
              aria-hidden="true"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ flexShrink: "0", marginTop: "2px" }}
            >
              <path d="M2.06 12.35a1 1 0 0 1 0-.7 10.75 10.75 0 0 1 19.88 0 1 1 0 0 1 0 .7 10.75 10.75 0 0 1-19.88 0" />
              <circle cx="12" cy="12" r="3" />
            </svg>
            <span>
              <b className="font-semibold block">You choose what your partner sees</b>
              <span className="text-[15px] leading-[22px] text-muted-foreground">
                Share a check-in, keep a journal entry. Change it any time.
              </span>
            </span>
          </li>
          <li className="flex gap-4 py-4.5 px-0">
            <svg
              aria-hidden="true"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ flexShrink: "0", marginTop: "2px" }}
            >
              <path d="M2 9.5a5.5 5.5 0 0 1 9.59-3.68.56.56 0 0 0 .82 0A5.5 5.5 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.49 5.31a2 2 0 0 1-3 .02L5 15c-1.5-1.5-3-3.2-3-5.5" />
            </svg>
            <span>
              <b className="font-semibold block">Made for adults</b>
              <span className="text-[15px] leading-[22px] text-muted-foreground">
                OrbitUs is for people 18 and over.
              </span>
            </span>
          </li>
        </ul>
      </div>
    </section>
  );
}
