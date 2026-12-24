"use client";
import { MessageCircle } from "lucide-react";
import { useSiteData } from "@/lib/store";

export function WhatsAppFloat() {
  const { settings } = useSiteData();
  const number = settings.whatsapp.replace(/\D/g, "");
  return (
    <a href={`https://wa.me/${number}?text=${encodeURIComponent(`Assalam-o-Alaikum, I want to book an appointment at ${settings.clinicName}.`)}`}
      target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"
      className="group fixed bottom-24 right-4 z-50 flex items-center gap-2 rounded-full bg-[#25d366] py-3 pl-3.5 pr-4 font-semibold text-white shadow-xl shadow-green-600/30 transition hover:scale-[1.04] sm:bottom-6 sm:right-6">
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25d366]/35" />
      <MessageCircle className="h-6 w-6" />
      <span className="hidden text-sm sm:block">WhatsApp us</span>
    </a>
  );
}
