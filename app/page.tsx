"use client";
import {
  Stethoscope, Sparkles, Baby, HeartPulse, FlaskConical, Siren, Star, Clock3,
  Activity, ShieldCheck as ShieldIcon, Syringe, ScanLine, Pill, Eye, Bone, Brain, Ear, Thermometer,
  MapPin, Phone, Mail, Navigation, ShieldCheck, Timer, Wallet, ArrowRight,
  CalendarCheck, MessageCircle, BadgeCheck, Plus, Award, HandHeart, Building2, Landmark,
} from "lucide-react";
import { Hero } from "@/components/hero";
import { Reveal } from "@/components/reveal";
import { BookingForm } from "@/components/booking-form";
import { BookButton } from "@/components/book-button";
import { Faq } from "@/components/faq";
import { Testimonials } from "@/components/testimonials";
import { StatsBand } from "@/components/stats-band";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { specialties } from "@/lib/data";
import { useSiteData } from "@/lib/store";
import { cn } from "@/lib/utils";

const icons: Record<string, any> = {
  Stethoscope, Sparkles, Baby, HeartPulse, FlaskConical, Siren,
  Activity, ShieldCheck: ShieldIcon, Syringe, ScanLine, Pill, Eye, Bone, Brain, Ear, Thermometer,
};

function SectionHead({ kicker, title, sub, dark = false }: {
  kicker: string; title: React.ReactNode; sub?: string; dark?: boolean;
}) {
  return (
    <Reveal className="mx-auto max-w-2xl text-center">
      <span className="inline-flex items-center gap-3">
        <span aria-hidden className={cn("h-px w-8 bg-gradient-to-r from-transparent", dark ? "to-gold-400/70" : "to-pine-400")} />
        <Badge variant="gold" className={dark ? "border-white/15 bg-white/10 text-gold-300" : ""}>{kicker}</Badge>
        <span aria-hidden className={cn("h-px w-8 bg-gradient-to-l from-transparent", dark ? "to-gold-400/70" : "to-pine-400")} />
      </span>
      <h2 className={cn("text-balance mt-5 font-serif text-4xl font-medium leading-[1.12] tracking-tight sm:text-[2.75rem]",
        dark ? "text-white" : "text-pine-950")}>{title}</h2>
      {sub && <p className={cn("mt-4 text-lg leading-relaxed", dark ? "text-pine-100/75" : "text-pine-950/60")}>{sub}</p>}
    </Reveal>
  );
}

const em = (t: string) => <em className="font-medium italic text-pine-600">{t}</em>;

