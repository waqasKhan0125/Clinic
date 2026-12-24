import type { Metadata } from "next";
import "./globals.css";
import { SiteChrome } from "@/components/site-chrome";

// Fonts are loaded via Google Fonts <link> tags instead of next/font.
// next/font self-hosts binary .woff2 files into the static export, and the
// GitHub snapshot push only supports UTF-8 files — so the export must stay
// text-only. The --font-inter / --font-fraunces variables Tailwind uses are
// defined in globals.css.
export const metadata: Metadata = {
  title: "ShifaCare Clinic — Trusted Healthcare, Book Your Appointment Online",
  description: "General medicine, dental, child care, gynecology, lab tests and 24/7 emergency. Book your appointment online in one minute.",
  openGraph: { title: "ShifaCare Clinic", description: "Book your doctor appointment online — same-day slots, honest fees.", type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400..700;1,9..144,400..700&family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans">
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
