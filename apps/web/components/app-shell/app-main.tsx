"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Page column for signed-in screens. The celebration fills the window under the top bar. */
export function AppMain({ children }: { children: ReactNode }) {
  const bleed = usePathname() === "/today/celebrate";
  return (
    <main className={bleed ? "" : "mx-auto w-full max-w-326 px-5 pt-8 pb-16 sm:px-6 lg:px-8"}>
      {children}
    </main>
  );
}