export default function Home() {
  const data = useSiteData();
  const { settings } = data;
  const services = data.services.filter(s => s.available);
  const doctors = data.doctors.filter(d => d.available);
  const WHATSAPP = settings.whatsapp.replace(/\D/g, "");
  return (
    <>
      <Hero />

      {/* specialties marquee */}
      <section aria-hidden className="overflow-hidden border-y border-pine-100 bg-white py-5">
        <div className="flex w-max animate-marquee items-center gap-10 pr-10 hover:[animation-play-state:paused]">
          {[...specialties, ...specialties].map((s, i) => (
            <span key={i} className="flex items-center gap-10 whitespace-nowrap font-serif text-lg italic text-pine-900/55">
              {s} <Plus className="h-4 w-4 text-gold-500" />
            </span>
          ))}
        </div>
      </section>

      {/* emergency banner */}
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6">
        <Reveal>
          <a href={`tel:+${WHATSAPP}`}
            className="group flex flex-wrap items-center gap-x-5 gap-y-2 overflow-hidden rounded-3xl bg-gradient-to-r from-red-600 via-red-500 to-orange-500 px-6 py-4 text-white shadow-lift transition hover:brightness-105 sm:px-8">
            <span className="relative grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white/20 ring-1 ring-white/40">
              <Siren className="h-5 w-5" />
              <span aria-hidden className="absolute inset-0 animate-ping rounded-2xl bg-white/20" />
            </span>
            <span className="min-w-0 flex-1">
              <b className="block font-serif text-lg leading-tight">Emergency? We are open 24/7</b>
              <span className="text-sm text-white/85">{settings.emergencyText} · tap to call {settings.phone}</span>
            </span>
            <span className="hidden items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-bold text-red-600 transition group-hover:scale-105 sm:inline-flex">
              <Phone className="h-4 w-4" /> Call now
            </span>
          </a>
        </Reveal>
      </section>

      {/* trust / partners strip */}
      <section aria-label="Insurance and partners" className="mx-auto max-w-7xl px-4 pt-12 sm:px-6">
        <Reveal>
          <p className="text-center text-[11px] font-bold uppercase tracking-[0.24em] text-pine-950/40">
            Insurance panels &amp; partners we work with
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 opacity-70">
            {[[ShieldCheck, "Sehat Card"], [Landmark, "State Life"], [Building2, "Adamjee Insurance"],
              [HandHeart, "EFU Health"], [Award, "ISO Certified"], [HeartPulse, "Jubilee Life"]].map(([Icon, t]: any) => (
              <span key={t} className="flex items-center gap-2 font-serif text-lg font-semibold tracking-tight text-pine-950/55 grayscale transition duration-300 hover:text-pine-800 hover:grayscale-0">
                <Icon className="h-5 w-5 text-pine-600" /> {t}
              </span>
            ))}
          </div>
        </Reveal>
      </section>

      {/* services — bento */}
      <section id="services" className="mx-auto max-w-7xl scroll-mt-28 px-4 py-20 sm:px-6 lg:py-28">
        <SectionHead kicker="Our Services" title={<>Complete care for {em("the whole family")}</>}
          sub="One clinic for every member of your family — from babies to grandparents, with fees told upfront." />
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => {
            const Icon = icons[s.icon] || Stethoscope;
            const featured = i === 0;
            const wide = i === 4;
            return (
              <Reveal key={s.id} delay={(i % 4) * 0.07}
                className={cn(featured && "md:col-span-2 lg:row-span-2", wide && "md:col-span-2")}>
                <article className={cn(
                  "ring-gradient group relative flex h-full flex-col overflow-hidden rounded-[1.8rem] bg-white shadow-soft ring-1 ring-pine-900/5 transition-all duration-500 hover:-translate-y-2 hover:shadow-lift",
                  featured && "min-h-[26rem] lg:min-h-full")}>
                  {featured ? (
                    <>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={s.img} alt={s.name} loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-pine-950/90 via-pine-950/35 to-transparent" />
                      <div className="relative mt-auto p-7 text-white sm:p-8">
                        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/15 text-white backdrop-blur-md">
                          <Icon className="h-6 w-6" />
                        </span>
                        <h3 className="mt-4 font-serif text-3xl font-medium">{s.name}</h3>
                        <p className="mt-2 max-w-md leading-relaxed text-white/80">{s.desc}</p>
                        <div className="mt-6 flex items-center justify-between">
                          <span className="font-serif text-2xl font-semibold">Rs {s.fee.toLocaleString()}
                            <span className="ml-2 align-middle font-sans text-xs font-medium uppercase tracking-wider text-white/60">consultation</span>
                          </span>
                          <BookButton service={s.name} label="Book visit" variant="gold" />
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className={cn("flex h-full gap-5 p-6 sm:p-7", wide ? "flex-row items-center" : "flex-col")}>
                      <div className={cn("relative shrink-0 overflow-hidden rounded-2xl", wide ? "hidden h-28 w-36 sm:block" : "h-36 w-full")}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={s.img} alt={s.name} loading="lazy"
                          className="h-full w-full object-cover transition duration-700 group-hover:rotate-1 group-hover:scale-110" />
                        <span className="absolute left-3 top-3 grid h-9 w-9 place-items-center rounded-xl bg-white/90 text-pine-700 shadow-soft backdrop-blur">
                          <Icon className="h-5 w-5" />
                        </span>
                      </div>
                      <div className="flex flex-1 flex-col">
                        <h3 className="font-serif text-[1.35rem] font-semibold tracking-tight text-pine-950">{s.name}</h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-pine-950/60">{s.desc}</p>
                        <div className="mt-auto flex items-center justify-between pt-5">
                          <span className="font-serif text-lg font-semibold text-pine-800">
                            {s.fee ? <>Rs {s.fee.toLocaleString()}<span className="ml-1.5 font-sans text-[11px] font-semibold uppercase tracking-wider text-pine-950/40">from</span></> : "Open 24/7"}
                          </span>
                          <BookButton service={s.name} label="Book" variant="outline" />
                        </div>
                      </div>
                    </div>
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* how it works */}
      <section id="how" className="relative scroll-mt-28 overflow-hidden bg-gradient-to-b from-mint-50 via-mint-100/60 to-mint-50 py-20 lg:py-28">
        <div aria-hidden className="bg-dots pointer-events-none absolute left-0 top-0 h-48 w-72 opacity-50 [mask-image:radial-gradient(70%_70%_at_10%_10%,black,transparent)]" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHead kicker="How it works" title={<>Seen by a doctor in {em("three simple steps")}</>} />
          <div className="relative mt-14 grid gap-5 md:grid-cols-3">
            <div aria-hidden className="absolute left-0 right-0 top-10 hidden border-t-2 border-dashed border-pine-200 md:block" />
            {[
              [CalendarCheck, "Book in one minute", "Pick your doctor, service and time online — or simply message us on WhatsApp."],
              [MessageCircle, "Get confirmed", "We confirm your slot on your mobile within minutes during clinic hours."],
              [BadgeCheck, "Walk straight in", "Arrive at your time and see the doctor. Reports and prescriptions arrive on WhatsApp."],
            ].map(([Icon, t, s]: any, i) => (
              <Reveal key={t} delay={i * 0.1} className="relative">
                <div className="h-full rounded-[1.8rem] bg-white p-7 text-center shadow-soft ring-1 ring-pine-900/5 transition duration-300 hover:-translate-y-1 hover:shadow-lift sm:p-8">
                  <span className="relative mx-auto grid h-16 w-16 place-items-center rounded-full bg-pine-700 text-white shadow-glow">
                    <Icon className="h-7 w-7" />
                    <span className="absolute -right-1 -top-1 grid h-6 w-6 place-items-center rounded-full bg-gold-400 font-serif text-xs font-bold text-pine-950 ring-2 ring-white">{i + 1}</span>
                  </span>
                  <h3 className="mt-5 font-serif text-xl font-semibold text-pine-950">{t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-pine-950/60">{s}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* doctors */}
      <section id="doctors" className="relative scroll-mt-28 overflow-hidden bg-cream/70 py-20 lg:py-28">
        <div aria-hidden className="animate-blob-slow pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-pine-200/40 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHead kicker="Our Doctors" title={<>Meet the specialists {em("behind your care")}</>}
          sub="Qualified, experienced — and known for listening first, prescribing second." />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {doctors.map((d, i) => (
            <Reveal key={d.id} delay={i * 0.07}>
              <article className="ring-gradient group flex h-full flex-col overflow-hidden rounded-[1.8rem] bg-white shadow-soft ring-1 ring-pine-900/5 transition-all duration-500 hover:-translate-y-2 hover:shadow-lift">
                <div className="relative overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={d.img} alt={d.name} loading="lazy"
                    className="aspect-[4/3.6] w-full object-cover object-top transition duration-700 group-hover:scale-110" />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-pine-950/35 via-transparent to-transparent opacity-80" />
                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-pine-800 shadow-soft backdrop-blur">
                    {d.specialty}
                  </span>
                  <span className="absolute bottom-4 right-4 flex items-center gap-1 rounded-full bg-pine-950/70 px-2.5 py-1 text-xs font-bold text-white backdrop-blur">
                    <Star className="h-3.5 w-3.5 fill-gold-400 text-gold-400" /> {d.rating.toFixed(1)}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-serif text-xl font-semibold tracking-tight text-pine-950">{d.name}</h3>
                  <p className="mt-0.5 text-sm font-medium text-pine-600">{d.degree} · {d.experience}</p>
                  <p className="mt-3 flex items-center gap-1.5 text-[13px] text-pine-950/55">
                    <Clock3 className="h-4 w-4 text-pine-500" /> {d.timing}
                  </p>
                  <p className="mt-2 inline-flex w-fit items-center gap-1.5 rounded-full bg-pine-50 px-2.5 py-1 text-xs font-semibold text-pine-800">
                    <span className="animate-pulse-ring h-2 w-2 rounded-full bg-emerald-500" /> Available · Next slot {d.nextSlot}
                  </p>
                  <div className="mt-auto flex items-center justify-between gap-3 pt-6">
                    <span className="rounded-2xl bg-pine-50 px-3 py-2 leading-none ring-1 ring-pine-100">
                      <span className="font-serif text-lg font-semibold text-pine-900">Rs {d.fee.toLocaleString()}</span>
                      <span className="mt-1 block text-[10px] font-bold uppercase tracking-wider text-pine-950/40">consultation</span>
                    </span>
                    <BookButton doctor={d.name} label="Book" />
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        </div>
      </section>

      {/* booking */}
      <section id="book" className="scroll-mt-28 px-4 pb-20 sm:px-6 lg:pb-28">
        <Reveal className="mx-auto max-w-7xl">
          <div className="ring-gradient grid overflow-hidden rounded-[2.2rem] bg-white shadow-lift ring-1 ring-pine-900/5 lg:grid-cols-[0.92fr_1.08fr]">
            <div className="relative min-h-[20rem] lg:min-h-full">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1100&q=80"
                alt={`Doctor with a patient at ${settings.clinicName}`} loading="lazy"
                className="absolute inset-0 h-full w-full object-cover" />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-pine-950/85 via-pine-950/30 to-pine-950/10" />
              <div className="relative flex h-full flex-col justify-end p-7 text-white sm:p-10">
                <Badge variant="gold" className="w-fit border-white/20 bg-white/10 text-gold-300">Online Booking</Badge>
                <h2 className="text-balance mt-4 font-serif text-3xl font-medium leading-tight sm:text-4xl">
                  Skip the waiting room. <em className="italic text-pine-200">Book in one minute.</em>
                </h2>
                <ul className="mt-6 space-y-3 text-sm text-white/85">
                  {["Confirmation on WhatsApp within minutes", "Free reschedule up to 2 hours before", "Reports & prescriptions on WhatsApp"].map(t => (
                    <li key={t} className="flex items-center gap-2.5">
                      <ShieldCheck className="h-5 w-5 shrink-0 text-pine-300" /> {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="relative p-7 sm:p-10">
              <ol aria-label="Booking steps" className="mb-7 flex items-center gap-2">
                {["Your details", "Doctor & time", "Confirmed"].map((step, i) => (
                  <li key={step} className="flex flex-1 items-center gap-2 last:flex-none">
                    <span className={cn("grid h-8 w-8 shrink-0 place-items-center rounded-full text-xs font-bold ring-2",
                      i === 0 ? "bg-pine-700 text-white ring-pine-200" : "bg-pine-50 text-pine-700 ring-pine-100")}>{i + 1}</span>
                    <span className="hidden text-xs font-bold text-pine-950/70 sm:block">{step}</span>
                    {i < 2 && <span aria-hidden className="h-px flex-1 bg-gradient-to-r from-pine-300 to-gold-400/70" />}
                  </li>
                ))}
              </ol>
              <h3 className="font-serif text-2xl font-semibold tracking-tight text-pine-950">Request an appointment</h3>
              <p className="mb-7 mt-1.5 text-sm text-pine-950/55">Fields marked * are required. We reply within minutes in clinic hours.</p>
              <BookingForm />
            </div>
          </div>
        </Reveal>
      </section>

      {/* stats + fees */}
      <section id="fees" className="bg-mesh-dark relative scroll-mt-28 overflow-hidden py-20 text-white lg:py-28">
        <div aria-hidden className="bg-dots-light pointer-events-none absolute right-0 top-0 h-64 w-96 opacity-60 [mask-image:radial-gradient(70%_70%_at_85%_10%,black,transparent)]" />
        <div aria-hidden className="animate-blob pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-pine-500/20 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal><StatsBand /></Reveal>
          <div className="mt-20 grid items-start gap-12 lg:grid-cols-2">
            <Reveal>
              <Badge variant="gold" className="border-white/15 bg-white/10 text-gold-300">Fees & Timings</Badge>
              <h2 className="text-balance mt-5 font-serif text-4xl font-medium leading-[1.12] tracking-tight sm:text-[2.75rem]">
                Honest fees. Clear timings. <em className="italic text-pine-300">No surprises.</em>
              </h2>
              <p className="mt-4 max-w-md text-lg leading-relaxed text-pine-100/75">
                Every fee is told before treatment begins — the price you see here is the price you pay.
              </p>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {[[Clock3, "Clinic hours", settings.timings], [Siren, "Emergency", settings.emergencyText],
                  [Timer, "Average wait", "Under 10 minutes booked"], [Wallet, "Payments", "Cash · JazzCash · Easypaisa"]].map(([Icon, t, s]: any) => (
                  <div key={t} className="rounded-3xl bg-white/[0.06] p-5 ring-1 ring-white/10 backdrop-blur transition hover:bg-white/[0.09]">
                    <Icon className="h-5 w-5 text-gold-300" />
                    <h3 className="mt-3 font-semibold">{t}</h3>
                    <p className="mt-0.5 text-sm text-pine-100/70">{s}</p>
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="overflow-hidden rounded-[1.8rem] bg-white/[0.06] ring-1 ring-white/10 backdrop-blur">
                {services.map(s => {
                  const Icon = icons[s.icon] || Stethoscope;
                  return (
                    <div key={s.id} className="flex items-center gap-4 border-b border-white/[0.07] px-6 py-4 transition last:border-0 hover:bg-white/[0.04] sm:px-7">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/10 text-pine-200">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="flex-1 font-medium">{s.name}</span>
                      <span className="font-serif text-lg font-semibold text-gold-300">
                        {s.fee ? `Rs ${s.fee.toLocaleString()}` : "24/7"}
                      </span>
                    </div>
                  );
                })}
              </div>
              <p className="mt-4 text-center text-xs text-pine-100/50">Lab tests from Rs 300 · Home sample collection available in the city</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* reviews */}
      <section id="reviews" className="mx-auto max-w-7xl scroll-mt-28 px-4 py-20 sm:px-6 lg:py-28">
        <SectionHead kicker="Patient Reviews" title={<>Loved by the community {em("we serve")}</>} />
        <Reveal className="mt-12"><Testimonials /></Reveal>
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[[HeartPulse, "Doctors who listen", "Your problem is heard fully before any medicine is prescribed."],
            [ShieldCheck, "Sterile & safe", "Autoclaved instruments and a spotless, calm environment."],
            [Timer, "No long waits", "Booked patients are seen at their time — every time."],
            [Wallet, "Fair, open pricing", "Every fee is told before treatment begins."]].map(([Icon, t, s]: any, i) => (
            <Reveal key={t} delay={i * 0.06}>
              <div className="ring-gradient group h-full rounded-[1.8rem] bg-gradient-to-br from-mint-50 to-white p-7 ring-1 ring-pine-900/5 transition duration-500 hover:-translate-y-1.5 hover:shadow-lift">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-pine-700 shadow-soft transition group-hover:bg-pine-700 group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-serif text-lg font-semibold text-pine-950">{t}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-pine-950/60">{s}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* faq */}
      <section id="faq" className="scroll-mt-28 bg-gradient-to-b from-mint-50 to-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHead kicker="FAQ" title={<>Questions, {em("answered")}</>}
            sub="Anything else on your mind? Message us on WhatsApp — a real person replies." />
          <Reveal className="mt-12"><Faq /></Reveal>
        </div>
      </section>

      {/* contact + CTA */}
      <section id="contact" className="mx-auto max-w-7xl scroll-mt-28 px-4 pb-24 pt-4 sm:px-6 lg:pb-32">
        <div className="grid gap-5 md:grid-cols-3">
          {[[MapPin, "Visit us", settings.address],
            [Phone, "Call / WhatsApp", settings.phone],
            [Mail, "Email", settings.email]].map(([Icon, t, s]: any, i) => (
            <Reveal key={t} delay={i * 0.07}>
              <div className="ring-gradient flex h-full items-start gap-4 rounded-[1.8rem] bg-white p-7 shadow-soft ring-1 ring-pine-900/5 transition duration-500 hover:-translate-y-1.5 hover:shadow-lift">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-pine-50 text-pine-700"><Icon className="h-6 w-6" /></span>
                <span>
                  <h3 className="font-serif text-lg font-semibold text-pine-950">{t}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-pine-950/60">{s}</p>
                </span>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-6">
          <div className="bg-mesh-dark relative overflow-hidden rounded-[2.2rem] px-6 py-14 text-center text-white shadow-lift sm:px-12 lg:py-16">
            <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 opacity-40" />
            <div aria-hidden className="animate-blob pointer-events-none absolute -left-20 -top-24 h-64 w-64 rounded-full bg-pine-400/25 blur-3xl" />
            <div aria-hidden className="animate-blob-slow pointer-events-none absolute -bottom-28 -right-16 h-72 w-72 rounded-full bg-gold-500/20 blur-3xl" />
            <div className="relative">
              <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-gold-300">Same-day slots available</p>
              <h2 className="text-balance mx-auto mt-4 max-w-2xl font-serif text-4xl font-medium leading-[1.12] tracking-tight sm:text-5xl">
                Your health can’t wait. <em className="italic text-pine-300">Neither should you.</em>
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-lg text-pine-100/80">
                Book your appointment now — confirmation arrives on your mobile within minutes.
              </p>
              <div className="mt-9 flex flex-wrap justify-center gap-3">
                <BookButton variant="gold" label="Book Appointment" className="h-[52px] px-8 text-base" />
                <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer">
                  <Button variant="whatsapp" size="lg"><MessageCircle /> WhatsApp Us</Button>
                </a>
                <a href="https://www.google.com/maps/search/?api=1&query=clinic+near+me" target="_blank" rel="noreferrer">
                  <Button variant="outline" size="lg" className="border-white/30 bg-white/5 text-white backdrop-blur hover:bg-white/10 hover:text-white">
                    <Navigation /> Get Directions
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
