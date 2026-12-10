export function Pricing() {
  return (
    <section className="border-t border-border" id="pricing">
      <div className="max-w-[1200px] my-0 mx-auto py-30 px-6 flex flex-wrap gap-14 items-start">
        <div className="rv flex-[1_1_320px] min-w-0 flex flex-col gap-4">
          <h2 className="fr m-0 text-[clamp(36px,_4vw,_52px)] leading-[1.08] font-semibold tracking-[-0.02em]">
            Free now. Plus later.
          </h2>
          <p className="m-0 text-muted-foreground">
            Everything on this page is free while we grow. When Plus arrives, we'll tell you what it
            adds before anything changes.
          </p>
        </div>
        <div className="pricegrid flex-[1.4_1_560px] min-w-0 grid grid-cols-2 gap-5">
          <div className="lift s12-sm border-[2px] border-foreground rounded-[28px] p-8 flex flex-col gap-4.5 min-w-0">
            <div className="flex justify-between items-baseline gap-3">
              <span className="fr text-[26px] leading-[32px] font-semibold">Free</span>
              <span className="text-[14px] font-semibold text-muted-foreground">Available now</span>
            </div>
            <span className="fr tab-num text-[48px] leading-[52px] font-semibold tracking-[-0.02em]">
              ₹0
            </span>
            <ul className="[list-style:none] m-0 p-0 flex flex-col gap-2.5 text-[16px] leading-[23px]">
              <li className="flex gap-2.5">
                <svg
                  aria-hidden="true"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#017272"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ flexShrink: "0", marginTop: "3px" }}
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                All three lenses and full Kundli match
              </li>
              <li className="flex gap-2.5">
                <svg
                  aria-hidden="true"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#017272"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ flexShrink: "0", marginTop: "3px" }}
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                Daily reading and Today's orbit
              </li>
              <li className="flex gap-2.5">
                <svg
                  aria-hidden="true"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#017272"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ flexShrink: "0", marginTop: "3px" }}
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                Guru, up to 15 questions a day
              </li>
              <li className="flex gap-2.5">
                <svg
                  aria-hidden="true"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#017272"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ flexShrink: "0", marginTop: "3px" }}
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                Practise, journal and streaks
              </li>
            </ul>
            <a
              className="btn btn-p mt-auto bg-primary text-primary-foreground h-13 rounded-full flex items-center justify-center text-[17px] font-semibold no-underline"
              href="#start"
            >
              Start free
            </a>
          </div>
          <div className="s12-sm border border-border rounded-[28px] p-8 flex flex-col gap-4.5 bg-secondary min-w-0">
            <div className="flex justify-between items-baseline gap-3">
              <span className="fr text-[26px] leading-[32px] font-semibold">Plus</span>
              <span className="text-[14px] font-semibold text-muted-foreground">Coming later</span>
            </div>
            <span className="fr text-[48px] leading-[52px] font-semibold text-muted-foreground">
              Soon
            </span>
            <p className="m-0 text-[16px] leading-[24px] text-muted-foreground">
              Extras for couples who want more. Nothing you use for free today moves behind Plus.
            </p>
            <span className="mt-auto text-[15px] leading-[22px] flex gap-2.5 items-center">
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
                <rect width="14" height="20" x="5" y="2" rx="2" />
                <path d="M12 18h.01" />
              </svg>
              iPhone and Android apps coming soon
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
