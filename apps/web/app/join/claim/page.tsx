"use client";

import { Button } from "@repo/ui/button";
import { Card } from "@repo/ui/card";
import { Input } from "@repo/ui/input";
import { useRouter } from "next/navigation";
import { useId, useState } from "react";
import { AuthSplitShell } from "@/components/onboarding/auth-split-shell";
import { useOnboarding } from "@/lib/mock-onboarding";

export default function PartnerClaimPage() {
  const router = useRouter();
  const { partnerBirth, setPartnerBirth, setPartnerRemoved } = useOnboarding();
  const [editing, setEditing] = useState(false);
  const nameId = useId();
  const timeId = useId();

  return (
    <AuthSplitShell
      heroTitle="Your details, your call"
      heroBody="Meera added you to see your match. Confirm, correct or remove them. Nothing else of yours is shared."
      heroChips="lenses"
    >
      <h1 className="m-0 font-display text-4xl leading-11 font-semibold tracking-tight text-foreground">
        Meera added your details
      </h1>
      <p className="m-0 text-muted-foreground">
        Check they’re right. Once you confirm, they’re yours, and only you can change them.
      </p>

      {editing ? (
        <Card className="flex flex-col gap-3 p-5 shadow-none">
          <label htmlFor={nameId} className="flex flex-col gap-1">
            <span className="type-meta text-muted-foreground">Name</span>
            <Input
              id={nameId}
              value={partnerBirth.name}
              onChange={(e) => setPartnerBirth({ ...partnerBirth, name: e.target.value })}
            />
          </label>
          <label htmlFor={timeId} className="flex flex-col gap-1">
            <span className="type-meta text-muted-foreground">Time</span>
            <Input
              id={timeId}
              value={partnerBirth.time}
              onChange={(e) => setPartnerBirth({ ...partnerBirth, time: e.target.value })}
            />
          </label>
          <div className="flex justify-end gap-2 pt-1">
            <Button variant="ghost" size="sm" onClick={() => setEditing(false)}>
              Cancel
            </Button>
            <Button size="sm" onClick={() => router.push("/partner/corrected")}>
              Save changes
            </Button>
          </div>
        </Card>
      ) : (
        <Card className="flex flex-col px-5 py-2 shadow-none">
          <div className="flex items-center justify-between border-b border-border py-3">
            <span className="type-meta text-muted-foreground">Name</span>
            <span className="font-semibold text-foreground">{partnerBirth.name || "Arjun"}</span>
          </div>
          <div className="flex items-center justify-between border-b border-border py-3">
            <span className="type-meta text-muted-foreground">Born</span>
            <span className="font-semibold text-foreground">22 Jul 1995</span>
          </div>
          <div className="flex items-center justify-between border-b border-border py-3">
            <span className="type-meta text-muted-foreground">Time</span>
            <span className="font-semibold text-foreground">{partnerBirth.time || "11:15 PM"}</span>
          </div>
          <div className="flex items-center justify-between py-3">
            <span className="type-meta text-muted-foreground">Place</span>
            <span className="font-semibold text-foreground">
              {partnerBirth.place.split(",")[0] || "Pune"}
            </span>
          </div>
        </Card>
      )}

      <Button size="lg" className="w-full" onClick={() => router.push("/linked")}>
        Yes, that’s me
      </Button>

      <div className="flex gap-2">
        <Button
          variant="outline"
          size="lg"
          className="flex-1"
          onClick={() => setEditing((prev) => !prev)}
        >
          Fix something
        </Button>
        <Button
          variant="ghost"
          size="lg"
          className="flex-1 text-destructive hover:bg-sindoor-tint"
          onClick={() => {
            setPartnerRemoved(true);
            router.push("/welcome");
          }}
        >
          Remove my details
        </Button>
      </div>
    </AuthSplitShell>
  );
}
