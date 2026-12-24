"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { HeartPulse, Menu, X, CalendarCheck, Phone, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useSiteData } from "@/lib/store";

const links = [["Services","/#services"],["Doctors","/#doctors"],["How it works","/#how"],["Fees","/#fees"],["Reviews","/#reviews"],["FAQ","/#faq"]];

export function Header() {
  const { settings } = useSiteData();
  const nameParts = settings.clinicName.trim().split(/\s+/);
  const brandMain = nameParts[0] || "ShifaCare";
  const brandSub = nameParts.slice(1).join(" ") || "Clinic";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const book = () => { setOpen(false); document.getElementById("book")?.scrollIntoView({ behavior: "smooth" }); };
  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-5">
      <div className={cn(
        "mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 rounded-2xl px-4 transition-all duration-300 sm:px-5",
        scrolled ? "bg-white/85 shadow-soft ring-1 ring-pine-900/5 backdrop-blur-xl" : "bg-white/55 ring-1 ring-white/60 backdrop-blur-md"
      )}>
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-pine-400 via-pine-600 to-pine-900 text-white shadow-glow ring-1 ring-white/40 transition-transform duration-300 hover:rotate-6 hover:scale-105">
            <HeartPulse className="h-5 w-5" />
          </span>
          <span className="leading-none">
            <span className="block font-serif text-[19px] font-semibold tracking-tight text-pine-950">{brandMain}</span>
            <span className="mt-0.5 block text-[9px] font-bold uppercase tracking-[0.28em] text-pine-600">{brandSub}</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-1 lg:flex">
          {links.map(([label, href]) => (
            <Link key={href} href={href} className="group relative rounded-full px-3.5 py-2 text-sm font-medium text-pine-950/70 transition hover:text-pine-800">{label}<span aria-hidden className="absolute inset-x-3.5 -bottom-0.5 h-0.5 origin-left scale-x-0 rounded-full bg-gradient-to-r from-pine-500 to-gold-500 transition-transform duration-300 group-hover:scale-x-100" /></Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href={`tel:+${settings.whatsapp.replace(/\D/g, "")}`} className="hidden items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-pine-900 transition hover:bg-pine-50 xl:flex">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-pine-100 text-pine-700"><Phone className="h-3.5 w-3.5" /></span>
            {settings.phone}
          </a>
          <Button className="hidden shadow-glow sm:inline-flex" onClick={book}>
            <CalendarCheck /> Book Appointment
          </Button>
          <button className="grid h-10 w-10 place-items-center rounded-xl text-pine-900 transition hover:bg-pine-50 lg:hidden" aria-label="Menu" onClick={() => setOpen(!open)}>
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.22 }}
            className="mx-auto mt-2 max-w-7xl rounded-2xl bg-white/95 p-3 shadow-lift ring-1 ring-pine-900/5 backdrop-blur-xl lg:hidden">
            {links.map(([label, href]) => (
              <Link key={href} href={href} onClick={() => setOpen(false)}
                className="flex items-center justify-between rounded-xl px-4 py-3 font-medium text-pine-950 transition hover:bg-pine-50">
                {label} <ArrowUpRight className="h-4 w-4 text-pine-400" />
              </Link>
            ))}
            <Button size="lg" className="mt-2 w-full" onClick={book}><CalendarCheck /> Book Appointment</Button>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
