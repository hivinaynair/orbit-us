"use client";

import { Button } from "@repo/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@repo/ui/dialog";
import { Input } from "@repo/ui/input";
import { cn } from "@repo/ui/lib/cn";
import { AlertTriangle, Calendar, Clock, MapPin, Minus, Plus, RotateCw } from "lucide-react";
import { useEffect, useId, useState } from "react";
import { birthTimeHints, searchBirthPlaces } from "@/app/onboarding/place-actions";
import { APPROX_TIME_OPTIONS, type BirthDetails } from "@/lib/mock-onboarding";
import { formatDobInput } from "@/lib/onboarding/format";
import type { PlaceHit } from "@/lib/onboarding/place-lookup";

export interface BirthFieldsProps {
  value: BirthDetails;
  onChange: (next: BirthDetails) => void;
  nameLabel: string;
  namePlaceholder?: string;
  timeHint: string;
  unknownTimeLinkLabel: string;
  placeLabel?: string;
  placePlaceholder?: string;
  dobPlaceholder?: string;
  timePlaceholder?: string;
  dobError?: string | null;
  placeError?: string | null;
  onDobBlur?: () => void;
  forcePlaceState?: "normal" | "search" | "none" | "offline";
  initialDialogOpen?: boolean;
  onRetryOffline?: () => void;
  /**
   * "birthday": name + date first, time and place behind an optional expander.
   * "timePlace": only time and place, for sharpening a saved reading.
   */
  variant?: "full" | "birthday" | "timePlace";
}

