"use client";

import { Button } from "@repo/ui/button";
import { cn } from "@repo/ui/lib/cn";
import { Check, Copy, Share } from "lucide-react";
import { useEffect, useState } from "react";
import { SheetDialog } from "./sheet-dialog";

const WHATSAPP = "bg-[#1F7A4D] text-white hover:bg-[#1a6942]";

/** Preview of a short text, then WhatsApp with it filled in. The person picks the chat there. */
export function ShareDialog({
  open,
  onOpenChange,
  title,
  line,
  source,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  line: string;
  source: string;
}) {
  const href = `https://wa.me/?text=${encodeURIComponent(`${line}\n${source}`)}`;
  return (
    <SheetDialog open={open} onOpenChange={onOpenChange} title={title}>
      <p className="m-0 text-[15px] leading-5.5 text-muted-foreground">
        It goes as plain text. No chart details, no journal.
      </p>
      <div className="flex flex-col gap-2 rounded-lg bg-muted p-4">
        <span className="type-meta text-muted-foreground">Preview</span>
        <div className="flex max-w-[86%] flex-col gap-1 self-end rounded-[14px_14px_4px_14px] bg-[#DCF2D6] px-3 py-2.5 text-[#13241A]">
          <span className="text-[15px] leading-5.5">{line}</span>
          <span className="text-[13px] leading-4.5 text-[#3D5446]">{source}</span>
        </div>
      </div>
      <div className="flex justify-end gap-2 max-sm:flex-col-reverse">
        <Button variant="ghost" size="lg" onClick={() => onOpenChange(false)}>
          Cancel
        </Button>
        <Button asChild size="lg" className={WHATSAPP}>
          <a href={href} target="_blank" rel="noopener" onClick={() => onOpenChange(false)}>
            <Share className="size-4.5" aria-hidden="true" />
            Open WhatsApp
          </a>
        </Button>
      </div>
      <span className="type-meta text-muted-foreground">
        You pick the chat in WhatsApp. We never see your chats.
      </span>
    </SheetDialog>
  );
}

/** "Today's line" card with Copy and WhatsApp. */
export function LineCard({
  line,
  moon,
  layout,
  onCopied,
  className,
  id,
}: {
  line: string;
  moon: string | null;
  layout: "strip" | "article";
  onCopied: (ok: boolean) => void;
  className?: string;
  id?: string;
}) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const quote = `“${line}”`;
  const strip = layout === "strip";
  const button = strip ? "h-10 px-4 text-sm" : "h-9 px-4 text-sm";

  useEffect(() => {
    if (!copied) return;
    const t = window.setTimeout(() => setCopied(false), 2500);
    return () => window.clearTimeout(t);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(line);
      setCopied(true);
      onCopied(true);
    } catch {
      onCopied(false);
    }
  }

  return (
    <section
      id={id}
      aria-label="Today’s line"
      className={cn(
        "scroll-mt-6 rounded-lg bg-chandra-tint",
        strip
          ? "flex flex-col gap-4 px-5 py-5 sm:flex-row sm:items-center sm:gap-5 sm:px-6"
          : "flex flex-col gap-2 p-4",
        className,
      )}
    >
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="text-[13px] leading-4.5 font-semibold">Today’s line</span>
        <p
          className={cn(
            "m-0 font-display font-semibold text-pretty",
            strip ? "text-[22px] leading-7.5" : "text-[19px] leading-6.5",
          )}
        >
          {quote}
        </p>
      </div>
      <div className={cn("flex shrink-0", strip ? "gap-2 sm:gap-3" : "gap-2")}>
        <Button variant="outline" className={button} onClick={copy}>
          {copied ? (
            <Check className="size-4" aria-hidden="true" />
          ) : (
            <Copy className="size-4" aria-hidden="true" />
          )}
          {copied ? "Copied" : "Copy"}
        </Button>
        <Button className={cn(button, WHATSAPP)} onClick={() => setOpen(true)}>
          <Share className="size-4" aria-hidden="true" />
          WhatsApp
        </Button>
      </div>
      <ShareDialog
        open={open}
        onOpenChange={setOpen}
        title="Send today’s line"
        line={quote}
        source={`Today’s line from OrbitUs${moon ? ` · ${moon}` : ""}`}
      />
    </section>
  );
}
