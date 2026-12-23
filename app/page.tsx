import { Stethoscope, Sparkles, Baby, HeartPulse, FlaskConical, Siren, Star, Clock3, MapPin, Phone, Mail, Navigation, ShieldCheck, Timer, Wallet, ArrowRight } from "lucide-react";
import { Hero } from "@/components/hero";
import { Reveal } from "@/components/reveal";
import { BookingForm } from "@/components/booking-form";
import { BookButton } from "@/components/book-button";
import { Faq } from "@/components/faq";
import { Testimonials } from "@/components/testimonials";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { services, doctors, WHATSAPP } from "@/lib/data";

const icons: Record<string, any> = { Stethoscope, Sparkles, Baby, HeartPulse, FlaskConical, Siren };

function SectionHead({ kicker, title, sub }: { kicker: string; title: string; sub?: string }) {
  return (
    <Reveal className="mx-auto max-w-2xl text-center">
      <Badge variant="gold">{kicker}</Badge>
      <h2 className="mt-4 font-serif text-3xl font-bold text-teal2-900 sm:text-4xl">{title}</h2>
      {sub && <p className="mt-3 text-muted-foreground">{sub}</p>}
    </Reveal>
  );
}

export default function Home() {
  return (
    <>
      <Hero />

      {/* quick strip */}
      <section className="border-y bg-teal2-900 text-white">
        <div className="mx-auto grid max-w-7xl gap-4 px-4 py-6 text-center sm:grid-cols-3 sm:px-6">
          {[[Siren, "Emergency 24/7", "First aid, stitches & drip"], [Wallet, "Consultation from Rs 700", "Honest, open pricing"], [FlaskConical, "Same-Day Lab Reports", "Sent on your WhatsApp"]].map(([Icon, t, s]: any) => (
            <div key={t} className="flex items-center justify-center gap-3">
              <Icon className="h-6 w-6 text-gold-400" />
              <span className="text-left leading-tight"><b className="block text-sm sm:text-base">{t}</b><span className="text-xs text-teal2-100/75">{s}</span></span>
            </div>
          ))}
        </div>
      </section>

      {/* services */}
      <section id="services" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16 sm:px-6 lg:py-24">
        <SectionHead kicker="Our Services" title="Complete care for the whole family" sub="One clinic for every member of your family — from babies to grandparents." />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = icons[s.icon];
            return (
              <Reveal key={s.name} delay={i * 0.06}>
                <Card className="group h-full transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-teal2-600/10">
                  <CardContent className="p-6">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-teal2-50 text-teal2-700 transition group-hover:bg-teal2-600 group-hover:text-white">
                      <Icon className="h-6 w-6" />
                    </span>
                    <h3 className="mt-4 font-serif text-xl font-bold text-teal2-900">{s.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
                    <div className="mt-5 flex items-center justify-between">
                      <span className="font-serif text-lg font-bold text-teal2-700">{s.fee ? `Rs ${s.fee.toLocaleString()}` : "24/7 Open"}</span>
                      <BookButton service={s.name} label="Book" variant="outline" />
                    </div>
                  </CardContent>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* doctors */}
      <section id="doctors" className="scroll-mt-24 bg-gradient-to-b from-teal2-50 to-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHead kicker="Our Doctors" title="Meet the specialists behind your care" sub="Qualified, experienced and known for listening first." />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {doctors.map((d, i) => (
              <Reveal key={d.name} delay={i * 0.07}>
                <Card className="group h-full overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-teal2-600/10">
                  <div className="relative overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={d.img} alt={d.name} loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105" />
                    <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-xs font-bold text-teal2-900 shadow">
                      <Star className="h-3.5 w-3.5 fill-gold-500 text-gold-500" /> {d.rating.toFixed(1)}
                    </span>
                  </div>
                  <CardContent className="p-5">
                    <h3 className="font-serif text-lg font-bold text-teal2-900">{d.name}</h3>
                    <p className="text-sm font-medium text-teal2-600">{d.specialty} · {d.degree}</p>
                    <p className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground"><Clock3 className="h-3.5 w-3.5" /> {d.timing}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{d.experience} experience · Fee Rs {d.fee.toLocaleString()}</p>
                    <BookButton doctor={d.name} className="mt-4 w-full" />
                  </CardContent>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* booking */}
      <section id="book" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16 sm:px-6 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.15fr]">
          <Reveal>
            <Badge variant="gold">Online Booking</Badge>
            <h2 className="mt-4 font-serif text-3xl font-bold text-teal2-900 sm:text-4xl">Skip the waiting room. Book in one minute.</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Choose your doctor and time, and we confirm on your mobile. No long queues, no uncertainty —
              arrive at your time and walk straight in.
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              {["Confirmation on WhatsApp within minutes", "Free reschedule up to 2 hours before", "Reports and prescriptions on WhatsApp"].map(t => (
                <li key={t} className="flex items-center gap-2.5"><ShieldCheck className="h-5 w-5 shrink-0 text-teal2-600" /> {t}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <Card className="border-teal2-100 shadow-2xl shadow-teal2-600/10">
              <CardContent className="p-6 sm:p-8">
                <h3 className="font-serif text-2xl font-bold text-teal2-900">Request an Appointment</h3>
                <p className="mb-6 mt-1 text-sm text-muted-foreground">Fields marked * are required.</p>
                <BookingForm />
              </CardContent>
            </Card>
          </Reveal>
        </div>
      </section>

      {/* fees & timings */}
      <section id="fees" className="scroll-mt-24 bg-teal2-900 py-16 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal className="mx-auto max-w-2xl text-center">
            <Badge variant="gold">Fees & Timings</Badge>
            <h2 className="mt-4 font-serif text-3xl font-bold sm:text-4xl">Honest fees. Clear timings. No surprises.</h2>
          </Reveal>
          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            <Reveal>
              <div className="overflow-hidden rounded-3xl bg-white/5 ring-1 ring-white/10 backdrop-blur">
                {services.map(s => (
                  <div key={s.name} className="flex items-center justify-between border-b border-white/10 px-6 py-4 last:border-0">
                    <span className="font-medium">{s.name}</span>
                    <span className="font-serif text-lg font-bold text-gold-400">{s.fee ? `Rs ${s.fee.toLocaleString()}` : "24/7"}</span>
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="grid h-full gap-5 sm:grid-cols-2">
                {[[Clock3, "Clinic Hours", "Mon–Sat · 9 AM – 10 PM"], [Siren, "Emergency", "Open 24 hours, 7 days"], [Timer, "Avg. Wait", "Under 10 minutes with booking"], [Wallet, "Payments", "Cash · JazzCash · Easypaisa"]].map(([Icon, t, s]: any) => (
                  <div key={t} className="rounded-3xl bg-white/5 p-6 ring-1 ring-white/10 backdrop-blur">
                    <Icon className="h-6 w-6 text-gold-400" />
                    <h3 className="mt-3 font-serif text-lg font-bold">{t}</h3>
                    <p className="mt-1 text-sm text-teal2-100/80">{s}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* why + reviews */}
      <section id="reviews" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16 sm:px-6 lg:py-24">
        <SectionHead kicker="Patient Reviews" title="Loved by the community we serve" />
        <Reveal className="mt-10"><Testimonials /></Reveal>
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[[HeartPulse, "Doctors Who Listen", "Your problem is heard fully before any medicine is prescribed."],
            [ShieldCheck, "Sterile & Safe", "Autoclaved instruments and a spotless, calm environment."],
            [Timer, "No Long Waits", "Booked patients are seen at their time — every time."],
            [Wallet, "Fair, Open Pricing", "Every fee is told before treatment begins."]].map(([Icon, t, s]: any, i) => (
            <Reveal key={t} delay={i * 0.06}>
              <Card className="h-full text-center transition hover:-translate-y-1 hover:shadow-lg">
                <CardContent className="p-6">
                  <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-gold-500/15 text-gold-600"><Icon className="h-6 w-6" /></span>
                  <h3 className="mt-4 font-serif text-lg font-bold text-teal2-900">{t}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{s}</p>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>

      {/* faq */}
      <section id="faq" className="scroll-mt-24 bg-gradient-to-b from-teal2-50 to-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHead kicker="FAQ" title="Questions, answered" />
          <Reveal className="mt-10"><Faq /></Reveal>
        </div>
      </section>

      {/* contact */}
      <section id="contact" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16 sm:px-6 lg:py-24">
        <SectionHead kicker="Contact" title="Find us easily, reach us instantly" />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {[[MapPin, "Visit Us", "Main Boulevard, Model Town, Pakistan (demo address)"],
            [Phone, "Call / WhatsApp", "0332 9247214"],
            [Mail, "Email", "care@shifacare.example"]].map(([Icon, t, s]: any, i) => (
            <Reveal key={t} delay={i * 0.07}>
              <Card className="h-full text-center transition hover:-translate-y-1 hover:shadow-lg">
                <CardContent className="p-6">
                  <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-teal2-50 text-teal2-700"><Icon className="h-6 w-6" /></span>
                  <h3 className="mt-4 font-serif text-lg font-bold text-teal2-900">{t}</h3>
                  <p className="mt-1.5 text-sm text-muted-foreground">{s}</p>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-10">
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-teal2-700 to-teal2-900 px-6 py-12 text-center text-white shadow-2xl shadow-teal2-900/25 sm:px-12">
            <h2 className="font-serif text-3xl font-bold sm:text-4xl">Your health can't wait. Neither should you.</h2>
            <p className="mx-auto mt-3 max-w-xl text-teal2-100/85">Book your appointment now — same-day slots are available.</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <BookButton variant="gold" label="Book Appointment" />
              <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer">
                <Button variant="whatsapp" size="lg">WhatsApp Us <ArrowRight /></Button>
              </a>
              <a href="https://www.google.com/maps/search/?api=1&query=clinic+near+me" target="_blank" rel="noreferrer">
                <Button variant="outline" size="lg" className="border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white">
                  <Navigation /> Get Directions
                </Button>
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
