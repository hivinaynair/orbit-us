import type * as React from "react";
import { cn } from "./lib/cn";

const STARS = [
  { cx: "32.4%", cy: "15.1%", r: 1.4, opacity: 0.23 },
  { cx: "53.6%", cy: "36.6%", r: 0.8, opacity: 0.41 },
  { cx: "3.7%", cy: "43.4%", r: 0.8, opacity: 0.24 },
  { cx: "42.5%", cy: "82.7%", r: 0.8, opacity: 0.29 },
  { cx: "62.7%", cy: "94.8%", r: 1.3, opacity: 0.37 },
  { cx: "97.6%", cy: "4.7%", r: 1.6, opacity: 0.32 },
  { cx: "14.4%", cy: "11.8%", r: 1.0, opacity: 0.54 },
  { cx: "18.1%", cy: "58.2%", r: 1.3, opacity: 0.36 },
  { cx: "54.8%", cy: "6.3%", r: 0.8, opacity: 0.29 },
  { cx: "68.0%", cy: "42.8%", r: 1.0, opacity: 0.45 },
  { cx: "45.3%", cy: "30.0%", r: 1.5, opacity: 0.49 },
  { cx: "24.4%", cy: "57.4%", r: 1.2, opacity: 0.57 },
  { cx: "72.9%", cy: "28.8%", r: 1.7, opacity: 0.25 },
  { cx: "41.8%", cy: "75.7%", r: 0.9, opacity: 0.41 },
  { cx: "3.9%", cy: "66.8%", r: 1.5, opacity: 0.44 },
  { cx: "87.5%", cy: "31.4%", r: 1.4, opacity: 0.45 },
  { cx: "58.0%", cy: "45.6%", r: 1.5, opacity: 0.6 },
  { cx: "47.4%", cy: "66.4%", r: 0.8, opacity: 0.49 },
  { cx: "64.7%", cy: "99.3%", r: 1.5, opacity: 0.32 },
  { cx: "38.6%", cy: "66.9%", r: 0.7, opacity: 0.39 },
  { cx: "16.8%", cy: "11.7%", r: 0.8, opacity: 0.52 },
  { cx: "12.9%", cy: "24.8%", r: 1.1, opacity: 0.57 },
  { cx: "8.1%", cy: "44.9%", r: 1.2, opacity: 0.57 },
  { cx: "81.9%", cy: "86.4%", r: 1.0, opacity: 0.37 },
  { cx: "35.9%", cy: "88.4%", r: 1.7, opacity: 0.26 },
  { cx: "17.6%", cy: "23.2%", r: 0.9, opacity: 0.4 },
  { cx: "58.9%", cy: "26.3%", r: 0.7, opacity: 0.38 },
  { cx: "36.9%", cy: "56.6%", r: 1.7, opacity: 0.49 },
  { cx: "51.5%", cy: "61.8%", r: 1.4, opacity: 0.22 },
  { cx: "90.0%", cy: "78.0%", r: 1.6, opacity: 0.54 },
  { cx: "39.2%", cy: "39.9%", r: 0.8, opacity: 0.47 },
  { cx: "6.2%", cy: "6.7%", r: 0.9, opacity: 0.27 },
  { cx: "34.0%", cy: "5.3%", r: 0.7, opacity: 0.26 },
  { cx: "10.1%", cy: "36.4%", r: 0.7, opacity: 0.57 },
  { cx: "61.4%", cy: "14.9%", r: 1.0, opacity: 0.35 },
  { cx: "36.4%", cy: "12.3%", r: 1.5, opacity: 0.62 },
  { cx: "46.6%", cy: "48.4%", r: 0.8, opacity: 0.24 },
  { cx: "34.3%", cy: "26.5%", r: 1.5, opacity: 0.27 },
  { cx: "2.3%", cy: "95.1%", r: 1.2, opacity: 0.26 },
  { cx: "54.3%", cy: "2.7%", r: 1.2, opacity: 0.61 },
] as const;

export interface HeroSkyProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

/** Indigo sky container with deterministic faint starfield (no gradients). */
export function HeroSky({ children, className, ...props }: HeroSkyProps) {
  return (
    <div className={cn("hero-sky relative overflow-hidden", className)} {...props}>
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 text-saffron-tint">
        <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
          {STARS.map((star) => (
            <circle
              key={`${star.cx}-${star.cy}`}
              cx={star.cx}
              cy={star.cy}
              r={star.r}
              fill="currentColor"
              opacity={star.opacity}
            />
          ))}
        </svg>
      </span>
      <div className="relative z-10 flex h-full w-full flex-col">{children}</div>
    </div>
  );
}
