"use client";

import { Button } from "@repo/ui/button";
import { cn } from "@repo/ui/lib/cn";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { AuthSplitShell } from "@/components/onboarding/auth-split-shell";
import { lookupInvite } from "./actions";

type JoinState = "idle" | "checking" | "error";

function JoinContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [code, setCode] = useState(() => searchParams.get("code")?.toUpperCase() ?? "");
  const [state, setState] = useState<JoinState>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const hasError = state === "error";

  async function handleJoin() {
    const normalized = code.trim().toUpperCase();
    if (!normalized) return;
    setState("checking");
    try {
      const res = await lookupInvite(normalized);
      if (res.ok) {
        router.push(`/join/consent?code=${encodeURIComponent(res.code)}`);
        return;
      }
      setErrorMessage(res.message);
    } catch {
      setErrorMessage("We couldn’t check the code. Check your connection and try again.");
    }
    setState("error");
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
        maxLength={8}
        autoComplete="off"
        autoCapitalize="characters"
        spellCheck={false}
        aria-invalid={hasError ? true : undefined}
        onChange={(e) => {
          setCode(e.target.value.toUpperCase());
          if (state !== "idle") {
            setState("idle");
            setErrorMessage(null);
          }
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            handleJoin();
          }
        }}
        className={cn(
          "h-18 rounded-md bg-card text-center font-display text-3xl font-semibold tracking-[0.3em] text-foreground uppercase indent-[0.3em] focus-visible:outline-none",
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
          disabled={hasError || code.replace(/[^A-Za-z0-9]/g, "").length < 6}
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
