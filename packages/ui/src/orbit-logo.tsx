import { cn } from "./lib/cn";

export interface OrbitLogoProps {
  variant?: "lockup" | "mark" | "wordmark";
  size?: "sm" | "md" | "lg";
  inverted?: boolean;
  className?: string;
}

const MARK_SIZE = {
  sm: 32,
  md: 36,
  lg: 44,
} as const;

const TEXT_SIZE = {
  sm: "text-xl",
  md: "text-2xl",
  lg: "text-3xl",
} as const;

/** OrbitUs brand mark and Fraunces wordmark lockup. */
export function OrbitLogo({
  variant = "lockup",
  size = "sm",
  inverted = false,
  className,
}: OrbitLogoProps) {
  const px = MARK_SIZE[size];

  if (variant === "mark") {
    return (
      <img
        src="/logos/mark-tile-day.svg"
        alt="OrbitUs"
        width={px}
        height={px}
        className={cn("shrink-0 rounded-sm", className)}
      />
    );
  }

  if (variant === "wordmark") {
    return (
      <span
        className={cn(
          "font-display font-bold tracking-tight",
          size === "sm" && "text-xl",
          size === "md" && "text-2xl",
          size === "lg" && "text-3xl",
          inverted ? "text-card-foreground" : "text-foreground",
          className,
        )}
      >
        OrbitUs
      </span>
    );
  }

  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <img
        src="/logos/mark-tile-day.svg"
        alt=""
        width={px}
        height={px}
        aria-hidden="true"
        className="shrink-0 rounded-sm"
      />
      <span
        className={cn(
          "font-display font-bold leading-none",
          TEXT_SIZE[size],
          inverted ? "text-card-foreground" : "text-foreground",
        )}
      >
        OrbitUs
      </span>
    </span>
  );
}
