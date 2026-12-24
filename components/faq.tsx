"use client";
import { useState } from "react";
import { Plus } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useSiteData } from "@/lib/store";
import { cn } from "@/lib/utils";

export function Faq() {
  const { faqs } = useSiteData();
  const [open, setOpen] = useState(0);
  return (
    <div className="mx-auto max-w-3xl space-y-3.5">
      {faqs.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.id} className={cn(
            "overflow-hidden rounded-[1.4rem] bg-white ring-1 transition-all duration-300",
            isOpen ? "shadow-lift ring-pine-200" : "shadow-soft ring-pine-900/5 hover:ring-pine-200")}>
            <button aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : i)}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left">
              <span className="flex items-baseline gap-3">
                <span aria-hidden className="font-serif text-sm font-bold text-gold-600">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-serif text-lg font-semibold tracking-tight text-pine-950">{f.q}</span>
              </span>
              <span className={cn(
                "grid h-9 w-9 shrink-0 place-items-center rounded-full transition-all duration-300",
                isOpen ? "rotate-45 bg-pine-700 text-white" : "bg-pine-50 text-pine-700")}>
                <Plus className="h-5 w-5" />
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
                  <p className="px-6 pb-6 leading-relaxed text-pine-950/65">{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
