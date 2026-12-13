import { cva, type VariantProps } from "class-variance-authority";
import { AlertCircle, CheckCircle2, Info } from "lucide-react";
import type * as React from "react";
import { cn } from "./lib/cn";

const noticeVariants = cva("flex items-start gap-3 rounded-lg p-4", {
  variants: {
    variant: {
      guidance: "bg-secondary text-foreground",
      success: "bg-success-tint text-foreground",
      destructive: "bg-sindoor-tint text-foreground",
    },
  },
  defaultVariants: {
    variant: "guidance",
  },
});

export interface NoticeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof noticeVariants> {
  title?: string;
  icon?: React.ReactNode;
}

/** Calm inline notice for guidance disclaimers, confirmations, and errors. */
export function Notice({
  className,
  variant = "guidance",
  title,
  icon,
  children,
  ...props
}: NoticeProps) {
  const defaultIcon =
    variant === "success" ? (
      <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-success" aria-hidden="true" />
    ) : variant === "destructive" ? (
      <AlertCircle className="mt-0.5 size-5 shrink-0 text-destructive" aria-hidden="true" />
    ) : (
      <Info className="mt-0.5 size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
    );

  return (
    <div
      role={variant === "destructive" ? "alert" : "note"}
      className={cn(noticeVariants({ variant }), className)}
      {...props}
    >
      {icon ?? defaultIcon}
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        {title ? <div className="type-label text-foreground">{title}</div> : null}
        <div className="text-sm leading-5 text-muted-foreground">{children}</div>
      </div>
    </div>
  );
}
