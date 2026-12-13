import { cn } from "./lib/cn";

export type SuryaChandraPose =
  | "together"
  | "celebrate"
  | "cuddle"
  | "worried"
  | "listening"
  | "sleeping"
  | "waving"
  | "reading"
  | "apart"
  | "nakshatras";

export interface SuryaChandraProps {
  pose?: SuryaChandraPose;
  variant?: "day" | "night";
  width?: number;
  height?: number;
  alt?: string;
  className?: string;
}

/** Sun (Surya) and Moon (Chandra) couple illustration in all 10 brand poses. */
export function SuryaChandra({
  pose = "together",
  variant = "day",
  width = 380,
  height = 235,
  alt = "",
  className,
}: SuryaChandraProps) {
  const filename =
    pose === "together" ? `surya-chandra-${variant}.svg` : `surya-chandra-${pose}-${variant}.svg`;

  return (
    <img
      src={`/illustrations/${filename}`}
      alt={alt}
      aria-hidden={alt === "" ? true : undefined}
      width={width}
      height={height}
      className={cn("block h-auto max-w-full select-none", className)}
    />
  );
}
