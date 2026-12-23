import { MessageCircle } from "lucide-react";
import { WHATSAPP } from "@/lib/data";
export function WhatsAppFloat() {
  return (
    <a href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Assalam-o-Alaikum, I want to book an appointment at ShifaCare Clinic.")}`}
      target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25d366] text-white shadow-xl shadow-green-600/30 transition hover:scale-105">
      <span className="absolute inset-0 animate-ping rounded-full bg-[#25d366]/40" />
      <MessageCircle className="relative h-7 w-7" />
    </a>
  );
}
