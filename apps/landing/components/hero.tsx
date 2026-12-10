import Image from "next/image";
import { TodayOrbit } from "./today-orbit";

export function Hero() {
  return (
    <section
      className="hb hb-white relative overflow-hidden border-b border-(color:--hb-frame)"
      id="top"
    >
      <span
        className="star absolute left-[6%] top-[18%] w-[3px] h-[3px] rounded-full bg-(--hb-star) [--d:0ms]"
        aria-hidden="true"
      ></span>
      <span
        className="star absolute left-[18%] top-[8%] w-0.5 h-0.5 rounded-full bg-(--hb-star) [--d:1200ms]"
        aria-hidden="true"
      ></span>
      <span
        className="star absolute left-[31%] top-[84%] w-[3px] h-[3px] rounded-full bg-(--hb-star) [--d:2400ms]"
        aria-hidden="true"
      ></span>
      <span
        className="star absolute left-[47%] top-[6%] w-0.5 h-0.5 rounded-full bg-(--hb-star) [--d:600ms]"
        aria-hidden="true"
      ></span>
      <span
        className="star absolute left-[88%] top-[9%] w-[3px] h-[3px] rounded-full bg-(--hb-star) [--d:3000ms]"
        aria-hidden="true"
      ></span>
      <span
        className="star absolute left-[94%] top-[62%] w-0.5 h-0.5 rounded-full bg-(--hb-star) [--d:1800ms]"
        aria-hidden="true"
      ></span>
      <span
        className="star absolute left-[3%] top-[72%] w-0.5 h-0.5 rounded-full bg-(--hb-star) [--d:4200ms]"
        aria-hidden="true"
      ></span>
      <span
        className="star absolute left-[72%] top-[88%] w-0.5 h-0.5 rounded-full bg-(--hb-star) [--d:900ms]"
        aria-hidden="true"
      ></span>
      <span
        className="star absolute left-[60%] top-[30%] w-0.5 h-0.5 rounded-full bg-(--hb-star) [--d:3600ms]"
        aria-hidden="true"
      ></span>
      <div className="relative max-w-[1280px] my-0 mx-auto pt-22 px-6 pb-0 flex flex-wrap gap-y-12 gap-x-28 items-end">
        <div className="flex-[1_1_500px] min-w-0 flex flex-col gap-6 pb-26">
          <h1 className="fr en m-0 text-[clamp(30px,_3.8vw,_54px)] leading-[1.04] font-semibold tracking-[-0.025em] text-(color:--hb-fg) [--d:0ms]">
            <span className="whitespace-nowrap">Your match is</span>
            <br />
            <span className="whitespace-nowrap">only the beginning.</span>
          </h1>
          <p className="en m-0 text-[20px] leading-[31px] text-(color:--hb-sub) max-w-[480px] [--d:90ms]">
            Check your compatibility in 30 seconds, free and with no sign-up. Then, if you like,
            make OrbitUs a five-minute daily ritual, on your own or together.
          </p>
          <div className="en flex gap-3 flex-wrap [--d:160ms]">
            <a
              className="btn btn-p bg-primary text-primary-foreground h-13 py-0 px-6 rounded-full inline-flex items-center gap-2.5 text-[17px] font-semibold no-underline"
              href="#start"
            >
              Check our match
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
              href="#ways"
            >
              Take the tour
            </a>
          </div>
          <span className="en text-[14px] leading-[20px] text-(color:--hb-sub) [--d:220ms]">
            Free match report · No sign-up · iPhone and Android coming soon
          </span>
        </div>
        <div className="en-art flex-[1.2_1_560px] min-w-0 relative [--d:120ms]">
          <div className="bg-white text-[#1D1C31] [--foreground:#1D1C31] [--muted-foreground:#56566B] [--border:#E8E6EF] [--secondary:#F4F3F8] rounded-[24px_24px_0_0] border border-(color:--hb-frame) border-b-0 overflow-hidden shadow-(--hb-shadow)">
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
          <div className="drift hide-sm absolute -left-6 top-14 w-52.5 bg-white text-[#1D1C31] rounded-[20px] py-4 px-4.5 border border-[#E8E6EF] shadow-(--hb-float) [--dd:0ms]">
            <span className="text-[12px] font-semibold text-[#56566B]">Guna Milan · Tradition</span>
            <div className="fr tab-num text-[40px] leading-[44px] font-semibold">
              28<span className="text-[17px] text-[#56566B]"> / 36</span>
            </div>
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
          <div className="drift hide-sm absolute -right-7 -top-10 w-70 bg-white text-[#1D1C31] rounded-[20px] py-3.5 px-4 border border-[#E8E6EF] shadow-(--hb-float) flex flex-col gap-2 [--dd:-3500ms]">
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
