import type { Metadata, Viewport } from "next";
import { Anek_Devanagari, Anek_Latin, Fraunces, Tiro_Devanagari_Hindi } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import { MotionProvider } from "@/components/motion-provider";

const fraunces = Fraunces({
  subsets: ["latin"],
  axes: ["SOFT", "WONK", "opsz"],
  variable: "--font-fraunces",
  display: "swap",
});

const anekLatin = Anek_Latin({
  subsets: ["latin"],
  variable: "--font-anek-latin",
  display: "swap",
});

const anekDevanagari = Anek_Devanagari({
  subsets: ["devanagari"],
  variable: "--font-anek-devanagari",
  display: "swap",
});

const tiroHindi = Tiro_Devanagari_Hindi({
  subsets: ["devanagari", "latin"],
  weight: "400",
  variable: "--font-tiro-hindi",
  display: "swap",
});

export const metadata: Metadata = {
  title: "OrbitUs · Astrology for couples, with relationship science",
  description:
    "Check your compatibility in 30 seconds, free and with no sign-up: Kundli, zodiac and relationship science in plain words. Then make it a five-minute daily ritual, on your own or together.",
  icons: { icon: "/brand/app-icon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const fonts = [fraunces, anekLatin, anekDevanagari, tiroHindi].map((f) => f.variable).join(" ");
  return (
    <html lang="en" data-theme="day" className={fonts}>
      <body>
        <MotionProvider />
        {children}
      </body>
    </html>
  );
}
