"use client";

import { Badge } from "@repo/ui/badge";
import { Button } from "@repo/ui/button";
import { Card } from "@repo/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@repo/ui/dialog";
import { cn } from "@repo/ui/lib/cn";
import { Share, Trash2 } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { useOnboarding } from "@/lib/mock-onboarding";

const SETTINGS_NAV = [
  { label: "Profile", href: "/you/partner", current: false },
  { label: "Partner", href: "/you/partner", current: true },
  { label: "Birth details", href: "/onboarding/birth", current: false },
  { label: "Language and lenses", href: "/onboarding/lenses", current: false },
  { label: "Reminders", href: "/onboarding/notify", current: false },
  { label: "Streak and rest days", href: "/you/partner", current: false },
  { label: "Privacy and data", href: "/onboarding/consent", current: false },
  { label: "Safety", href: "/you/partner", current: false },
  { label: "Plan", href: "/you/partner", current: false },
] as const;

function PartnerManageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { userBirth, partnerBirth, partnerRemoved, setPartnerRemoved } = useOnboarding();
  const [removeOpen, setRemoveOpen] = useState(searchParams.get("state") === "remove");

  const userName = userBirth.name.trim() || "Meera";
  const partnerName = partnerBirth.name.trim() || "Arjun";
  const userInitial = userName[0]?.toUpperCase() || "M";
  const partnerInitial = partnerName[0]?.toUpperCase() || "A";

  return (
    <div className="flex flex-col">
      <div className="mb-8 flex items-center gap-5">
        <span className="inline-flex">
          <span className="inline-flex size-16 shrink-0 items-center justify-center rounded-full bg-saffron-tint text-2xl font-semibold text-foreground">
            {userInitial}
          </span>
          {!partnerRemoved ? (
            <span className="-ml-2 rounded-full outline-2 outline-background">
              <span className="inline-flex size-16 shrink-0 items-center justify-center rounded-full bg-chandra-tint text-2xl font-semibold text-foreground">
                {partnerInitial}
              </span>
            </span>
          ) : null}
        </span>

        <div className="flex flex-1 flex-col gap-0.5">
          <h1 className="m-0 font-display text-4xl leading-11 font-semibold tracking-tight text-foreground">
            {userName}
          </h1>
          <span className="type-meta text-muted-foreground">
            {partnerRemoved
              ? "Solo orbit · Free plan"
              : `Linked with ${partnerName} since 2 Nov · Free plan`}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[240px_minmax(0,1fr)]">
        <nav aria-label="Settings" className="flex flex-col gap-0.5">
          {SETTINGS_NAV.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              aria-current={item.current ? "page" : undefined}
              className={cn(
                "rounded-md px-3.5 py-2.5 text-foreground no-underline transition-colors hover:bg-muted",
                item.current ? "bg-secondary font-semibold" : "font-medium",
              )}
            >
              {item.label}
            </Link>
          ))}
          <div className="my-2 h-px bg-border" />
          <Link
            href="/welcome"
            className="rounded-md px-3.5 py-2.5 font-medium text-foreground no-underline transition-colors hover:bg-muted"
          >
            Sign out
          </Link>
        </nav>

        <div className="flex max-w-205 flex-col gap-6">
          {partnerRemoved ? (
            <Card className="flex flex-col items-start gap-3 p-7 shadow-none">
              <h2 className="m-0 font-display type-title-2 text-foreground">No partner added</h2>
              <p className="m-0 text-muted-foreground">
                {partnerName}’s details were removed. Your own chart, journal and chats stay.
              </p>
              <Button asChild size="default">
                <Link href="/onboarding/partner">Add a partner</Link>
              </Button>
            </Card>
          ) : (
            <>
              <Card className="p-6 shadow-none">
                <div className="flex flex-wrap items-center gap-4">
                  <span className="inline-flex size-16 shrink-0 items-center justify-center rounded-full bg-chandra-tint text-2xl font-semibold text-foreground">
                    {partnerInitial}
                  </span>
                  <div className="flex flex-1 flex-col gap-1">
                    <h2 className="m-0 font-display type-title-2 text-foreground">{partnerName}</h2>
                    <div className="flex items-center gap-2">
                      <Badge variant="vedic">Added by you</Badge>
                      <span className="type-meta text-muted-foreground">Not on OrbitUs</span>
                    </div>
                  </div>
                  <Button asChild variant="outline" size="sm">
                    <Link href="/onboarding/partner/invite">
                      <Share className="size-4" aria-hidden="true" />
                      Invite {partnerName} to join
                    </Link>
                  </Button>
                </div>
              </Card>

              <Card className="flex flex-col gap-1 p-7 shadow-none">
                <h2 className="m-0 font-display type-title-2 text-foreground">
                  {partnerName}’s details
                </h2>
                <p className="m-0 text-muted-foreground">Used only for your match.</p>

                <div className="flex items-center gap-6 border-b border-border py-4">
                  <div className="flex flex-1 flex-col gap-0.5">
                    <span className="font-semibold text-foreground">Birth</span>
                    <span className="text-sm leading-5 text-muted-foreground">
                      22 Jul 1995 · {partnerBirth.time || "11:15 PM"} ·{" "}
                      {partnerBirth.place.split(",")[0] || "Pune"}
                    </span>
                  </div>
                  <Button asChild variant="ghost" size="sm">
                    <Link href="/onboarding/partner/details">Edit</Link>
                  </Button>
                </div>

                <div className="flex items-center gap-6 py-4">
                  <div className="flex flex-1 flex-col gap-0.5">
                    <span className="font-semibold text-foreground">Your permission</span>
                    <span className="text-sm leading-5 text-muted-foreground">
                      Confirmed 3 Dec 2026
                    </span>
                  </div>
                  <Badge variant="success">Confirmed</Badge>
                </div>
              </Card>

              <Card className="p-6 shadow-none">
                <div className="flex items-center gap-4">
                  <div className="flex flex-1 flex-col gap-0.5">
                    <span className="font-semibold text-foreground">Remove {partnerName}</span>
                    <span className="text-sm text-muted-foreground">
                      Deletes {partnerName}’s details and your match for good.
                    </span>
                  </div>
                  <Button variant="destructive" size="sm" onClick={() => setRemoveOpen(true)}>
                    Remove
                  </Button>
                </div>
              </Card>
            </>
          )}
        </div>
      </div>

      <Dialog open={removeOpen} onOpenChange={setRemoveOpen}>
        <DialogContent showClose={false} className="max-w-md p-6">
          <DialogHeader>
            <span className="mb-1 flex size-12 items-center justify-center rounded-full bg-sindoor-tint text-destructive">
              <Trash2 className="size-6" aria-hidden="true" />
            </span>
            <DialogTitle className="type-title-3">Remove {partnerName}’s details?</DialogTitle>
            <DialogDescription>
              {partnerName}’s birth details and your match are deleted for good. Your own chart,
              journal and chats stay.
            </DialogDescription>
          </DialogHeader>

          <div className="mt-2 flex flex-col gap-2">
            <Button
              size="lg"
              className="w-full bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={() => {
                setPartnerRemoved(true);
                setRemoveOpen(false);
                router.refresh();
              }}
            >
              Remove
            </Button>
            <Button
              variant="ghost"
              size="lg"
              className="w-full"
              onClick={() => setRemoveOpen(false)}
            >
              Keep
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default function PartnerManagePage() {
  return (
    <Suspense>
      <PartnerManageContent />
    </Suspense>
  );
}
