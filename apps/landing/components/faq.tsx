"use client";

import { useState } from "react";

const FAQ = [
  [
    "Is OrbitUs fortune-telling?",
    "No. Astrology here is tradition and reflection: a warm way to talk about yourselves. Our advice leans on research about real couples, and we never predict whether a relationship will last.",
  ],
  [
    "Do I need an account to check our match?",
    "No. Enter two birth dates and your full match report opens right away, free. Make an account only if you want to save it or come back daily.",
  ],
  [
    "Our Guna score is low. Should we worry?",
    "A score is a starting point, not a verdict. We explain each koota, apply the cancellations your tradition accepts, and show what research says matters more: how you treat each other every day.",
  ],
  [
    "We don't know our birth times. Can we still use it?",
    "Yes. Your birth date gives your Moon sign and most kootas. We say clearly which results need a time, like Manglik and Lagna, and you can add it later.",
  ],
  [
    "Does my partner need to sign up?",
    "No. You can use OrbitUs every day on your own. Your partner can be just a name and birth details that you add, with their permission. If they join later, they claim that profile and you share one orbit.",
  ],
  [
    "Which traditions do you follow?",
    "North Indian Guna Milan and South Indian porutham, with Lahiri ayanamsa by default. Where traditions differ, like Manglik rules, you pick the one your family follows.",
  ],
  [
    "Who can read my journal and Guru chats?",
    "Only you, unless you share them. Your data is stored in Singapore, never sold, and deleted when you ask.",
  ],
] as const;

export function Faq() {
  const [openIndex, setOpenIndex] = useState(0);
  const faqs = FAQ.map(([q, a], i) => {
    const open = openIndex === i;
    return {
      q,
      a,
      open,
      accCls: open ? "acc-open" : "",
      chev: open ? "chev-open" : "",
      toggle: () => setOpenIndex(open ? -1 : i),
    };
  });

  return (
    <section className="bg-secondary border-t border-border" id="faq">
      <div className="max-w-[880px] my-0 mx-auto py-30 px-6 flex flex-col gap-8">
        <h2 className="fr rv m-0 text-[clamp(32px,_3.4vw,_44px)] leading-[1.1] font-semibold tracking-[-0.02em]">
          Questions couples ask us
        </h2>
        <div className="flex flex-col border-t border-border">
          {faqs.map((f) => (
            <div key={f.q} className="border-b border-border">
              <button
                className="faq-q w-full bg-transparent border-0 py-5.5 px-0 flex justify-between items-center gap-4 text-left text-foreground text-[19px] leading-[26px] font-semibold"
                type="button"
                aria-expanded={f.open}
                onClick={f.toggle}
              >
                {f.q}
                <svg
                  className={`chev ${f.chev}`}
                  aria-hidden="true"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ flexShrink: "0" }}
                >
                  <path d="M12 5v14" />
                  <path d="M5 12h14" />
                </svg>
              </button>
              <div className={`acc ${f.accCls}`}>
                <div>
                  <p className="m-0 pt-0 pb-6 pr-12 pl-0 text-muted-foreground">{f.a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
