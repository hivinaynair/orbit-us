"use client";

import { AlertCircle, CheckCircle2, Info } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

export interface ToastMessage {
  text: string;
  tone?: "success" | "info" | "error";
}

const ICON = { success: CheckCircle2, info: Info, error: AlertCircle } as const;
const COLOUR = {
  success: "text-success",
  info: "text-primary",
  error: "text-destructive",
} as const;

/** One toast at a time, bottom left. Returns the element to render and a way to show one. */
export function useToast() {
  const [toast, setToast] = useState<(ToastMessage & { id: number }) | null>(null);
  const show = useCallback(
    (next: ToastMessage) => setToast((prev) => ({ ...next, id: (prev?.id ?? 0) + 1 })),
    [],
  );

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), toast.tone === "error" ? 7000 : 4500);
    return () => window.clearTimeout(id);
  }, [toast]);

  const tone = toast?.tone ?? "success";
  const Icon = ICON[tone];
  const element = (
    <div
      role="status"
      className="pointer-events-none fixed right-4 bottom-4 left-4 z-60 sm:right-auto sm:bottom-8 sm:left-8 sm:w-105"
    >
      {toast ? (
        <div
          key={toast.id}
          className="animate-surface-enter flex items-center gap-2.5 rounded-2xl border border-border bg-card px-4 py-3 shadow-[0_8px_24px_rgb(29_28_49/0.16)]"
        >
          <Icon className={`size-5 shrink-0 ${COLOUR[tone]}`} aria-hidden="true" />
          <span className="flex-1 text-sm leading-5 font-medium text-foreground">{toast.text}</span>
        </div>
      ) : null}
    </div>
  );
  return { toast: element, show };
}
