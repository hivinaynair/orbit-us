export function Pricing() {
  return (
    <section className="border-t border-border" id="pricing">
      <div className="max-w-[1200px] my-0 mx-auto py-30 px-6 flex flex-wrap gap-14 items-start">
        <div className="rv flex-[1_1_320px] min-w-0 flex flex-col gap-4">
          <h2 className="fr m-0 text-[clamp(36px,_4vw,_52px)] leading-[1.08] font-semibold tracking-[-0.02em]">
            Free while we grow
          </h2>
          <p className="m-0 text-muted-foreground">
            Everything on this page is free: the match, the daily orbit, Guru and Practise. No card,
            no trial.
          </p>
        </div>
        <div className="flex-[1.4_1_560px] min-w-0 max-w-[520px] grid grid-cols-1 gap-5">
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
                Your full match, no sign-up needed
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
              href="#check"
            >
              Start free
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
