import Image from "next/image";
import { TodayOrbit } from "./today-orbit";

const POINTS = [
  "Changes every day, from your two charts",
  "Habits come from relationship research",
  "No points and no leaderboards",
];

/** "Five minutes a day": the Today screen, with the orbit ticking off as it scrolls into view. */
export function Daily() {
  return (
    <section className="hb hb-white border-y border-border mt-32" id="daily">
      <div className="max-w-[1200px] my-0 mx-auto py-28 px-6 flex flex-wrap gap-y-12 gap-x-20 items-center">
        <div className="rv flex-[1_1_340px] min-w-0 flex flex-col gap-5">
          <h2 className="fr m-0 text-[clamp(36px,_4vw,_52px)] leading-[1.08] font-semibold tracking-[-0.02em]">
            One small orbit each morning
          </h2>
          <p className="m-0 text-[18px] leading-[28px] text-muted-foreground max-w-[440px]">
            Each morning you get a short orbit: a line from your charts, a check-in, one small habit
            and one question. When you both finish, your couple streak grows. Miss a day and nothing
            breaks: you get two rest days a month.
          </p>
          <ul className="m-0 p-0 list-none flex flex-col gap-2.5 text-[16px] leading-[24px]">
            {POINTS.map((p) => (
              <li key={p} className="flex gap-2.5">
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
                  className="shrink-0 mt-[3px]"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                {p}
              </li>
            ))}
          </ul>
        </div>
        <div className="rv flex-[1.4_1_560px] min-w-0 relative pt-12 pb-6 pl-0 sm:pl-6">
          <div className="bg-white text-[#1D1C31] [--foreground:#1D1C31] [--muted-foreground:#56566B] [--border:#E8E6EF] [--secondary:#F4F3F8] rounded-[24px] border border-(color:--hb-frame) overflow-hidden shadow-(--hb-shadow)">
            <div className="flex items-center gap-3 py-3.5 px-5.5 border-b border-[#E8E6EF]">
              <Image
                className="rounded-[8px]"
                src="/brand/app-icon.svg"
                alt=""
                width="26"
                height="26"
                unoptimized
              />
              <span className="font-semibold text-[15px]">Today</span>
              <span className="text-[14px] text-[#56566B]">Match</span>
              <span className="text-[14px] text-[#56566B]">Guru</span>
              <span className="text-[14px] text-[#56566B]">Journal</span>
              <span className="ml-auto inline-flex">
                <span className="w-7 h-7 rounded-full bg-[#FBEBCF] border-[2px] border-white inline-flex items-center justify-center text-[12px] font-semibold">
                  M
                </span>
                <span className="w-7 h-7 -ml-2 rounded-full bg-[#CDCEEE] border-[2px] border-white inline-flex items-center justify-center text-[12px] font-semibold">
                  A
                </span>
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-[minmax(0,_1.2fr)_minmax(0,_1fr)] gap-5 pt-6 px-6 pb-8">
              <div className="flex flex-col gap-3.5 min-w-0">
                <span className="fr text-[28px] leading-[34px] font-semibold">
                  Good morning, Meera and Arjun
                </span>
                <div className="bg-[#FBEBCF] rounded-[20px] p-5 flex flex-col gap-2">
                  <span className="text-[12px] font-semibold text-[#56566B]">
                    From your charts today
                  </span>
                  <span className="fr text-[19px] leading-[27px] font-medium">
                    Moon in Rohini: a soft, steady day. Tell Arjun one thing you admire about them,
                    out loud.
                  </span>
                </div>
                <div className="border border-[#E8E6EF] rounded-[20px] py-4 px-4.5 flex gap-3.5 items-center">
                  <span className="text-[12px] leading-[16px] font-semibold text-[#56566B] w-17.5">
                    A good time to talk
                  </span>
                  <span className="font-semibold">After 6:40 pm</span>
                </div>
              </div>
              <TodayOrbit />
            </div>
          </div>
          <div className="drift hide-sm absolute -left-2 -bottom-2 w-60 bg-white text-[#1D1C31] rounded-[20px] py-4 px-4.5 border border-[#E8E6EF] shadow-(--hb-float) [--dd:0ms]">
            <span className="text-[12px] font-semibold text-[#56566B]">Guna Milan · Tradition</span>
            <div className="fr text-[24px] leading-[30px] font-semibold mt-0.5">A strong match</div>
            <span className="tab-num text-[13px] leading-[18px] text-[#56566B]">
              28 of 36 gunas · 18 is the usual bar
            </span>
            <div className="flex gap-[3px] mt-1.5">
              <span className="flex-1 h-[5px] rounded-[3px] bg-[#F4A437]"></span>
              <span className="flex-1 h-[5px] rounded-[3px] bg-[#F4A437]"></span>
              <span className="flex-1 h-[5px] rounded-[3px] bg-[#F4A437]"></span>
              <span className="flex-1 h-[5px] rounded-[3px] bg-[#F4A437]"></span>
              <span className="flex-1 h-[5px] rounded-[3px] bg-[#F4A437]"></span>
              <span className="flex-1 h-[5px] rounded-[3px] bg-[#F4A437]"></span>
              <span className="flex-1 h-[5px] rounded-[3px] bg-[#E8E6EF]"></span>
              <span className="flex-1 h-[5px] rounded-[3px] bg-[#F4A437]"></span>
            </div>
          </div>
          <div className="drift hide-sm absolute -right-5 top-0 w-70 bg-white text-[#1D1C31] rounded-[20px] py-3.5 px-4 border border-[#E8E6EF] shadow-(--hb-float) flex flex-col gap-2 [--dd:-3500ms]">
            <span className="flex gap-2 items-center text-[13px] font-semibold">
              <span className="w-5.5 h-5.5 rounded-full bg-[#26245E] inline-flex items-center justify-center">
                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24">
                  <circle cx="10" cy="12" r="5" fill="#DB6143" />
                  <path d="M15.5 7.2a5 5 0 1 0 2.2 8.7 4 4 0 1 1-2.2-8.7z" fill="#CDCEEE" />
                </svg>
              </span>
              Guru
            </span>
            <span className="text-[14px] leading-[20px]">
              Try a 20-minute money talk on Sunday, when you're both rested.
            </span>
            <span className="self-start h-5.5 py-0 px-2 rounded-full bg-[#DBF3F0] text-[12px] font-semibold inline-flex items-center">
              Research-backed
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
