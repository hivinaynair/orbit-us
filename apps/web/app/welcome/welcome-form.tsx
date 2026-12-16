"use client";

import { Button } from "@repo/ui/button";
import { DialogTitle } from "@repo/ui/dialog";
import { Input } from "@repo/ui/input";
import { cn } from "@repo/ui/lib/cn";
import { Notice } from "@repo/ui/notice";
import { SuryaChandra } from "@repo/ui/surya-chandra";
import { AlertTriangle, ChevronLeft, ChevronRight, Mail, Sparkles } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { type ReactNode, useEffect, useId, useRef, useState } from "react";
import { AuthSplitShell } from "@/components/onboarding/auth-split-shell";
import { authClient } from "@/lib/auth/client";
import { OTP_CHANNEL_HEADER } from "@/lib/auth/constants";
import { useOnboarding } from "@/lib/mock-onboarding";

const OTP_SLOTS = ["otp-1", "otp-2", "otp-3", "otp-4", "otp-5", "otp-6"] as const;

type Method = "phone" | "email";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type WelcomeStep =
  | "welcome"
  | "phone"
  | "phone-error"
  | "phone-sending"
  | "otp"
  | "otp-checking"
  | "otp-wrong"
  | "otp-locked";

function digitsOnly(value: string): string {
  return value.replace(/\D/g, "");
}

function formatIndianPhone(digits: string): string {
  const clean = digits.slice(0, 10);
  if (clean.length <= 5) return clean;
  return `${clean.slice(0, 5)} ${clean.slice(5)}`;
}

function SheetBody({ children }: { children: ReactNode }) {
  return <div className="flex flex-col gap-5">{children}</div>;
}

