import type * as React from "react";
import { cn } from "./lib/cn";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

/** Form text input styled with OrbitUs input, radius-md, and error tokens. */
export function Input({ className, type = "text", ...props }: InputProps) {
  return (
    <input
      type={type}
      className={cn(
        "h-12 w-full rounded-md border border-input bg-card px-4 text-base text-foreground placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-invalid:border-destructive disabled:cursor-not-allowed disabled:bg-secondary disabled:text-muted-foreground",
        className,
      )}
      {...props}
    />
  );
}
