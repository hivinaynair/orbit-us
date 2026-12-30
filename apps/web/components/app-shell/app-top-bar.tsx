"use client";

import { cn } from "@repo/ui/lib/cn";
import { OrbitLogo } from "@repo/ui/orbit-logo";
import { Bell, Moon, Search } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useOnboarding } from "@/lib/mock-onboarding";

export interface AppTopBarProps {
  activeNav?: "today" | "match" | "guru" | "journal" | "explore" | "you";
  /** Days in a row; null hides the pill (nothing yet, or streaks hidden). */
  streak?: number | null;
}

const NAV_ITEMS = [
  { id: "today", label: "Today", href: "/today" },
  { id: "match", label: "Match", href: "/partner/added" },
  { id: "guru", label: "Guru", href: "/today" },
  { id: "journal", label: "Journal", href: "/today" },
  { id: "explore", label: "Explore", href: "/today" },
] as const;

/** Slim 64px top bar for signed-in OrbitUs web pages (no sidebar). */
export function AppTopBar({ activeNav, streak = null }: AppTopBarProps) {
  const pathname = usePathname();
  const { userBirth, partnerBirth } = useOnboarding();
  const myName = userBirth.name.trim();
  const partnerName = partnerBirth.name.trim();
  const resolvedNav =
    activeNav ??
    (pathname.startsWith("/you") ? "you" : pathname.startsWith("/partner") ? "match" : "today");

  return (
    <header className="relative z-10 h-16 shrink-0 border-b border-border bg-background">
      <div className="flex h-16 items-center gap-2 px-5 sm:px-6 lg:px-8 max-[359px]:gap-1 max-[359px]:px-3">
        <Link href="/today" className="inline-flex sm:mr-5 items-center no-underline">
          <OrbitLogo size="sm" />
        </Link>

        <nav aria-label="Main" className="hidden items-center md:flex">
          {NAV_ITEMS.map((item) => {
            const active = resolvedNav === item.id;
            return (
              <Link
                key={item.id}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative inline-flex h-16 items-center gap-2 px-3.5 type-label no-underline transition-colors",
                  active
                    ? "text-foreground after:absolute after:right-3.5 after:-bottom-px after:left-3.5 after:h-0.75 after:rounded-t-xs after:bg-saffron"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <span className="flex-1" />

        <Link
          href="/today"
          className="hidden h-10 w-75 items-center gap-2.5 rounded-full border border-border bg-muted pr-2 pl-3.5 text-sm text-muted-foreground no-underline transition-colors hover:border-input sm:flex md:hidden lg:flex"
        >
          <Search className="size-4 shrink-0" aria-hidden="true" />
          <span className="flex-1">Search or ask Guru</span>
          <kbd className="inline-flex h-5.5 min-w-5.5 items-center justify-center rounded-sm border border-border bg-card px-1.5 type-meta font-semibold text-muted-foreground">
            ⌘K
          </kbd>
        </Link>

        {streak ? (
          <Link
            href="/today#constellation"
            aria-label={`${streak} ${streak === 1 ? "day" : "days"} in a row`}
            className="inline-flex h-10 items-center gap-1.5 rounded-full bg-saffron-tint px-3 text-sm font-semibold text-foreground no-underline tabular-nums"
          >
            <Moon className="size-4 shrink-0" aria-hidden="true" />
            {streak}
          </Link>
        ) : null}

        <Link
          href="/today"
          aria-label="Updates"
          className="inline-flex size-10 items-center justify-center rounded-full text-foreground no-underline hover:bg-muted"
        >
          <Bell className="size-4.5 shrink-0" aria-hidden="true" />
        </Link>

        <Link
          href="/you/partner"
          aria-label={partnerName ? `You and ${partnerName}` : "You"}
          className={cn(
            "inline-flex rounded-full no-underline",
            resolvedNav === "you" && "outline-2 outline-offset-3 outline-hero",
          )}
        >
          <span className="inline-flex">
            <span className="inline-flex size-8.5 shrink-0 items-center justify-center rounded-full bg-saffron-tint text-sm font-semibold text-foreground">
              {myName.charAt(0).toUpperCase() || "Y"}
            </span>
            {partnerName ? (
              <span className="-ml-2 rounded-full outline-2 outline-background">
                <span className="inline-flex size-8.5 shrink-0 items-center justify-center rounded-full bg-chandra-tint text-sm font-semibold text-foreground">
                  {partnerName.charAt(0).toUpperCase()}
                </span>
              </span>
            ) : null}
          </span>
        </Link>
      </div>
    </header>
  );
}
