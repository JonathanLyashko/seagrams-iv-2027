import type { Metadata } from "next";
import type { ReactNode } from "react";
import { tournament } from "./content/tournament";
import "./globals.css";

export const metadata: Metadata = {
  title: `${tournament.name} — University of Waterloo Debating Society`,
  description: "Schedule, registration, and logistics for Seagram’s IV 2027 at the University of Waterloo, January 23–24.",
  icons: { icon: "/images/seagrams-logo.png" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
