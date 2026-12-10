import type { Metadata, Viewport } from "next";
import { Anek_Devanagari, Anek_Latin, Fraunces, Tiro_Devanagari_Hindi } from "next/font/google";
import "./globals.css";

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
    "OrbitUs matches your Kundli, then gives you two a short daily ritual: a reading, a check-in, one small habit. Vedic, Western and relationship science, explained in plain words.",
  icons: { icon: "/brand/app-icon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const fonts = [fraunces, anekLatin, anekDevanagari, tiroHindi].map((f) => f.variable).join(" ");
  return (
    <html lang="en" data-theme="day" className={fonts}>
      <body>{children}</body>
    </html>
  );
}
