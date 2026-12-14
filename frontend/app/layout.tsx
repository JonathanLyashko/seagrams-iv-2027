import type { Metadata } from "next";
import type { ReactNode } from "react";
import { tournament } from "./content/tournament";
import "./globals.css";

const title = `${tournament.name} — University of Waterloo Debating Society`;
const description = "Schedule, registration, and logistics for Seagram’s IV 2027 at the University of Waterloo, January 23–24.";
const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl = process.env.SITE_URL || (productionHost && `https://${productionHost}`);
const socialImage = {
  url: "/images/seagrams-iv-2027-social-preview.png",
  width: 851,
  height: 315,
  alt: "Aerial view of the University of Waterloo with the dates for Seagram’s IV 2027, January 23–24.",
};

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title,
  description,
  icons: { icon: "/images/seagrams-logo.png" },
  openGraph: {
    type: "website",
    title,
    description,
    images: [socialImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [{ url: socialImage.url, alt: socialImage.alt }],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
