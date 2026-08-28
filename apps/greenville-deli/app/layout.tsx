import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import "@locallift/restaurant-core/styles.css";

export const metadata: Metadata = {
  title: { default: "Greenville Deli — Independent Website Concept", template: "%s | Greenville Deli Concept" },
  description: "Independent mobile-first deli website concept for Greenville Deli in Inchicore, created by LocalLift Digital.",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false, noimageindex: true } },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#20372c" };
export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
