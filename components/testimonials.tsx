"use client";
import { useEffect, useState } from "react";
import { Star, Quote, ArrowLeft, ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useSiteData } from "@/lib/store";
import { cn } from "@/lib/utils";

export function Testimonials() {
  const { reviews: testimonials } = useSiteData();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI(v => (v + 1) % testimonials.length), 5500);
    return () => clearInterval(t);
  }, [paused]);
  const t = testimonials[Math.min(i, testimonials.length - 1)] || testimonials[0];
  if (!t) return null;
  const initials = t.name.split(" ").map(w => w[0]).slice(0, 2).join("");
  return (
    <div className="ring-gradient relative mx-auto max-w-4xl overflow-hidden rounded-[2.2rem] bg-gradient-to-br from-mint-50 via-white to-pine-50 px-6 py-12 text-center shadow-soft ring-1 ring-pine-900/5 sm:px-14"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <Quote aria-hidden className="absolute -top-4 left-6 h-28 w-28 rotate-180 text-pine-100" />
      <div className="relative min-h-[210px] sm:min-h-[190px]">
        <AnimatePresence mode="wait">
          <motion.figure key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
            <div className="flex justify-center gap-1">
              {Array.from({ length: t.stars }).map((_, s) => (
                <Star key={s} className="h-5 w-5 fill-gold-500 text-gold-500" />
              ))}
            </div>
            <blockquote className="text-balance mx-auto mt-5 max-w-2xl font-serif text-2xl font-medium leading-snug text-pine-950 sm:text-[1.7rem]">
              “{t.text}”
            </blockquote>
            <figcaption className="mt-6 flex items-center justify-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-pine-500 to-pine-800 font-serif text-sm font-semibold text-white shadow-glow ring-2 ring-white">
                {initials}
              </span>
              <span className="text-left leading-tight">
                <b className="block text-pine-950">{t.name}</b>
                <span className="text-sm text-pine-950/55">{t.area} · Verified patient</span>
              </span>
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>
      <div className="relative mt-8 flex items-center justify-center gap-4">
        <button aria-label="Previous review" onClick={() => setI((i - 1 + testimonials.length) % testimonials.length)}
          className="grid h-10 w-10 place-items-center rounded-full bg-white text-pine-800 shadow-soft ring-1 ring-pine-900/5 transition hover:bg-pine-700 hover:text-white">
          <ArrowLeft className="h-4 w-4" />
        </button>
        <span className="flex gap-2">
          {testimonials.map((_, d) => (
            <button key={d} aria-label={`Review ${d + 1}`} onClick={() => setI(d)}
              className={cn("h-2 rounded-full transition-all duration-300", d === i ? "w-8 bg-pine-700" : "w-2 bg-pine-700/25 hover:bg-pine-700/50")} />
          ))}
        </span>
        <button aria-label="Next review" onClick={() => setI((i + 1) % testimonials.length)}
          className="grid h-10 w-10 place-items-center rounded-full bg-white text-pine-800 shadow-soft ring-1 ring-pine-900/5 transition hover:bg-pine-700 hover:text-white">
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
