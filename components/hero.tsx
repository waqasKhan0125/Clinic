"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CalendarCheck, Star, ShieldCheck, Siren, Search, Stethoscope, CalendarDays, ChevronDown, Award, Users, HeartPulse } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSiteData } from "@/lib/store";

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 28 }, animate: { opacity: 1, y: 0 },
  transition: { duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] as const },
});

const avatars = [
  "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=100&q=80",
  "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=100&q=80",
  "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=100&q=80",
  "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=100&q=80",
];

function QuickBook() {
  const data = useSiteData();
  const doctors = data.doctors.filter(d => d.available);
  const services = data.services.filter(s => s.available);
  const today = new Date().toISOString().slice(0, 10);
  const [doctor, setDoctor] = useState("");
  const [service, setService] = useState("");
  useEffect(() => {
    if (doctors.length && !doctors.some(d => d.name === doctor)) setDoctor(doctors[0].name);
    if (services.length && !services.some(s => s.name === service)) setService(services[0].name);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data]);
  const [date, setDate] = useState(today);
  const field = "w-full appearance-none bg-transparent text-sm font-semibold text-pine-950 outline-none";
  const wrap = "relative flex-1 px-4 py-3 sm:px-5";
  const label = "mb-0.5 block text-[10px] font-bold uppercase tracking-[0.14em] text-pine-500";
  return (
    <motion.form {...fade(0.34)}
      onSubmit={e => {
        e.preventDefault();
        window.dispatchEvent(new CustomEvent("shifacare:book", { detail: { doctor, service, date } }));
        document.getElementById("book")?.scrollIntoView({ behavior: "smooth" });
      }}
      className="glass mt-9 flex flex-col gap-1 rounded-[1.6rem] p-2 ring-1 ring-white sm:flex-row sm:items-center sm:rounded-full">
      <label className={wrap}>
        <span className={label}><Stethoscope className="mr-1 inline h-3 w-3" />Doctor</span>
        <select aria-label="Doctor" value={doctor} onChange={e => setDoctor(e.target.value)} className={field}>
          {doctors.map(d => <option key={d.id} value={d.name}>{d.name}</option>)}
        </select>
        <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-pine-400" />
      </label>
      <div aria-hidden className="hidden h-10 w-px bg-pine-100 sm:block" />
      <label className={wrap}>
        <span className={label}><Search className="mr-1 inline h-3 w-3" />Service</span>
        <select aria-label="Service" value={service} onChange={e => setService(e.target.value)} className={field}>
          {services.map(s => <option key={s.id} value={s.name}>{s.name}</option>)}
        </select>
        <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-pine-400" />
      </label>
      <div aria-hidden className="hidden h-10 w-px bg-pine-100 sm:block" />
      <label className={wrap}>
        <span className={label}><CalendarDays className="mr-1 inline h-3 w-3" />Date</span>
        <input aria-label="Date" type="date" min={today} value={date} onChange={e => setDate(e.target.value)} className={field} />
      </label>
      <Button type="submit" size="lg" className="h-12 shrink-0 shadow-glow sm:h-14 sm:px-8">
        <CalendarCheck /> Find a slot
      </Button>
    </motion.form>
  );
}

