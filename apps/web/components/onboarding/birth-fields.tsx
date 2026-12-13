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
import { AlertTriangle, Calendar, Clock, MapPin, RotateCw } from "lucide-react";
import { useId, useState } from "react";
import { APPROX_TIME_OPTIONS, type BirthDetails, MOCK_PLACES } from "@/lib/mock-onboarding";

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
  forcePlaceState?: "normal" | "search" | "none" | "offline";
  initialDialogOpen?: boolean;
  onRetryOffline?: () => void;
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
  forcePlaceState = "normal",
  initialDialogOpen = false,
  onRetryOffline,
}: BirthFieldsProps) {
  const [placeFocused, setPlaceFocused] = useState(forcePlaceState !== "normal");
  const [dialogOpen, setDialogOpen] = useState(initialDialogOpen);
  const [selectedBand, setSelectedBand] = useState<string>(value.approxTimeLabel ?? "Daytime");
  const baseId = useId();
  const nameId = `${baseId}-name`;
  const dobId = `${baseId}-dob`;
  const timeId = `${baseId}-time`;
  const placeId = `${baseId}-place`;

  const query = value.place.trim().toLowerCase();
  const filteredPlaces = query
    ? MOCK_PLACES.filter(
        (p) => p.city.toLowerCase().includes(query) || p.fullLabel.toLowerCase().includes(query),
      )
    : MOCK_PLACES.slice(0, 4);

  const showDropdown =
    forcePlaceState === "search" ||
    forcePlaceState === "none" ||
    forcePlaceState === "offline" ||
    (placeFocused && !value.placeSelected && query.length >= 2);

  return (
    <>
      <label htmlFor={nameId} className="flex flex-col gap-1.5">
        <span className="text-sm leading-5 font-semibold text-foreground">{nameLabel}</span>
        <Input
          id={nameId}
          value={value.name}
          placeholder={namePlaceholder}
          onChange={(e) => onChange({ ...value, name: e.target.value })}
        />
      </label>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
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
              aria-invalid={dobError ? true : undefined}
              onChange={(e) => onChange({ ...value, dob: e.target.value })}
              className="pl-11"
            />
          </span>
          {dobError ? (
            <span role="alert" className="type-meta text-destructive">
              {dobError}
            </span>
          ) : null}
        </label>

        <label htmlFor={timeId} className="flex flex-col gap-1.5">
          <span className="text-sm leading-5 font-semibold text-foreground">Time of birth</span>
          <span className="relative block">
            <Clock
              className="pointer-events-none absolute top-3.5 left-3.5 size-5 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              id={timeId}
              value={value.time}
              placeholder={timePlaceholder}
              onChange={(e) => onChange({ ...value, time: e.target.value, approxTimeLabel: null })}
              className="pl-11"
            />
          </span>
          <span className="type-meta text-muted-foreground">
            {value.approxTimeLabel ? `Approximate: ${value.approxTimeLabel}` : timeHint}
          </span>
        </label>
      </div>

      <button
        type="button"
        onClick={() => setDialogOpen(true)}
        className="-mt-2 cursor-pointer self-end text-sm font-semibold text-primary hover:underline"
      >
        {unknownTimeLinkLabel}
      </button>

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
              onChange={(e) =>
                onChange({
                  ...value,
                  place: e.target.value,
                  placeSelected: false,
                })
              }
              className={cn("pl-11", showDropdown && "border-2 border-ring")}
            />
          </span>
          {placeError && !showDropdown ? (
            <span role="alert" className="type-meta text-destructive">
              {placeError}
            </span>
          ) : null}
        </label>

        {showDropdown ? (
          <div className="absolute top-21 right-0 left-0 z-20 rounded-md border border-border bg-card p-1.5 shadow-card">
            {forcePlaceState === "offline" ? (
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
            ) : forcePlaceState === "none" || filteredPlaces.length === 0 ? (
              <div className="flex flex-col items-center gap-1.5 p-5 text-center">
                <MapPin className="size-6 text-muted-foreground" aria-hidden="true" />
                <span className="font-semibold text-foreground">
                  No places match “{value.place || "Kochhhi"}”
                </span>
                <span className="text-sm text-muted-foreground">
                  Check the spelling, or try the nearest bigger town.
                </span>
              </div>
            ) : (
              <>
                {filteredPlaces.slice(0, 4).map((place, index) => (
                  <button
                    key={place.id}
                    type="button"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      onChange({
                        ...value,
                        place: place.fullLabel,
                        placeSelected: true,
                      });
                      setPlaceFocused(false);
                    }}
                    className={cn(
                      "flex w-full cursor-pointer items-center gap-3 rounded-sm px-3.5 py-3 text-left text-foreground hover:bg-muted",
                      index === 0 && "bg-secondary",
                    )}
                  >
                    <MapPin
                      className="size-4.5 shrink-0 text-muted-foreground"
                      aria-hidden="true"
                    />
                    <span className="flex flex-1 flex-col">
                      <span className="font-semibold">{place.city}</span>
                      <span className="type-meta text-muted-foreground">{place.region}</span>
                    </span>
                    {index === 0 ? (
                      <kbd className="inline-flex h-5.5 min-w-5.5 items-center justify-center rounded-sm border border-border bg-card px-1.5 type-meta font-semibold text-muted-foreground">
                        ↵
                      </kbd>
                    ) : null}
                  </button>
                ))}
                <div className="px-3.5 py-2 type-meta text-muted-foreground">
                  Town not listed? Pick the nearest city. Time zone matters more than the exact
                  spot.
                </div>
              </>
            )}
          </div>
        ) : null}
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent showClose={false}>
          <DialogHeader>
            <div className="flex items-center justify-between gap-4">
              <DialogTitle>Roughly when were you born?</DialogTitle>
              <kbd className="inline-flex h-5.5 min-w-5.5 items-center justify-center rounded-sm border border-border bg-card px-1.5 type-meta font-semibold text-muted-foreground">
                esc
              </kbd>
            </div>
            <DialogDescription>
              Your Moon sign is still right. Lagna and some kootas may shift, and we’ll mark them as
              approximate.
            </DialogDescription>
          </DialogHeader>

          <fieldset
            aria-label="Approximate birth time"
            className="m-0 flex flex-col gap-2 border-0 p-0"
          >
            {APPROX_TIME_OPTIONS.map((option) => {
              const checked = selectedBand === option.label;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={checked}
                  onClick={() => setSelectedBand(option.label)}
                  className={cn(
                    "pressable flex cursor-pointer items-center justify-between rounded-md bg-card px-4 py-3 text-left text-foreground",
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
                    time: chosen.sampleTime,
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
