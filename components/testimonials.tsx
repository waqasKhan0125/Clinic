"use client";
import { useEffect, useState } from "react";
import { Star, Quote } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { testimonials } from "@/lib/data";
import { cn } from "@/lib/utils";
export function Testimonials() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI(v => (v + 1) % testimonials.length), 5000);
    return () => clearInterval(t);
  }, []);
  const t = testimonials[i];
  return (
    <div className="mx-auto max-w-3xl text-center">
      <Quote className="mx-auto h-8 w-8 text-gold-500" />
      <div className="relative mt-4 min-h-[150px]">
        <AnimatePresence mode="wait">
          <motion.figure key={i} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.45 }}>
            <div className="flex justify-center gap-1 text-gold-500">
              {Array.from({ length: t.stars }).map((_, s) => <Star key={s} className="h-4 w-4 fill-current" />)}
            </div>
            <blockquote className="mt-3 font-serif text-xl leading-relaxed text-teal2-900 sm:text-2xl">“{t.text}”</blockquote>
            <figcaption className="mt-3 text-sm font-semibold">{t.name} <span className="font-normal text-muted-foreground">· {t.area}</span></figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>
      <div className="mt-2 flex justify-center gap-2">
        {testimonials.map((_, d) => (
          <button key={d} aria-label={`Review ${d + 1}`} onClick={() => setI(d)}
            className={cn("h-2 rounded-full transition-all", d === i ? "w-7 bg-teal2-600" : "w-2 bg-teal2-600/25")} />
        ))}
      </div>
    </div>
  );
}