export function Hero() {
  const { settings, doctors } = useSiteData();
  const headline = settings.heroHeadline.trim();
  const lastWord = headline.split(/\s+/).pop() || "";
  const headlineStart = headline.slice(0, headline.length - lastWord.length);
  const firstDoctor = doctors.find(d => d.available);
  return (
    <section className="relative overflow-hidden bg-mesh">
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0" />
      <div aria-hidden className="animate-blob pointer-events-none absolute -top-32 right-[8%] h-96 w-96 rounded-full bg-pine-300/35 blur-3xl" />
      <div aria-hidden className="animate-blob-slow pointer-events-none absolute -left-32 top-1/3 h-80 w-80 rounded-full bg-gold-300/30 blur-3xl" />
      <div aria-hidden className="bg-dots pointer-events-none absolute right-6 top-24 hidden h-40 w-56 opacity-60 lg:block" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 pb-20 pt-12 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:pb-28 lg:pt-16">
        <div>
          <motion.div {...fade(0)}>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-pine-800 shadow-soft ring-1 ring-pine-100 backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute h-full w-full animate-ping rounded-full bg-emerald-500 opacity-70" />
                <span className="h-2 w-2 rounded-full bg-emerald-600" />
              </span>
              Open now · Same-day appointments
            </span>
          </motion.div>

          <motion.h1 {...fade(0.08)} className="text-balance mt-6 font-serif text-[2.9rem] font-medium leading-[1.02] tracking-tight text-pine-950 sm:text-6xl lg:text-[4.9rem]">
            {headlineStart}
            <em className="text-gradient font-medium italic">{lastWord}</em>
          </motion.h1>

          <motion.p {...fade(0.16)} className="mt-6 max-w-xl text-lg leading-relaxed text-pine-950/65">
            {settings.heroSubtext}
          </motion.p>

          <QuickBook />

          <motion.div {...fade(0.44)} className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
            <span className="flex -space-x-2.5">
              {avatars.map(src => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={src} src={src} alt="" className="h-9 w-9 rounded-full object-cover ring-2 ring-white" />
              ))}
            </span>
            <span className="text-sm leading-tight text-pine-950/70">
              <span className="flex items-center gap-1 font-bold text-pine-950">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-3.5 w-3.5 fill-gold-500 text-gold-500" />)}
                4.9
              </span>
              from 25,000+ patients
            </span>
            <span className="hidden h-8 w-px bg-pine-200/70 sm:block" />
            <span className="flex items-center gap-2 text-sm font-medium text-pine-950/70">
              <ShieldCheck className="h-5 w-5 text-pine-600" /> No hidden charges, ever
            </span>
          </motion.div>

          <motion.ul {...fade(0.54)} className="mt-8 flex flex-wrap gap-2.5">
            {[[Award, "Best Community Clinic 2025"], [Users, "25,000+ happy patients"], [HeartPulse, "Same-day lab reports"]].map(([Icon, t]: any) => (
              <li key={t} className="glass flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-bold text-pine-900 ring-1 ring-white">
                <Icon className="h-4 w-4 text-gold-600" /> {t}
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.div initial={{ opacity: 0, scale: 0.97, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.18, ease: [0.22, 1, 0.36, 1] }} className="relative mx-auto w-full max-w-xl lg:max-w-none">
          <div aria-hidden className="absolute -inset-4 rounded-[2.6rem] bg-gradient-to-br from-pine-200/60 via-transparent to-gold-300/30 blur-xl" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="https://images.unsplash.com/photo-1666214280557-f1b5022eb634?auto=format&fit=crop&w=1200&q=80"
            alt={`Doctor consulting a patient at ${settings.clinicName}`}
            className="relative aspect-[4/3.4] w-full rounded-[2.2rem] object-cover shadow-lift ring-1 ring-pine-900/10 sm:aspect-[4/3]" />
          <div aria-hidden className="absolute inset-0 rounded-[2.2rem] bg-gradient-to-t from-pine-950/25 via-transparent to-transparent" />
          {/* collage inset */}
          <motion.img initial={{ opacity: 0, y: 24, rotate: -4 }} animate={{ opacity: 1, y: 0, rotate: -3 }}
            transition={{ duration: 0.9, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
            src="https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?auto=format&fit=crop&w=500&q=80"
            alt="" aria-hidden loading="lazy"
            className="absolute -bottom-6 -left-3 hidden w-36 rounded-3xl border-4 border-white object-cover shadow-lift sm:block lg:-left-10 lg:w-44" />
          <div aria-hidden className="bg-dots absolute -right-4 -top-6 -z-0 h-28 w-28 opacity-70" />

          <div className="glass animate-floaty absolute -left-2 top-6 flex items-center gap-3 rounded-2xl px-4 py-3 ring-1 ring-white sm:-left-6">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-pine-100 text-pine-700"><CalendarCheck className="h-5 w-5" /></span>
            <span className="text-sm leading-tight">
              <b className="block text-pine-950">Next available</b>
              <span className="text-pine-950/60">{firstDoctor ? firstDoctor.nextSlot : "Same-day slots"}</span>
            </span>
          </div>

          <div className="glass animate-floaty-slow absolute -right-2 bottom-8 flex items-center gap-3 rounded-2xl px-4 py-3 ring-1 ring-white sm:-right-4">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-red-50 text-red-600"><Siren className="h-5 w-5" /></span>
            <span className="text-sm leading-tight">
              <b className="block text-pine-950">Emergency 24/7</b>
              <span className="text-pine-950/60">Walk in any time</span>
            </span>
          </div>

          <div className="absolute bottom-5 left-5 hidden items-center gap-2 rounded-full bg-pine-950/70 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md sm:flex">
            <Star className="h-3.5 w-3.5 fill-gold-400 text-gold-400" /> Rated 4.9 by our patients
          </div>
        </motion.div>
      </div>
    </section>
  );
}
