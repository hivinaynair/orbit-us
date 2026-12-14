import { OrbitLogo } from "@repo/ui/orbit-logo";
import Link from "next/link";
import type { ReactNode } from "react";
import { LEGAL_UPDATED, SUPPORT_EMAIL } from "@/lib/legal";

const NAV = [
  { href: "/terms", label: "Terms" },
  { href: "/privacy", label: "Privacy" },
  { href: "/help", label: "Help" },
];

/** Shared frame for Terms, Privacy and Help: plain, readable, one column. */
export function LegalPage({
  title,
  intro,
  current,
  children,
}: {
  title: string;
  intro: string;
  current: string;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border">
        <div className="mx-auto flex h-18 max-w-170 items-center justify-between px-6">
          <Link href="/" className="inline-flex items-center no-underline">
            <OrbitLogo size="sm" />
          </Link>
          <nav aria-label="Legal and help" className="flex items-center gap-1 text-sm">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={item.href === current ? "page" : undefined}
                className={
                  item.href === current
                    ? "inline-flex min-h-11 items-center rounded-full bg-secondary px-3.5 font-semibold text-foreground no-underline"
                    : "inline-flex min-h-11 items-center rounded-full px-3.5 font-semibold text-muted-foreground no-underline hover:text-foreground"
                }
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <main className="mx-auto flex max-w-170 flex-col gap-8 px-6 pt-12 pb-20">
        <div className="flex flex-col gap-3">
          <h1 className="m-0 font-display text-4xl leading-11 font-semibold tracking-tight">
            {title}
          </h1>
          <p className="m-0 type-body-lg text-muted-foreground">{intro}</p>
          <p className="m-0 type-meta text-muted-foreground">Last updated {LEGAL_UPDATED}</p>
        </div>
        <div className="legal-prose flex flex-col gap-8">{children}</div>
      </main>
    </div>
  );
}

export function Section({
  id,
  title,
  children,
}: {
  id?: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="flex scroll-mt-6 flex-col gap-3">
      <h2 className="m-0 font-display text-2xl leading-8 font-semibold">{title}</h2>
      <div className="flex flex-col gap-3 leading-7 text-foreground/90 [&_li]:pl-1 [&_ul]:m-0 [&_ul]:flex [&_ul]:list-disc [&_ul]:flex-col [&_ul]:gap-1.5 [&_ul]:pl-5">
        {children}
      </div>
    </section>
  );
}

export function Contact() {
  return SUPPORT_EMAIL ? (
    <a
      href={`mailto:${SUPPORT_EMAIL}`}
      className="font-semibold text-primary underline underline-offset-3"
    >
      {SUPPORT_EMAIL}
    </a>
  ) : (
    <span className="font-semibold">our support email (added before launch)</span>
  );
}
