"use client";

import { Button } from "@repo/ui/button";
import { cn } from "@repo/ui/lib/cn";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { AuthSplitShell } from "@/components/onboarding/auth-split-shell";
import { MOCK_INVITE_CODE } from "@/lib/mock-onboarding";

type JoinState = "idle" | "checking" | "invalid" | "expired" | "taken";

function JoinContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const paramState = searchParams.get("state") as JoinState | null;

  const [code, setCode] = useState(() => {
    if (paramState === "invalid") return "MRA-7K3";
    return MOCK_INVITE_CODE;
  });
  const [state, setState] = useState<JoinState>(paramState ?? "idle");

  const hasError = state === "invalid" || state === "expired" || state === "taken";
  const errorMessage =
    state === "expired"
      ? "This code expired on 1 Dec. Ask Meera to send a new one."
      : state === "taken"
        ? "Meera is already linked with someone. If that’s wrong, they can unlink in You › Partner."
        : state === "invalid"
          ? "We can’t find that code. Check the letters, or ask for a fresh one."
          : null;

  function handleJoin() {
    const normalized = code.trim().toUpperCase();
    if (!normalized) return;
    setState("checking");
    window.setTimeout(() => {
      if (normalized === MOCK_INVITE_CODE || normalized === "ORBIT7") {
        router.push("/join/consent");
        return;
      }
      if (normalized === "EXPIRE") {
        setState("expired");
        return;
      }
      if (normalized === "LINKED") {
        setState("taken");
        return;
      }
      setState("invalid");
    }, 550);
  }

  return (
    <AuthSplitShell>
      <Link
        href="/welcome"
        className="inline-flex w-fit items-center gap-1 text-sm text-muted-foreground no-underline hover:text-foreground"
      >
        <ChevronLeft className="size-4 shrink-0" aria-hidden="true" />
        Back
      </Link>

      <h1 className="m-0 font-display text-4xl leading-11 font-semibold tracking-tight text-foreground">
        Enter your invite code
      </h1>
      <p className="m-0 text-muted-foreground">
        Your partner can find it in OrbitUs under You › Partner.
      </p>

      <input
        value={code}
        aria-label="Invite code"
        placeholder="ABC-123"
        aria-invalid={hasError ? true : undefined}
        onChange={(e) => {
          setCode(e.target.value.toUpperCase());
          if (state !== "idle") setState("idle");
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            handleJoin();
          }
        }}
        className={cn(
          "h-18 rounded-md bg-card text-center font-display text-3xl font-semibold tracking-widest text-foreground uppercase focus-visible:outline-none",
          hasError ? "border-2 border-destructive" : "border-2 border-ring",
        )}
      />

      {errorMessage ? (
        <span role="alert" className="text-sm font-medium text-destructive">
          {errorMessage}
        </span>
      ) : null}

      {state === "checking" ? (
        <Button size="lg" className="w-full opacity-85" disabled aria-busy="true">
          <span
            aria-hidden="true"
            className="inline-block size-4.5 shrink-0 animate-spin rounded-full border-2 border-current border-r-transparent"
          />
          Checking code
        </Button>
      ) : (
        <Button
          size="lg"
          className="w-full"
          disabled={hasError || code.trim().length < 4}
          onClick={handleJoin}
        >
          Join
        </Button>
      )}
    </AuthSplitShell>
  );
}

export default function JoinPage() {
  return (
    <Suspense>
      <JoinContent />
    </Suspense>
  );
}
