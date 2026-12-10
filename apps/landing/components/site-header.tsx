import Image from "next/image";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 bg-background border-b border-border">
      <div className="max-w-[1200px] my-0 mx-auto py-3.5 px-6 flex items-center gap-6 flex-wrap">
        <a className="flex items-center gap-2.5 text-foreground no-underline" href="#top">
          <Image
            className="rounded-[10px]"
            src="/brand/app-icon.svg"
            alt=""
            width="34"
            height="34"
            unoptimized
          />
          <span className="fr text-[23px] font-bold tracking-[-0.01em]">OrbitUs</span>
        </a>
        <nav
          className="hide-sm flex gap-7 grow justify-center flex-wrap text-[15px] font-medium"
          aria-label="Site"
        >
          <a className="ul text-foreground" href="#how">
            How it works
          </a>
          <a className="ul text-foreground" href="#lenses">
            Three lenses
          </a>
          <a className="ul text-foreground" href="#features">
            Features
          </a>
          <a className="ul text-foreground" href="#guru">
            Guru AI
          </a>
          <a className="ul text-foreground" href="#science">
            The science
          </a>
          <a className="ul text-foreground" href="#pricing">
            Pricing
          </a>
        </nav>
        <div className="flex gap-2 items-center ml-auto">
          <a
            className="btn btn-g hide-sm text-foreground h-10 py-0 px-4 rounded-full inline-flex items-center text-[15px] font-semibold no-underline"
            href="#signin"
          >
            Sign in
          </a>
          <a
            className="btn btn-p bg-primary text-primary-foreground h-10 py-0 px-4.5 rounded-full inline-flex items-center gap-2 text-[15px] font-semibold no-underline whitespace-nowrap"
            href="#start"
          >
            Match our charts
          </a>
        </div>
      </div>
    </header>
  );
}
