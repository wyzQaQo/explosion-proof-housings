import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  verification: { google: "5x2Zd9Xr9d4WZ3_xSZzJVcE-Ge8YpTkEq4JOLpJZ57c" },
  metadataBase: new URL(siteConfig.url),
  title: `${siteConfig.name} — Explosion-Proof Camera Housings & Hazardous Area Equipment`,
  description: siteConfig.description,
};

// Root shell — locale layout in app/[locale]/layout.tsx owns the document.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
