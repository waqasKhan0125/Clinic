"use client";
import { motion } from "framer-motion";
import { CalendarCheck, ShieldCheck, Star, Users, Award, Clock3, Siren } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 26 }, animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
});

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-teal2-50 via-white to-white">
      <div aria-hidden className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-teal2-100/70 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -left-24 top-64 h-72 w-72 rounded-full bg-gold-400/15 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-12 sm:px-6 lg:grid-cols-2 lg:pb-24 lg:pt-20">
        <div>
          <motion.div {...fade(0)}>
            <Badge variant="success"><span className="relative flex h-2 w-2"><span className="absolute h-full w-full animate-ping rounded-full bg-emerald-500 opacity-70" /><span className="h-2 w-2 rounded-full bg-emerald-600" /></span> Accepting New Patients · Open Now</Badge>
          </motion.div>
          <motion.h1 {...fade(0.08)} className="mt-5 font-serif text-4xl font-bold leading-[1.08] text-teal2-900 sm:text-5xl lg:text-6xl">
            Your health, in <span className="bg-gradient-to-r from-teal2-600 to-teal2-500 bg-clip-text text-transparent">trusted hands</span>.
          </motion.h1>
          <motion.p {...fade(0.16)} className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Complete care for the whole family — experienced doctors, honest fees and same-day appointments.
            Book online in one minute, confirmation arrives on your mobile.
          </motion.p>
          <motion.div {...fade(0.24)} className="mt-8 flex flex-wrap gap-3">
            <Button variant="gold" size="lg" onClick={() => document.getElementById("book")?.scrollIntoView({ behavior: "smooth" })}>
              <CalendarCheck /> Book Appointment
            </Button>
            <Button variant="outline" size="lg" onClick={() => document.getElementById("doctors")?.scrollIntoView({ behavior: "smooth" })}>
              Meet Our Doctors
            </Button>
          </motion.div>
          <motion.dl {...fade(0.32)} className="mt-10 grid max-w-lg grid-cols-3 gap-4">
            {[[Users, "25,000+", "Happy patients"], [Award, "15+ years", "Of experience"], [Star, "4.9 / 5", "Patient rating"]].map(([Icon, v, l]: any) => (
              <div key={l} className="rounded-2xl border bg-white/80 p-4 shadow-sm backdrop-blur">
                <Icon className="h-5 w-5 text-teal2-600" />
                <dt className="mt-2 font-serif text-xl font-bold text-teal2-900">{v}</dt>
                <dd className="text-xs text-muted-foreground">{l}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div initial={{ opacity: 0, scale: 0.96, y: 24 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }} className="relative">
          <div aria-hidden className="absolute -inset-3 rotate-2 rounded-[2rem] bg-gradient-to-br from-gold-400/40 to-teal2-500/30" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="https://images.unsplash.com/photo-1666214280557-f1b5022eb634?auto=format&fit=crop&w=1000&q=80"
            alt="Doctor consulting a patient at ShifaCare Clinic"
            className="relative aspect-[4/3] w-full rounded-[2rem] border-4 border-white object-cover shadow-2xl" />
          <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -left-2 top-6 flex items-center gap-2.5 rounded-2xl bg-white/95 px-4 py-3 shadow-xl backdrop-blur sm:-left-6">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-emerald-100 text-emerald-700"><ShieldCheck className="h-5 w-5" /></span>
            <span className="text-sm leading-tight"><b className="block">Same-Day</b><span className="text-muted-foreground">Appointments</span></span>
          </motion.div>
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -right-2 bottom-6 flex items-center gap-2.5 rounded-2xl bg-white/95 px-4 py-3 shadow-xl backdrop-blur sm:-right-4">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-red-100 text-red-600"><Siren className="h-5 w-5" /></span>
            <span className="text-sm leading-tight"><b className="block">Emergency 24/7</b><span className="text-muted-foreground">Walk in any time</span></span>
          </motion.div>
          <div className="absolute bottom-6 left-4 hidden items-center gap-2 rounded-full bg-teal2-900/85 px-4 py-2 text-xs font-semibold text-white backdrop-blur sm:flex">
            <Clock3 className="h-3.5 w-3.5 text-gold-400" /> Mon–Sat · 9 AM – 10 PM
          </div>
        </motion.div>
      </div>
    </section>
  );
}
