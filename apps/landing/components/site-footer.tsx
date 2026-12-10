import Image from "next/image";

export function SiteFooter() {
  return (
    <footer className="max-w-[1200px] my-0 mx-auto pt-14 px-6 pb-10 flex flex-col gap-10">
      <div className="flex flex-wrap gap-y-10 gap-x-16 justify-between">
        <div className="flex flex-col gap-3 max-w-[300px]">
          <span className="flex items-center gap-2.5">
            <Image
              className="rounded-[9px]"
              src="/brand/app-icon.svg"
              alt=""
              width="30"
              height="30"
              unoptimized
            />
            <span className="fr text-[21px] font-bold">OrbitUs</span>
          </span>
          <span className="text-[15px] leading-[22px] text-muted-foreground">
            Kundli, zodiac and relationship science for couples, in your language.
          </span>
        </div>
        <div className="flex flex-wrap gap-y-10 gap-x-16 text-[15px] leading-[22px]">
          <div className="flex flex-col gap-2.5">
            <span className="font-semibold">Product</span>
            <a className="ul text-muted-foreground" href="#how">
              How it works
            </a>
            <a className="ul text-muted-foreground" href="#guru">
              Guru AI
            </a>
            <a className="ul text-muted-foreground" href="#pricing">
              Pricing
            </a>
          </div>
          <div className="flex flex-col gap-2.5">
            <span className="font-semibold">Trust</span>
            <a className="ul text-muted-foreground" href="#privacy">
              Privacy
            </a>
            <a className="ul text-muted-foreground" href="#science">
              Our research
            </a>
            <a className="ul text-muted-foreground" href="#help">
              Safety and helplines
            </a>
          </div>
          <div className="flex flex-col gap-2.5">
            <span className="font-semibold">Company</span>
            <a className="ul text-muted-foreground" href="#about">
              About
            </a>
            <a className="ul text-muted-foreground" href="#contact">
              Contact
            </a>
            <a className="ul text-muted-foreground" href="#terms">
              Terms
            </a>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap gap-3 justify-between border-t border-border pt-6 text-[14px] leading-[20px] text-muted-foreground">
        <span>© 2026 OrbitUs</span>
        <span>Astrology here is tradition and reflection, not prediction.</span>
      </div>
    </footer>
  );
}
