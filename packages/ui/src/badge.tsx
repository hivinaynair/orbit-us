import { cva, type VariantProps } from "class-variance-authority";
import type * as React from "react";
import { cn } from "./lib/cn";

export const badgeVariants = cva(
  "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full type-meta font-semibold",
  {
    variants: {
      variant: {
        default: "h-6 px-2.5 bg-primary text-primary-foreground",
        secondary: "h-6 px-2.5 bg-secondary text-secondary-foreground",
        outline: "h-6 px-2.5 border border-border text-foreground",
        vedic: "h-6 px-2.5 bg-saffron-tint text-foreground",
        western: "h-6 px-2.5 bg-chandra-tint text-foreground",
        health: "h-6 px-2.5 bg-rose-tint text-foreground",
        success: "h-6 px-2.5 bg-success-tint text-success",
        destructive: "h-6 px-2.5 bg-sindoor-tint text-destructive",
        sky: "h-9 px-3.5 bg-card/80 text-foreground text-sm",
      },
    },
    defaultVariants: {
      variant: "secondary",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

/** Pill badge for lenses, statuses, and hero tags. */
export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
