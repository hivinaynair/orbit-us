"use client";

import { Dialog, DialogClose, DialogContent, DialogTitle } from "@repo/ui/dialog";
import { cn } from "@repo/ui/lib/cn";
import { X } from "lucide-react";
import { type KeyboardEventHandler, type ReactNode, useRef } from "react";

const SURFACE =
  "sheet-on-phone flex max-h-[calc(100dvh-32px)] flex-col gap-4 overflow-y-auto border-0 shadow-[0_16px_48px_rgb(29_28_49/0.24)] sm:max-w-140 max-sm:top-auto max-sm:bottom-0 max-sm:left-0 max-sm:max-w-none max-sm:translate-x-0 max-sm:translate-y-0 max-sm:rounded-b-none max-sm:px-5 max-sm:pt-3 max-sm:pb-[max(24px,env(safe-area-inset-bottom))]";

function Handle() {
  return (
    <span
      aria-hidden="true"
      className="h-1 w-10 shrink-0 self-center rounded-full bg-input sm:hidden"
    />
  );
}

export interface SheetDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  /** Shown above the title, such as a source badge. */
  badge?: ReactNode;
  /** "Step 2 of 4": gives the taller daily-step layout with an esc hint. */
  step?: string;
  className?: string;
  onKeyDown?: KeyboardEventHandler;
  children: ReactNode;
}

/** Centred dialog on larger screens, bottom sheet on phones. */
export function SheetDialog({
  open,
  onOpenChange,
  title,
  badge,
  step,
  className,
  onKeyDown,
  children,
}: SheetDialogProps) {
  // These dialogs open from state, not a Radix trigger, so remember where focus came from.
  const opener = useRef<Element | null>(null);
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showClose={false}
        aria-describedby={undefined}
        onKeyDown={onKeyDown}
        onOpenAutoFocus={() => {
          opener.current = document.activeElement;
        }}
        onCloseAutoFocus={(e) => {
          e.preventDefault();
          if (opener.current instanceof HTMLElement) opener.current.focus();
        }}
        className={cn(
          SURFACE,
          step
            ? "rounded-[24px] px-8 pt-6 pb-8 sm:h-170"
            : "rounded-[28px] p-8 max-sm:rounded-t-[28px]",
          className,
        )}
      >
        <Handle />
        {step ? (
          <div className="flex items-center gap-3">
            <span className="flex-1 text-[13px] font-semibold text-muted-foreground">{step}</span>
            <kbd className="hidden h-5.5 items-center rounded-sm border border-border bg-card px-1.5 type-meta font-semibold text-muted-foreground sm:inline-flex">
              esc
            </kbd>
            <DialogClose
              aria-label="Close"
              className="pressable -mr-2 inline-flex size-9 cursor-pointer items-center justify-center rounded-full text-foreground hover:bg-secondary focus-visible:outline-2 focus-visible:outline-ring"
            >
              <X className="size-4.5" aria-hidden="true" />
            </DialogClose>
          </div>
        ) : null}
        {badge}
        <DialogTitle
          className={
            step
              ? "text-[36px] leading-11 font-semibold tracking-[-0.01em] max-sm:text-2xl max-sm:leading-7.5"
              : "text-[26px] leading-8 font-semibold max-sm:text-2xl max-sm:leading-7.5"
          }
        >
          {title}
        </DialogTitle>
        {children}
      </DialogContent>
    </Dialog>
  );
}
