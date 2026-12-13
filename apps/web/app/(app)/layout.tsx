import type * as React from "react";
import { AppTopBar } from "@/components/app-shell/app-top-bar";

export default function AppLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <AppTopBar />
      <main className="mx-auto w-full max-w-310 px-6 pt-8 pb-16 lg:px-8">{children}</main>
    </div>
  );
}
