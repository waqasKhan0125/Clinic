"use client";
import { CalendarCheck, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSiteData } from "@/lib/store";

/** Sticky bottom action bar on phones — booking is always one tap away. */
export function MobileBookBar() {
  const { settings } = useSiteData();
  return (
    <div className="fixed inset-x-3 bottom-3 z-40 flex items-center gap-2 rounded-2xl bg-white/90 p-2 shadow-lift ring-1 ring-pine-900/10 backdrop-blur-xl sm:hidden">
      <a href={`tel:+${settings.whatsapp.replace(/\D/g, "")}`} aria-label="Call clinic"
        className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-pine-50 text-pine-800">
        <Phone className="h-5 w-5" />
      </a>
      <Button size="lg" className="h-12 flex-1 shadow-glow"
        onClick={() => document.getElementById("book")?.scrollIntoView({ behavior: "smooth" })}>
        <CalendarCheck /> Book Appointment
      </Button>
    </div>
  );
}