/** Reusable birth details fields with city search dropdown and approximate-time dialog. */
export function BirthFields({
  value,
  onChange,
  nameLabel,
  namePlaceholder = "Meera",
  timeHint,
  unknownTimeLinkLabel,
  placeLabel = "Place of birth",
  placePlaceholder = "Start typing a town or city",
  dobPlaceholder = "DD / MM / YYYY",
  timePlaceholder = "e.g. 06:40 AM",
  dobError,
  placeError,
  onDobBlur,
  forcePlaceState = "normal",
  initialDialogOpen = false,
  onRetryOffline,
  variant = "full",
}: BirthFieldsProps) {
  const [moreOpen, setMoreOpen] = useState(
    Boolean(value.time || value.approxTimeLabel || value.placeSelected || initialDialogOpen),
  );
  const [placeFocused, setPlaceFocused] = useState(forcePlaceState !== "normal");
  const [dialogOpen, setDialogOpen] = useState(initialDialogOpen);
  const [selectedBand, setSelectedBand] = useState<string>(value.approxTimeLabel ?? "Morning");
  const baseId = useId();
  const nameId = `${baseId}-name`;
  const dobId = `${baseId}-dob`;
  const timeId = `${baseId}-time`;
  const placeId = `${baseId}-place`;

  const query = value.place.trim();
  const [filteredPlaces, setFilteredPlaces] = useState<PlaceHit[]>([]);
  const [searching, setSearching] = useState(false);
  const [searchFailed, setSearchFailed] = useState(false);
  const [timeNotes, setTimeNotes] = useState<string[]>([]);

  useEffect(() => {
    if (value.placeSelected || query.length < 2) {
      setFilteredPlaces([]);
      return;
    }
    let live = true;
    setSearching(true);
    const id = window.setTimeout(() => {
      searchBirthPlaces(query)
        .then((hits) => {
          if (!live) return;
          setFilteredPlaces(hits);
          setSearchFailed(false);
        })
        .catch(() => live && setSearchFailed(true))
        .finally(() => live && setSearching(false));
    }, 150);
    return () => {
      live = false;
      window.clearTimeout(id);
    };
  }, [query, value.placeSelected]);

  useEffect(() => {
    if (!value.placeId || !value.placeSelected) {
      setTimeNotes([]);
      return;
    }
    let live = true;
    birthTimeHints(value.placeId, value.dob)
      .then((notes) => live && setTimeNotes(notes))
      .catch(() => live && setTimeNotes([]));
    return () => {
      live = false;
    };
  }, [value.placeId, value.placeSelected, value.dob]);
  const approxOption = APPROX_TIME_OPTIONS.find((item) => item.label === value.approxTimeLabel);

  const showDropdown =
    forcePlaceState === "search" ||
    forcePlaceState === "none" ||
    forcePlaceState === "offline" ||
    (placeFocused && !value.placeSelected && query.length >= 2);

  const nameField = (
    <label htmlFor={nameId} className="flex flex-col gap-1.5">
      <span className="text-sm leading-5 font-semibold text-foreground">{nameLabel}</span>
      <Input
        id={nameId}
        value={value.name}
        placeholder={namePlaceholder}
        onChange={(e) => onChange({ ...value, name: e.target.value })}
      />
    </label>
  );
  const dobField = (
    <label htmlFor={dobId} className="flex flex-col gap-1.5">
      <span className="text-sm leading-5 font-semibold text-foreground">Date of birth</span>
      <span className="relative block">
        <Calendar
          className="pointer-events-none absolute top-3.5 left-3.5 size-5 text-muted-foreground"
          aria-hidden="true"
        />
        <Input
          id={dobId}
          value={value.dob}
          placeholder={dobPlaceholder}
          inputMode="numeric"
          autoComplete="bday"
          aria-invalid={dobError ? true : undefined}
          onBlur={onDobBlur}
          onChange={(e) => onChange({ ...value, dob: formatDobInput(e.target.value, value.dob) })}
          className="pl-11"
        />
      </span>
      {dobError ? (
        <span role="alert" className="type-meta text-destructive">
          {dobError}
        </span>
      ) : null}
    </label>
  );
  const timeField = (
    <label htmlFor={timeId} className="flex flex-col gap-1.5">
      <span className="text-sm leading-5 font-semibold text-foreground">Time of birth</span>
      <span className="relative block">
        <Clock
          className="pointer-events-none absolute top-3.5 left-3.5 size-5 text-muted-foreground"
          aria-hidden="true"
        />
        <Input
          id={timeId}
          value={approxOption ? `${approxOption.label}, ${approxOption.range}` : value.time}
          placeholder={timePlaceholder}
          onChange={(e) => {
            const shown = approxOption ? `${approxOption.label}, ${approxOption.range}` : "";
            const typed = shown ? e.target.value.replace(shown, "") : e.target.value;
            onChange({ ...value, time: typed, approxTimeLabel: null });
          }}
          className="pl-11"
        />
      </span>
      {approxOption || timeHint ? (
        <span className="type-meta text-muted-foreground">
          {approxOption ? "Approximate. Type a time to replace it." : timeHint}
        </span>
      ) : null}
    </label>
  );
  const roughLink = (
    <button
      type="button"
      onClick={() => setDialogOpen(true)}
      className="-mt-2 cursor-pointer self-end text-sm font-semibold text-primary hover:underline"
    >
      {unknownTimeLinkLabel}
    </button>
  );
  const placeField = (
    <div className="relative flex flex-col gap-1.5">
      <label htmlFor={placeId} className="flex flex-col gap-1.5">
        <span className="text-sm leading-5 font-semibold text-foreground">{placeLabel}</span>
        <span className="relative block">
          <MapPin
            className="pointer-events-none absolute top-3.5 left-3.5 size-5 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            id={placeId}
            value={value.place}
            placeholder={placePlaceholder}
            aria-invalid={placeError ? true : undefined}
            onFocus={() => setPlaceFocused(true)}
            onBlur={() => {
              setTimeout(() => setPlaceFocused(false), 150);
            }}
            onChange={(e) => {
              setPlaceFocused(true);
              onChange({
                ...value,
                place: e.target.value,
                placeId: null,
                placeSelected: false,
              });
            }}
            className={cn("pl-11", showDropdown && "border-2 border-ring")}
          />
        </span>
        {placeError && !showDropdown && !placeFocused ? (
          <span role="alert" className="type-meta text-destructive">
            {placeError}
          </span>
        ) : null}
      </label>

      {showDropdown ? (
        <div className="absolute top-21 right-0 left-0 z-20 rounded-md border border-border bg-card p-1.5 shadow-card">
          {forcePlaceState === "offline" || searchFailed ? (
            <div className="flex items-start gap-3 p-4">
              <AlertTriangle
                className="mt-0.5 size-5 shrink-0 text-destructive"
                aria-hidden="true"
              />
              <div className="flex flex-col gap-1.5">
                <span className="font-semibold text-foreground">Can’t search places</span>
                <span className="text-sm text-muted-foreground">
                  Check your connection. What you typed is kept.
                </span>
                <div className="pt-1">
                  <Button variant="outline" size="sm" onClick={onRetryOffline}>
                    <RotateCw className="size-4" aria-hidden="true" />
                    Try again
                  </Button>
                </div>
              </div>
            </div>
          ) : searching && filteredPlaces.length === 0 ? (
            <div className="px-3.5 py-3 type-meta text-muted-foreground">Searching…</div>
          ) : forcePlaceState === "none" || filteredPlaces.length === 0 ? (
            <div className="flex flex-col items-center gap-1.5 p-5 text-center">
              <MapPin className="size-6 text-muted-foreground" aria-hidden="true" />
              <span className="font-semibold text-foreground">No places match “{value.place}”</span>
              <span className="text-sm text-muted-foreground">
                Try another spelling, an old name like Cochin or Bombay, or the nearest bigger town.
              </span>
            </div>
          ) : (
            <>
              {filteredPlaces.map((place, index) => (
                <button
                  key={place.id}
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    onChange({
                      ...value,
                      place: place.fullLabel,
                      placeId: place.id,
                      placeSelected: true,
                    });
                    setPlaceFocused(false);
                  }}
                  className={cn(
                    "flex w-full cursor-pointer items-center gap-3 rounded-sm px-3.5 py-3 text-left text-foreground hover:bg-muted",
                    index === 0 && "bg-secondary",
                  )}
                >
                  <MapPin className="size-4.5 shrink-0 text-muted-foreground" aria-hidden="true" />
                  <span className="flex flex-1 flex-col">
                    <span className="font-semibold">{place.city}</span>
                    <span className="type-meta text-muted-foreground">
                      {place.alsoCalled
                        ? `Also called ${place.alsoCalled} · ${place.region}`
                        : place.region}
                    </span>
                  </span>
                  {index === 0 ? (
                    <kbd className="inline-flex h-5.5 min-w-5.5 items-center justify-center rounded-sm border border-border bg-card px-1.5 type-meta font-semibold text-muted-foreground">
                      ↵
                    </kbd>
                  ) : null}
                </button>
              ))}
              <div className="px-3.5 py-2 type-meta text-muted-foreground">
                Old names and Hindi spellings work too, like Cochin or <span lang="hi">कोच्चि</span>.
                Not listed? Pick the nearest city.
              </div>
            </>
          )}
        </div>
      ) : null}
    </div>
  );

  const timeNoteBox =
    timeNotes.length > 0 ? (
      <div
        role="note"
        className="flex gap-2.5 rounded-md bg-saffron-tint px-4 py-3 text-sm text-foreground"
      >
        <Clock className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
        <span className="flex flex-col gap-1">
          <span className="font-semibold">Check the time on your record</span>
          {timeNotes.map((n) => (
            <span key={n} className="text-muted-foreground">
              {n}
            </span>
          ))}
        </span>
      </div>
    ) : null;

  return (
    <>
      {variant === "timePlace" ? (
        <>
          {timeField}
          {timeNoteBox}
          {placeField}
          <button
            type="button"
            onClick={() => setDialogOpen(true)}
            className="cursor-pointer self-start text-sm font-semibold text-primary hover:underline"
          >
            {unknownTimeLinkLabel}
          </button>
        </>
      ) : variant === "birthday" ? (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {nameField}
            {dobField}
          </div>
          <button
            type="button"
            aria-expanded={moreOpen}
            onClick={() => setMoreOpen((open) => !open)}
            className="pressable flex cursor-pointer items-center gap-3.5 rounded-md border border-dashed border-input bg-transparent px-4 py-3.5 text-left text-foreground hover:bg-muted/40"
          >
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-saffron-tint">
              {moreOpen ? (
                <Minus className="size-4" aria-hidden="true" />
              ) : (
                <Plus className="size-4" aria-hidden="true" />
              )}
            </span>
            <span className="flex flex-col">
              <span className="font-semibold">
                {moreOpen ? "Birth time and place" : "Add birth time and place"}
              </span>
              <span className="type-meta text-muted-foreground">
                Optional. Sharpens your nakshatra and adds your Lagna.
              </span>
            </span>
          </button>
          {moreOpen ? (
            <>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {timeField}
                {placeField}
              </div>
              {timeNoteBox}
              {roughLink}
            </>
          ) : null}
        </>
      ) : (
        <>
          {nameField}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {dobField}
            {timeField}
          </div>
          {roughLink}
          {placeField}
          {timeNoteBox}
        </>
      )}

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent showClose={false} className="max-w-140">
          <DialogHeader>
            <div className="flex items-center justify-between gap-4">
              <DialogTitle>Roughly when were you born?</DialogTitle>
              <kbd className="inline-flex h-5.5 min-w-5.5 items-center justify-center rounded-sm border border-border bg-card px-1.5 type-meta font-semibold text-muted-foreground">
                esc
              </kbd>
            </div>
            <DialogDescription>
              We check both ends of the window you pick. If your nakshatra could differ, we show
              both and mark your match as a range.
            </DialogDescription>
          </DialogHeader>

          <fieldset
            aria-label="Approximate birth time"
            className="m-0 grid grid-cols-1 gap-2 border-0 p-0 sm:grid-cols-2"
          >
            {APPROX_TIME_OPTIONS.map((option, index) => {
              const checked = selectedBand === option.label;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={checked}
                  onClick={() => setSelectedBand(option.label)}
                  className={cn(
                    "pressable flex cursor-pointer items-center justify-between gap-3 rounded-md bg-card px-4 py-3 text-left text-foreground",
                    index === APPROX_TIME_OPTIONS.length - 1 && "sm:col-span-2",
                    checked ? "border-2 border-primary" : "border border-border hover:bg-muted/40",
                  )}
                >
                  <span className="font-semibold">{option.label}</span>
                  <span className="text-sm text-muted-foreground">{option.range}</span>
                </button>
              );
            })}
          </fieldset>

          <DialogFooter className="justify-between sm:justify-between">
            <span className="type-meta text-muted-foreground">
              Update it later in You › Birth details.
            </span>
            <div className="flex items-center gap-2">
              <Button variant="ghost" onClick={() => setDialogOpen(false)}>
                Cancel
              </Button>
              <Button
                onClick={() => {
                  const chosen =
                    APPROX_TIME_OPTIONS.find((item) => item.label === selectedBand) ??
                    APPROX_TIME_OPTIONS[1];
                  onChange({
                    ...value,
                    time: "",
                    approxTimeLabel: chosen.label,
                  });
                  setDialogOpen(false);
                }}
              >
                Use this
              </Button>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
