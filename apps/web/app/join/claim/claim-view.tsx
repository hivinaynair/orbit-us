"use client";

import { Button } from "@repo/ui/button";
import { Card } from "@repo/ui/card";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { claimInvite, declineInvite } from "../actions";

export function ClaimView({
  code,
  inviterName,
  details,
}: {
  code: string;
  inviterName: string;
  details: { name: string; born: string; dob: string; time: string; place: string } | null;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState<"yes" | "fix" | "remove" | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function claim(kind: "yes" | "fix") {
    setBusy(kind);
    setError(null);
    try {
      const res = await claimInvite(code);
      if (!res.ok) {
        setError(res.message);
        setBusy(null);
        return;
      }
      router.replace(kind === "fix" ? "/onboarding/birthday" : res.next);
      router.refresh();
    } catch {
      setError("That didn’t go through. Check your connection and try again.");
      setBusy(null);
    }
  }

  async function remove() {
    setBusy("remove");
    try {
      await declineInvite(code);
      router.replace("/welcome");
    } catch {
      setError("That didn’t go through. Check your connection and try again.");
      setBusy(null);
    }
  }

  if (!details) {
    return (
      <>
        <h1 className="m-0 font-display text-4xl leading-11 font-semibold tracking-tight text-foreground">
          Link with {inviterName}
        </h1>
        <p className="m-0 text-muted-foreground">
          Next, add your birthday so we can work out your match. Only you can see or change it.
        </p>
        {error ? (
          <span role="alert" className="text-sm font-medium text-destructive">
            {error}
          </span>
        ) : null}
        <Button size="lg" className="w-full" disabled={busy !== null} onClick={() => claim("yes")}>
          Link and add my birthday
        </Button>
      </>
    );
  }

  const rows = [
    ["Name", details.name],
    ["Born", details.born],
    ["Time", details.time],
    ["Place", details.place],
  ] as const;

  return (
    <>
      <h1 className="m-0 font-display text-4xl leading-11 font-semibold tracking-tight text-foreground">
        {inviterName} added your details
      </h1>
      <p className="m-0 text-muted-foreground">
        Check they’re right. Once you confirm, they’re yours, and only you can change them.
      </p>

      <Card className="flex flex-col px-5 py-2 shadow-none">
        {rows.map(([label, value], i) => (
          <div
            key={label}
            className={
              i < rows.length - 1
                ? "flex items-center justify-between gap-4 border-b border-border py-3"
                : "flex items-center justify-between gap-4 py-3"
            }
          >
            <span className="type-meta text-muted-foreground">{label}</span>
            <span className="text-right font-semibold text-foreground">{value}</span>
          </div>
        ))}
      </Card>

      {error ? (
        <span role="alert" className="text-sm font-medium text-destructive">
          {error}
        </span>
      ) : null}

      <Button size="lg" className="w-full" disabled={busy !== null} onClick={() => claim("yes")}>
        Yes, that’s me
      </Button>

      <div className="flex gap-2">
        <Button
          variant="outline"
          size="lg"
          className="flex-1"
          disabled={busy !== null}
          onClick={() => claim("fix")}
        >
          Fix something
        </Button>
        <Button
          variant="ghost"
          size="lg"
          className="flex-1 text-destructive hover:bg-sindoor-tint"
          disabled={busy !== null}
          onClick={remove}
        >
          Remove my details
        </Button>
      </div>
    </>
  );
}
