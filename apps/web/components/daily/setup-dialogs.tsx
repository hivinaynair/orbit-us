"use client";

import type { Lenses } from "@repo/db/schema";
import { Button } from "@repo/ui/button";
import { Input } from "@repo/ui/input";
import { Switch } from "@repo/ui/switch";
import { useRouter } from "next/navigation";
import { useEffect, useId, useState, useTransition } from "react";
import { saveHomePlace, saveLenses } from "@/app/(app)/today/actions";
import { sharpenBirth } from "@/app/onboarding/actions";
import { searchBirthPlaces } from "@/app/onboarding/place-actions";
import { BirthFields } from "@/components/onboarding/birth-fields";
import { type BirthDetails, useOnboarding } from "@/lib/mock-onboarding";
import type { PlaceHit } from "@/lib/onboarding/place-lookup";
import { SheetDialog } from "./sheet-dialog";

interface SetupDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const FAILED = "That didn’t save. Check your connection and try again.";

function ErrorLine({ children }: { children: string | null }) {
  return children ? (
    <span role="alert" className="type-meta text-destructive">
      {children}
    </span>
  ) : null;
}

function Actions({
  pending,
  disabled,
  onCancel,
  onSave,
}: {
  pending: boolean;
  disabled?: boolean;
  onCancel: () => void;
  onSave: () => void;
}) {
  return (
    <div className="flex justify-end gap-2 max-sm:flex-col-reverse">
      <Button variant="ghost" size="lg" onClick={onCancel}>
        Not now
      </Button>
      <Button size="lg" disabled={pending || disabled} onClick={onSave}>
        {pending ? "Saving" : "Save"}
      </Button>
    </div>
  );
}

export function BirthTimeDialog({ open, onOpenChange }: SetupDialogProps) {
  const router = useRouter();
  const { userBirth, setUserBirth } = useOnboarding();
  const [draft, setDraft] = useState<BirthDetails>(() =>
    userBirth.approxTimeLabel === "No idea at all"
      ? { ...userBirth, approxTimeLabel: null }
      : userBirth,
  );
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();
  const unpicked = draft.place.trim().length > 0 && !draft.placeSelected;

  function save() {
    start(async () => {
      const result = await sharpenBirth({
        time: draft.time,
        approxTimeLabel: draft.approxTimeLabel,
        placeId: draft.placeSelected ? draft.placeId : null,
      }).catch(() => ({ ok: false as const, error: FAILED }));
      if (!result.ok) {
        setError(result.error);
        return;
      }
      setUserBirth(draft);
      onOpenChange(false);
      router.refresh();
    });
  }

  return (
    <SheetDialog open={open} onOpenChange={onOpenChange} title="Add your birth time">
      <p className="m-0 text-[15px] leading-5.5 text-muted-foreground">
        It settles your nakshatra and adds your Lagna.
      </p>
      <BirthFields
        variant="timePlace"
        value={draft}
        onChange={setDraft}
        nameLabel="Your first name"
        timeHint="From your birth certificate if you have it."
        unknownTimeLinkLabel="I only know roughly"
        placeError={unpicked ? "Pick a place from the list, or clear it to skip." : null}
      />
      <ErrorLine>{error}</ErrorLine>
      <Actions
        pending={pending}
        disabled={unpicked}
        onCancel={() => onOpenChange(false)}
        onSave={save}
      />
    </SheetDialog>
  );
}

const LENS_ROWS = [
  { key: "vedic", title: "Vedic", body: "Moon sign, nakshatra and Panchang" },
  { key: "western", title: "Western", body: "Sun sign and a daily tarot card" },
  { key: "health", title: "Relationship health", body: "Small habits backed by research" },
] as const satisfies readonly { key: keyof Lenses; title: string; body: string }[];

export function LensesDialog({
  open,
  onOpenChange,
  lenses,
}: SetupDialogProps & { lenses: Lenses }) {
  const [draft, setDraft] = useState(lenses);
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();
  const none = !Object.values(draft).some(Boolean);

  function save() {
    start(async () => {
      const result = await saveLenses(draft).catch(() => ({ ok: false as const, error: FAILED }));
      if (result.ok) onOpenChange(false);
      else setError(result.error);
    });
  }

  return (
    <SheetDialog open={open} onOpenChange={onOpenChange} title="Choose your lenses">
      <p className="m-0 text-[15px] leading-5.5 text-muted-foreground">
        With only Relationship health on, there is no astrology in your day.
      </p>
      <div className="flex flex-col">
        {LENS_ROWS.map((row) => (
          <label
            key={row.key}
            htmlFor={`lens-${row.key}`}
            className="flex cursor-pointer items-center gap-3 border-b border-border py-3 last:border-b-0"
          >
            <span className="flex flex-1 flex-col">
              <span className="type-label">{row.title}</span>
              <span className="text-[13px] leading-4.5 text-muted-foreground">{row.body}</span>
            </span>
            <Switch
              id={`lens-${row.key}`}
              checked={draft[row.key]}
              onCheckedChange={(on) => setDraft({ ...draft, [row.key]: on })}
            />
          </label>
        ))}
      </div>
      <ErrorLine>{none ? "Keep at least one lens." : error}</ErrorLine>
      <Actions
        pending={pending}
        disabled={none}
        onCancel={() => onOpenChange(false)}
        onSave={save}
      />
    </SheetDialog>
  );
}

/** The city used for sunrise and Rahu Kaal. */
export function PlaceDialog({
  open,
  onOpenChange,
  current,
}: SetupDialogProps & { current: string | null }) {
  const id = useId();
  const [query, setQuery] = useState("");
  const [hits, setHits] = useState<PlaceHit[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();
  const term = query.trim();

  useEffect(() => {
    if (term.length < 2) {
      setHits(null);
      return;
    }
    let live = true;
    const t = window.setTimeout(() => {
      searchBirthPlaces(term)
        .then((next) => {
          if (!live) return;
          setHits(next);
          setError(null);
        })
        .catch(() => live && setError("Search didn’t load. Check your connection."));
    }, 150);
    return () => {
      live = false;
      window.clearTimeout(t);
    };
  }, [term]);

  function choose(placeId: string) {
    start(async () => {
      const result = await saveHomePlace(placeId).catch(() => ({
        ok: false as const,
        error: FAILED,
      }));
      if (result.ok) onOpenChange(false);
      else setError(result.error);
    });
  }

  return (
    <SheetDialog open={open} onOpenChange={onOpenChange} title="Where are you now?">
      <label htmlFor={id} className="text-[15px] leading-5.5 text-muted-foreground">
        Sunrise, and the times that follow it, depend on your city.
        {current ? ` Now using ${current}.` : ""}
      </label>
      <Input
        id={id}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Start typing a town or city"
        autoComplete="off"
      />
      <ul className="m-0 flex min-h-40 list-none flex-col p-0">
        {hits?.slice(0, 5).map((hit) => (
          <li key={hit.id} className="border-b border-border last:border-b-0">
            <button
              type="button"
              disabled={pending}
              onClick={() => choose(hit.id)}
              className="pressable w-full cursor-pointer rounded-sm py-3 text-left type-label hover:text-primary focus-visible:outline-2 focus-visible:outline-ring"
            >
              {hit.fullLabel}
            </button>
          </li>
        ))}
        {hits?.length === 0 ? (
          <li className="py-3 text-muted-foreground">No match. Try the nearest bigger town.</li>
        ) : null}
      </ul>
      <ErrorLine>{error}</ErrorLine>
    </SheetDialog>
  );
}
