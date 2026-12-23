import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { WhatsAppFloat } from "@/components/whatsapp-float";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces" });

export const metadata: Metadata = {
  title: "ShifaCare Clinic — Trusted Healthcare, Book Your Appointment Online",
  description: "General medicine, dental, child care, gynecology, lab tests and 24/7 emergency. Book your appointment online in one minute.",
  openGraph: { title: "ShifaCare Clinic", description: "Book your doctor appointment online — same-day slots, honest fees.", type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable}`}>
      <body className="font-sans">
        <div className="bg-teal2-900 text-center text-[11px] font-semibold tracking-[0.18em] text-gold-400 py-1.5">DEMO WEBSITE — CUSTOMISED FOR YOUR CLINIC</div>
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
