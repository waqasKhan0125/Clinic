"use client";
import { usePathname } from "next/navigation";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { MobileBookBar } from "@/components/mobile-book-bar";

/** Public site chrome. The admin dashboard has its own shell, so the
 *  header/footer/floating buttons are hidden on /admin. */
export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "/";
  if (pathname.startsWith("/admin")) return <>{children}</>;
  return (
    <>
      <div className="bg-pine-950 py-1.5 text-center text-[10px] font-semibold tracking-[0.22em] text-gold-300">
        DEMO WEBSITE — CUSTOMISED FOR YOUR CLINIC
      </div>
      <Header />
      <main>{children}</main>
      <Footer />
      <WhatsAppFloat />
      <MobileBookBar />
    </>
  );
}