export function WelcomeForm({
  googleEnabled,
  phoneEnabled,
  mode = "page",
  returnTo = "/welcome",
  title = "Save your reading",
  description = "Sign in so your reading, your daily updates and your partner match stay with you.",
  extra,
  blocked = false,
}: {
  googleEnabled: boolean;
  phoneEnabled: boolean;
  /** "save": inside the Save-your-reading sheet, after an anonymous reading. */
  mode?: "page" | "save";
  /** Where to go once signed in. */
  returnTo?: string;
  /** Save-sheet heading and line under it. */
  title?: string;
  description?: string;
  /** Rendered under the email field in the save sheet (e.g. a permission box). */
  extra?: ReactNode;
  /** Sign-in stays off until the sheet's own condition is met. */
  blocked?: boolean;
}) {
  const Shell = mode === "page" ? AuthSplitShell : SheetBody;
  const router = useRouter();
  const searchParams = useSearchParams();
  const { phone, setPhone } = useOnboarding();

  const initialParam = mode === "page" ? (searchParams.get("state") as WelcomeStep | null) : null;
  const [method, setMethod] = useState<Method>(
    phoneEnabled && searchParams.get("method") !== "email" ? "phone" : "email",
  );
  const [email, setEmail] = useState(
    initialParam === "phone-error"
      ? "meera.nair@gmail"
      : initialParam
        ? "meera.nair@gmail.com"
        : "",
  );
  const [step, setStep] = useState<WelcomeStep>(initialParam ?? "welcome");
  const [localPhone, setLocalPhone] = useState(
    initialParam === "phone-error" ? "98765 432" : initialParam ? phone || "98765 43210" : phone,
  );
  const [channel, setChannel] = useState<"sms" | "whatsapp">("sms");
  const [authError, setAuthError] = useState<string | null>(null);
  const [otpDigits, setOtpDigits] = useState<string[]>(() => {
    if (initialParam === "otp") return ["4", "8", "1", "", "", ""];
    if (
      initialParam === "otp-checking" ||
      initialParam === "otp-wrong" ||
      initialParam === "otp-locked"
    ) {
      return ["4", "8", "1", "2", "3", "0"];
    }
    return ["", "", "", "", "", ""];
  });
  const [triesLeft, setTriesLeft] = useState(initialParam === "otp-wrong" ? 2 : 3);
  const [resendSeconds, setResendSeconds] = useState(24);
  const otpRefs = useRef<Array<HTMLInputElement | null>>([]);
  const phoneInputId = useId();
  const emailInputId = useId();
  const hintId = useId();

  useEffect(() => {
    if (step !== "otp") return;
    const id = window.setInterval(() => {
      setResendSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [step]);

  const phoneDigits = digitsOnly(localPhone);
  const isPhoneValid = phoneDigits.length === 10;

  const e164 = `+91${phoneDigits}`;
  const cleanEmail = email.trim().toLowerCase();
  const isEmailValid = EMAIL_PATTERN.test(cleanEmail);
  const canSend = method === "phone" ? isPhoneValid : isEmailValid;

  function switchMethod(next: Method) {
    setMethod(next);
    setAuthError(null);
    setStep("welcome");
  }

  async function sendCode(via: "sms" | "whatsapp") {
    if (method === "email") {
      const { error } = await authClient.emailOtp.sendVerificationOtp({
        email: cleanEmail,
        type: "sign-in",
      });
      if (error) {
        if (error.status === 429) {
          setStep("otp-locked");
          return false;
        }
        setAuthError("We couldn’t send the code. Check the address and try again.");
        return false;
      }
      setOtpDigits(["", "", "", "", "", ""]);
      setTriesLeft(3);
      setResendSeconds(30);
      return true;
    }
    const { error } = await authClient.phoneNumber.sendOtp(
      { phoneNumber: e164 },
      { headers: { [OTP_CHANNEL_HEADER]: via } },
    );
    if (error) {
      if (error.status === 429) {
        setStep("otp-locked");
        return false;
      }
      setAuthError(
        error.code === "INVALID_PHONE_NUMBER"
          ? "That doesn’t look like an Indian mobile number. Check it and try again."
          : "We couldn’t send the code. Check your connection and try again.",
      );
      return false;
    }
    setChannel(via);
    setOtpDigits(["", "", "", "", "", ""]);
    setTriesLeft(3);
    setResendSeconds(30);
    return true;
  }

  async function handleSendCode() {
    if (blocked) return;
    if (!canSend) {
      setStep("phone-error");
      return;
    }
    setAuthError(null);
    if (method === "phone") setPhone(formatIndianPhone(phoneDigits));
    setStep("phone-sending");
    setStep((await sendCode("sms")) ? "otp" : "phone");
  }

  async function resend(via: "sms" | "whatsapp") {
    setAuthError(null);
    if (await sendCode(via)) {
      setStep("otp");
      otpRefs.current[0]?.focus();
    }
  }

  async function verifyOtp(nextDigits: string[]) {
    const code = nextDigits.join("");
    if (code.length < 6) return;
    setAuthError(null);
    setStep("otp-checking");
    const { error } =
      method === "email"
        ? await authClient.signIn.emailOtp({ email: cleanEmail, otp: code })
        : await authClient.phoneNumber.verify({ phoneNumber: e164, code });
    if (!error) {
      // The server decides the next step (consent for new people, Today for returning ones).
      router.replace(returnTo);
      router.refresh();
      return;
    }
    if (error.code === "TOO_MANY_ATTEMPTS" || error.status === 429) {
      setTriesLeft(0);
      setStep("otp-locked");
      return;
    }
    if (error.code === "OTP_EXPIRED" || error.code === "OTP_NOT_FOUND") {
      setAuthError("That code has expired. Ask for a new one.");
      setResendSeconds(0);
      setStep("otp");
      return;
    }
    const nextTries = triesLeft - 1;
    setTriesLeft(Math.max(nextTries, 0));
    setStep(nextTries <= 0 ? "otp-locked" : "otp-wrong");
  }

  async function signInWithGoogle() {
    setAuthError(null);
    const { error } = await authClient.signIn.social({
      provider: "google",
      callbackURL: returnTo,
    });
    if (error) setAuthError("Google sign-in didn’t work. Try again, or use a code instead.");
  }

  function handleOtpChange(index: number, raw: string) {
    const clean = raw.replace(/\D/g, "");
    if (!clean) {
      const copy = [...otpDigits];
      copy[index] = "";
      setOtpDigits(copy);
      return;
    }
    if (clean.length > 1) {
      const filled = clean.slice(0, 6).split("");
      const next = ["", "", "", "", "", ""];
      filled.forEach((d, idx) => {
        next[idx] = d;
      });
      setOtpDigits(next);
      const focusIdx = Math.min(filled.length, 5);
      otpRefs.current[focusIdx]?.focus();
      if (filled.length === 6) verifyOtp(next);
      return;
    }
    const next = [...otpDigits];
    next[index] = clean;
    setOtpDigits(next);
    if (index < 5) {
      otpRefs.current[index + 1]?.focus();
    }
    if (next.every((d) => d !== "")) {
      verifyOtp(next);
    }
  }

  const isOtpStep =
    step === "otp" || step === "otp-checking" || step === "otp-wrong" || step === "otp-locked";

  if (isOtpStep) {
    const formattedPhone = formatIndianPhone(digitsOnly(localPhone || phone || "9876543210"));
    return (
      <Shell>
        <button
          type="button"
          onClick={() => setStep("welcome")}
          className="inline-flex w-fit cursor-pointer items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
        >
          <ChevronLeft className="size-4 shrink-0" aria-hidden="true" />
          Back
        </button>

        <h1 className="m-0 font-display text-4xl leading-11 font-semibold tracking-tight text-foreground">
          {method === "email" ? "Check your email" : "Enter the code"}
        </h1>
        <p className="m-0 text-muted-foreground">
          {method === "email"
            ? `Sent to ${cleanEmail}. It can take a minute, so check spam if it’s not there.`
            : `Sent ${channel === "whatsapp" ? "on WhatsApp " : ""}to +91 ${formattedPhone}. Paste it or type it; it fills in on its own.`}
        </p>

        <fieldset aria-label="6-digit code" className="m-0 flex justify-between gap-2 border-0 p-0">
          {OTP_SLOTS.map((slotKey, index) => {
            const digit = otpDigits[index] ?? "";
            const isError = step === "otp-wrong" || step === "otp-locked";
            return (
              <input
                key={slotKey}
                ref={(el) => {
                  otpRefs.current[index] = el;
                }}
                type="text"
                inputMode="numeric"
                autoComplete={index === 0 ? "one-time-code" : "off"}
                maxLength={6}
                disabled={step === "otp-checking" || step === "otp-locked"}
                aria-label={`Digit ${index + 1}`}
                value={digit}
                onChange={(e) => handleOtpChange(index, e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Backspace" && !otpDigits[index] && index > 0) {
                    otpRefs.current[index - 1]?.focus();
                  }
                }}
                className={cn(
                  "h-16 w-full max-w-14 min-w-0 flex-1 rounded-md bg-card text-center font-display text-3xl font-semibold text-foreground focus-visible:outline-2 focus-visible:outline-ring",
                  isError ? "border-2 border-destructive" : "border border-input",
                )}
              />
            );
          })}
        </fieldset>

        {authError ? (
          <span role="alert" className="text-sm font-medium text-destructive">
            {authError}
          </span>
        ) : null}

        {step === "otp" ? (
          <div className="flex items-center gap-2">
            {resendSeconds > 0 ? (
              <span className="type-meta text-muted-foreground">
                Resend code in 0:{String(resendSeconds).padStart(2, "0")}
              </span>
            ) : (
              <Button variant="ghost" size="sm" onClick={() => resend(channel)}>
                Resend code
              </Button>
            )}
            <span className="flex-1" />
            <Button variant="ghost" size="sm" onClick={() => setStep("welcome")}>
              {method === "email" ? "Change email" : "Change number"}
            </Button>
          </div>
        ) : null}

        {step === "otp-checking" ? (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span
              aria-hidden="true"
              className="inline-block size-4 shrink-0 animate-spin rounded-full border-2 border-current border-r-transparent"
            />
            <span>Checking code</span>
          </div>
        ) : null}

        {step === "otp-wrong" ? (
          <>
            <span role="alert" className="text-sm font-medium text-destructive">
              That code didn’t match. {triesLeft} {triesLeft === 1 ? "try" : "tries"} left.
            </span>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={() => resend("sms")}>
                Resend code
              </Button>
              {method === "phone" ? (
                <Button variant="ghost" size="sm" onClick={() => resend("whatsapp")}>
                  Send it on WhatsApp
                </Button>
              ) : null}
            </div>
          </>
        ) : null}

        {step === "otp-locked" ? (
          <>
            <Notice
              variant="destructive"
              title="Too many tries"
              icon={<AlertTriangle className="mt-0.5 size-5 shrink-0 text-destructive" />}
            >
              For your safety, wait 10 minutes before asking for a new code.
            </Notice>
            {googleEnabled ? (
              <Button
                variant="outline"
                size="lg"
                className="w-full"
                disabled={blocked}
                onClick={signInWithGoogle}
              >
                <img
                  src="/logos/google-mark.svg"
                  alt=""
                  width={18}
                  height={18}
                  aria-hidden="true"
                />
                Use Google instead
              </Button>
            ) : null}
          </>
        ) : null}
      </Shell>
    );
  }

  const isError = step === "phone-error";
  const pillClass =
    "inline-flex h-11 items-center gap-2 rounded-full px-4 font-semibold text-foreground no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
  const switchLinkClass =
    "-my-2.75 cursor-pointer border-0 bg-transparent py-2.75 text-sm font-semibold text-primary hover:underline";

  return (
    <Shell>
      {mode === "page" ? (
        <>
          <SuryaChandra
            pose="together"
            variant="day"
            width={112}
            height={70}
            className="-mb-1 lg:hidden"
          />
          <h1 className="m-0 font-display text-4xl leading-11 font-semibold tracking-tight text-foreground">
            Welcome back
          </h1>
          <p className="m-0 text-muted-foreground">Sign in to see today’s reading.</p>
        </>
      ) : (
        <>
          <DialogTitle className="m-0 font-display text-3xl leading-10 font-semibold tracking-tight text-foreground">
            {title}
          </DialogTitle>
          <p className="m-0 text-muted-foreground">{description}</p>
        </>
      )}

      <div className="flex flex-col gap-1.5">
        <div className="flex items-baseline justify-between gap-3">
          <label
            htmlFor={method === "phone" ? phoneInputId : emailInputId}
            className="text-sm font-semibold text-foreground"
          >
            {method === "phone" ? "Mobile number" : "Email"}
          </label>
          {phoneEnabled ? (
            <button
              type="button"
              className={switchLinkClass}
              onClick={() => switchMethod(method === "phone" ? "email" : "phone")}
            >
              {method === "phone" ? "Use email instead" : "Use mobile instead"}
            </button>
          ) : null}
        </div>

        {method === "phone" ? (
          <span className="flex gap-2">
            <span className="inline-flex h-12 shrink-0 items-center gap-1.5 rounded-md border border-input bg-card px-3.5 text-base font-medium text-foreground">
              +91
              <ChevronRight
                className="size-3.5 shrink-0 text-muted-foreground"
                aria-hidden="true"
              />
            </span>
            <Input
              id={phoneInputId}
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              value={localPhone}
              placeholder="98765 43210"
              aria-invalid={isError ? true : undefined}
              aria-describedby={hintId}
              onChange={(e) => {
                const raw = e.target.value;
                const digits = digitsOnly(raw);
                setLocalPhone(digits.length <= 10 ? formatIndianPhone(digits) : raw);
                if (step === "welcome" || isError) setStep("phone");
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleSendCode();
                }
              }}
              className={cn(isError && "border-2 border-destructive")}
            />
          </span>
        ) : (
          <Input
            id={emailInputId}
            type="email"
            inputMode="email"
            autoComplete="email"
            autoCapitalize="none"
            spellCheck={false}
            value={email}
            placeholder="you@example.com"
            autoFocus={mode === "page"}
            aria-invalid={isError ? true : undefined}
            aria-describedby={hintId}
            onChange={(e) => {
              setEmail(e.target.value);
              if (step === "welcome" || isError) setStep("phone");
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleSendCode();
              }
            }}
            className={cn(isError && "border-2 border-destructive")}
          />
        )}

        {isError ? (
          <span id={hintId} role="alert" className="type-meta text-destructive">
            {method === "phone"
              ? `That’s ${phoneDigits.length} digits. Indian mobile numbers have 10.`
              : cleanEmail
                ? "That email doesn’t look complete. Check it and try again."
                : "Enter your email to get a code."}
          </span>
        ) : (
          <span id={hintId} className="type-meta text-muted-foreground">
            {method === "phone"
              ? "We’ll text you a 6-digit code."
              : mode === "save"
                ? "We’ll email a 6-digit code. Press Enter to send."
                : "We’ll email you a 6-digit code."}
          </span>
        )}
      </div>

      {extra}

      {step === "phone-sending" ? (
        <Button size="lg" className="w-full opacity-85" disabled aria-busy="true">
          <span
            aria-hidden="true"
            className="inline-block size-4.5 shrink-0 animate-spin rounded-full border-2 border-current border-r-transparent"
          />
          Sending code
        </Button>
      ) : (
        <Button size="lg" className="w-full" disabled={blocked} onClick={handleSendCode}>
          Send code
        </Button>
      )}

      {authError ? (
        <span role="alert" className="type-meta text-destructive">
          {authError}
        </span>
      ) : null}

      {googleEnabled ? (
        <>
          <div className="flex items-center gap-3 type-meta text-muted-foreground">
            <span className="h-px flex-1 bg-border" />
            <span>or</span>
            <span className="h-px flex-1 bg-border" />
          </div>

          <Button
            variant="outline"
            size="lg"
            className="w-full"
            disabled={blocked}
            onClick={signInWithGoogle}
          >
            <img src="/logos/google-mark.svg" alt="" width={18} height={18} aria-hidden="true" />
            Continue with Google
          </Button>
        </>
      ) : null}

      {mode === "page" ? (
        <nav aria-label="New to OrbitUs?" className="flex flex-col gap-2.5 pt-1">
          <span className="type-meta font-semibold text-muted-foreground">New to OrbitUs?</span>
          <div className="flex flex-wrap gap-3 text-sm">
            <Link
              href="/onboarding/birthday"
              className={cn(pillClass, "bg-saffron-tint hover:brightness-95")}
            >
              <Sparkles className="size-4" aria-hidden="true" />
              Get your free reading
            </Link>
            <Link
              href="/join"
              className={cn(pillClass, "border border-border bg-card hover:bg-secondary")}
            >
              <Mail className="size-4" aria-hidden="true" />I have an invite
            </Link>
          </div>
        </nav>
      ) : null}

      <p className="m-0 type-meta text-muted-foreground">
        For adults 18 and over. By continuing you agree to the{" "}
        <Link href="/terms" className="text-primary underline underline-offset-3">
          Terms
        </Link>{" "}
        and{" "}
        <Link href="/privacy" className="text-primary underline underline-offset-3">
          Privacy notice
        </Link>
        .{mode === "save" ? " Your data is stored securely in Singapore and never sold." : null}
      </p>
    </Shell>
  );
}
