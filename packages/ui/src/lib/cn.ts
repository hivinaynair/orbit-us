import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/** Merge Tailwind CSS class names with conditional class values. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
