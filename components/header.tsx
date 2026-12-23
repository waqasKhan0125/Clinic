"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { HeartPulse, Menu, X, CalendarCheck, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const links = [["Services","/#services"],["Doctors","/#doctors"],["Fees & Timings","/#fees"],["Reviews","/#reviews"],["FAQ","/#faq"],["Contact","/#contact"]];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className={cn("sticky top-0 z-50 border-b transition-all", scrolled ? "bg-white/85 shadow-sm backdrop-blur-xl" : "bg-white/60 backdrop-blur")}>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-teal2-600 to-teal2-800 text-white shadow-lg shadow-teal2-600/25">
            <HeartPulse className="h-5 w-5" />
          </span>
          <span className="leading-tight">
            <span className="block font-serif text-lg font-bold text-teal2-900">ShifaCare</span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-600">Clinic</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-7 lg:flex">
          {links.map(([label, href]) => (
            <Link key={href} href={href} className="text-sm font-medium text-foreground/75 transition hover:text-teal2-700">{label}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href="tel:+923329247214" className="hidden items-center gap-1.5 text-sm font-semibold text-teal2-800 md:flex">
            <Phone className="h-4 w-4" /> 0332 9247214
          </a>
          <Button variant="gold" className="hidden sm:inline-flex" onClick={() => document.getElementById("book")?.scrollIntoView({ behavior: "smooth" })}>
            <CalendarCheck /> Book Appointment
          </Button>
          <button className="rounded-full p-2 hover:bg-accent lg:hidden" aria-label="Menu" onClick={() => setOpen(!open)}>
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t bg-white px-4 py-3 lg:hidden">
          {links.map(([label, href]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)} className="block rounded-xl px-3 py-2.5 font-medium hover:bg-accent">{label}</Link>
          ))}
          <Button variant="gold" className="mt-2 w-full" onClick={() => { setOpen(false); document.getElementById("book")?.scrollIntoView({ behavior: "smooth" }); }}>
            <CalendarCheck /> Book Appointment
          </Button>
        </nav>
      )}
    </header>
  );
}
