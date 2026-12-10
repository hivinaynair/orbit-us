import "react";

declare module "react" {
  interface CSSProperties {
    /** CSS custom properties, such as the `--d` animation delay used across the page. */
    [key: `--${string}`]: string | number | undefined;
  }
}
