export function Science() {
  return (
    <section
      className="max-w-[1200px] my-0 mx-auto pt-32 px-6 pb-28 flex flex-col gap-14"
      id="science"
    >
      <div className="rv flex flex-col gap-5 max-w-[760px]">
        <h2 className="fr m-0 text-[clamp(36px,_4vw,_52px)] leading-[1.08] font-semibold tracking-[-0.02em]">
          Engines do the maths. AI explains it.
        </h2>
        <p className="m-0 text-muted-foreground">
          We don't ask an AI to guess your chart or your future. Our engines calculate the facts
          first. Guru, a large language model, only explains those facts, using research we've
          checked, in words that feel like a friend's.
        </p>
      </div>
      <div className="pipe flex items-center gap-0">
        <div className="flex-[1.1_1_0] min-w-0 flex flex-col gap-3">
          <div className="lift border border-border rounded-[20px] py-4.5 px-5 bg-card">
            <span className="flex gap-2.5 items-center font-semibold">
              <span className="w-2.5 h-2.5 rounded-full bg-[#F4A437]"></span>Your charts
            </span>
            <span className="block text-[15px] leading-[22px] text-muted-foreground mt-1">
              An astronomy engine places your Moon to under 1 arcsecond. Kundli, porutham and zodiac
              rules run on top.
            </span>
          </div>
          <div className="lift border border-border rounded-[20px] py-4.5 px-5 bg-card">
            <span className="flex gap-2.5 items-center font-semibold">
              <span className="w-2.5 h-2.5 rounded-full bg-[#C2577A]"></span>Your quiz and check-ins
            </span>
            <span className="block text-[15px] leading-[22px] text-muted-foreground mt-1">
              How you attach, how you argue, and how today felt. Only what you choose to share with
              Guru.
            </span>
          </div>
          <div className="lift border border-border rounded-[20px] py-4.5 px-5 bg-card">
            <span className="flex gap-2.5 items-center font-semibold">
              <span className="w-2.5 h-2.5 rounded-full bg-[#017272]"></span>A research library
            </span>
            <span className="block text-[15px] leading-[22px] text-muted-foreground mt-1">
              Peer-reviewed studies on real couples: Gottman, attachment theory and more, each with
              its source.
            </span>
          </div>
        </div>
        <div
          className="pipe-h flex-[0_0_72px] relative h-0 [border-t:2px_dashed_var(--border)]"
          aria-hidden="true"
        >
          <span className="flowt [--d:0ms]"></span>
          <span className="flowt [--d:1300ms]"></span>
        </div>
        <div className="hz flex-[0.9_1_0] min-w-0 rounded-[28px] p-7 flex flex-col gap-2.5 items-start">
          <span className="w-12 h-12 rounded-full bg-[rgba(255,255,255,.12)] inline-flex items-center justify-center">
            <svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24">
              <circle cx="10" cy="12" r="5" fill="#DB6143" />
              <path d="M15.5 7.2a5 5 0 1 0 2.2 8.7 4 4 0 1 1-2.2-8.7z" fill="#CDCEEE" />
            </svg>
          </span>
          <span className="fr text-[26px] leading-[32px] font-semibold text-white">Guru</span>
          <span className="text-[15px] leading-[22px] text-[#E4E4F6]">
            A large language model, given only your facts and the research. Told to say "I don't
            know" rather than guess.
          </span>
          <span className="mt-1.5 inline-flex gap-2 items-center text-[14px] leading-[20px] font-semibold text-white bg-[rgba(255,255,255,.12)] py-2 px-3 rounded-[14px]">
            <svg
              aria-hidden="true"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#F5AE4B"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
            </svg>
            Safety check on every reply
          </span>
        </div>
        <div
          className="pipe-h flex-[0_0_72px] relative h-0 [border-t:2px_dashed_var(--border)]"
          aria-hidden="true"
        >
          <span className="flowt [--d:650ms]"></span>
          <span className="flowt [--d:1950ms]"></span>
        </div>
        <div className="flex-[1_1_0] min-w-0 border border-border rounded-[28px] p-6 flex flex-col gap-3 bg-card">
          <span className="font-semibold">An answer you can check</span>
          <span className="text-[15px] leading-[22px] bg-secondary py-3 px-3.5 rounded-[16px_16px_16px_6px]">
            Try a 20-minute money talk on Sunday, when you're both rested.
          </span>
          <div className="flex flex-wrap gap-1.5">
            <span className="h-6.5 py-0 px-2.5 rounded-full inline-flex items-center text-[13px] font-semibold bg-saffron-tint">
              From your charts
            </span>
            <span className="h-6.5 py-0 px-2.5 rounded-full inline-flex items-center text-[13px] font-semibold bg-success-tint">
              Research-backed
            </span>
            <span className="h-6.5 py-0 px-2.5 rounded-full inline-flex items-center text-[13px] font-semibold bg-chandra-tint">
              From your journal
            </span>
          </div>
        </div>
      </div>
      <div className="rv border border-border rounded-[28px] p-10 flex flex-wrap gap-y-8 gap-x-14 items-start">
        <div className="flex-[1_1_320px] min-w-0 flex flex-col gap-3">
          <h3 className="fr m-0 text-[30px] leading-[36px] font-semibold">
            Tuned to what really keeps couples happy
          </h3>
          <p className="m-0 text-[16px] leading-[25px] text-muted-foreground">
            A 2020 study pooled 43 datasets and 11,196 couples to find what predicts a happy
            relationship. Shared hobbies and matching personalities mattered far less than these
            five. Your daily check-in asks about them, and Guru's advice aims at them.
          </p>
          <span className="text-[13px] leading-[18px] text-muted-foreground">
            Joel et al., PNAS, 2020
          </span>
        </div>
        <ol className="flex-[1_1_420px] min-w-0 [list-style:none] m-0 p-0 flex flex-col">
          <li className="flex gap-4 items-baseline py-3.5 px-0 border-t border-border">
            <span className="fr tab-num w-6 font-semibold text-muted-foreground">1</span>
            <span>
              <b className="font-semibold">Feeling your partner is committed</b> to you and to the
              future
            </span>
          </li>
          <li className="flex gap-4 items-baseline py-3.5 px-0 border-t border-border">
            <span className="fr tab-num w-6 font-semibold text-muted-foreground">2</span>
            <span>
              <b className="font-semibold">Appreciation</b>, felt and said out loud
            </span>
          </li>
          <li className="flex gap-4 items-baseline py-3.5 px-0 border-t border-border">
            <span className="fr tab-num w-6 font-semibold text-muted-foreground">3</span>
            <span>
              <b className="font-semibold">Closeness and intimacy</b> you're both happy with
            </span>
          </li>
          <li className="flex gap-4 items-baseline py-3.5 px-0 border-t border-border">
            <span className="fr tab-num w-6 font-semibold text-muted-foreground">4</span>
            <span>
              <b className="font-semibold">Believing your partner is happy</b> with you
            </span>
          </li>
          <li className="flex gap-4 items-baseline py-3.5 px-0 border-t border-border border-b border-border">
            <span className="fr tab-num w-6 font-semibold text-muted-foreground">5</span>
            <span>
              <b className="font-semibold">Less, and kinder, conflict</b>
            </span>
          </li>
        </ol>
      </div>
      <div className="promises grid grid-cols-4 gap-6">
        <div className="s12-sm flex flex-col gap-1.5 min-w-0">
          <span className="font-semibold">Every answer shows its source</span>
          <span className="text-[15px] leading-[22px] text-muted-foreground">
            Charts, tradition, research or your journal. Never a mystery.
          </span>
        </div>
        <div className="s12-sm flex flex-col gap-1.5 min-w-0">
          <span className="font-semibold">No fate, no fear</span>
          <span className="text-[15px] leading-[22px] text-muted-foreground">
            We don't predict whether you'll last. No one honestly can.
          </span>
        </div>
        <div className="s12-sm flex flex-col gap-1.5 min-w-0">
          <span className="font-semibold">Help when it's heavy</span>
          <span className="text-[15px] leading-[22px] text-muted-foreground">
            If a chat sounds like distress or abuse, Guru pauses and shares helplines near you.
          </span>
        </div>
        <div className="s12-sm flex flex-col gap-1.5 min-w-0">
          <span className="font-semibold">Your words stay yours</span>
          <span className="text-[15px] leading-[22px] text-muted-foreground">
            Your journal and Guru chats are never shown to your partner unless you share them.
          </span>
        </div>
      </div>
    </section>
  );
}
