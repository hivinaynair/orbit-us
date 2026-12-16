import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import type * as React from "react";
import { cn } from "./lib/cn";

export const buttonVariants = cva(
  "pressable inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold disabled:pointer-events-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring cursor-pointer",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground hover:bg-primary-hover disabled:bg-primary/45 disabled:text-primary-foreground",
        secondary: "bg-secondary text-secondary-foreground hover:bg-accent disabled:opacity-50",
        outline:
          "border border-input bg-card text-foreground hover:bg-secondary disabled:opacity-50",
        ghost: "bg-transparent text-foreground hover:bg-secondary disabled:opacity-50",
        destructive:
          "border border-input bg-card text-destructive hover:bg-sindoor-tint disabled:opacity-50",
        link: "bg-transparent text-primary hover:underline px-0 h-auto",
        hero: "bg-hero text-hero-foreground hover:brightness-105 disabled:opacity-50",
      },
      size: {
        sm: "h-9 px-4 text-sm",
        default: "h-11 px-5 type-label",
        lg: "h-12 px-5 text-base font-semibold",
        icon: "size-10 p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

/** Pill-shaped OrbitUs button built on Radix Slot and design tokens. */
export function Button({
  className,
  variant,
  size,
  asChild = false,
  type = "button",
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot.Root : "button";
  return (
    <Comp
      type={asChild ? undefined : type}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}
