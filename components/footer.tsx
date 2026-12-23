import Link from "next/link";
import { HeartPulse, MapPin, Phone, Mail, Clock, ArrowUpRight } from "lucide-react";

const cols: [string, [string, string][]][] = [
  ["Explore", [["Services", "/#services"], ["Doctors", "/#doctors"], ["How it works", "/#how"], ["Fees & Timings", "/#fees"], ["Reviews", "/#reviews"], ["FAQ", "/#faq"]]],
  ["Services", [["General Medicine", "/#services"], ["Dental Care", "/#services"], ["Child Care", "/#services"], ["Gynecology", "/#services"], ["Laboratory Tests", "/#services"], ["24/7 Emergency", "/#services"]]],
];

export function Footer() {
  return (
    <footer className="bg-pine-950 text-pine-50">
      <div className="mx-auto max-w-7xl px-4 pb-28 pt-16 sm:px-6 sm:pb-10 lg:pt-20">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/10 text-gold-300 ring-1 ring-white/10">
                <HeartPulse className="h-5 w-5" />
              </span>
              <span className="leading-none">
                <span className="block font-serif text-[22px] font-semibold tracking-tight">ShifaCare</span>
                <span className="mt-1 block text-[9px] font-bold uppercase tracking-[0.28em] text-pine-300">Clinic</span>
              </span>
            </div>
            <p className="mt-5 max-w-sm leading-relaxed text-pine-100/70">
              Complete care for the whole family — doctors who listen, honest fees,
              clear timings, and appointments confirmed in minutes.
            </p>
            <Link href="/#book" className="group mt-6 inline-flex items-center gap-2 font-semibold text-gold-300 transition hover:text-gold-400">
              Book an appointment
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
          {cols.map(([title, links]) => (
            <nav key={title} aria-label={title}>
              <h4 className="text-[11px] font-bold uppercase tracking-[0.22em] text-pine-300">{title}</h4>
              <ul className="mt-5 space-y-3 text-[15px] text-pine-100/80">
                {links.map(([l, h]) => (
                  <li key={l}><Link href={h} className="transition hover:text-white">{l}</Link></li>
                ))}
              </ul>
            </nav>
          ))}
          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-[0.22em] text-pine-300">Contact</h4>
            <ul className="mt-5 space-y-4 text-[15px] text-pine-100/80">
              <li className="flex gap-3"><MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold-300" /> Main Boulevard, Model Town, Pakistan (demo address)</li>
              <li className="flex gap-3"><Phone className="mt-0.5 h-5 w-5 shrink-0 text-gold-300" /> 0332 9247214</li>
              <li className="flex gap-3"><Mail className="mt-0.5 h-5 w-5 shrink-0 text-gold-300" /> care@shifacare.example</li>
              <li className="flex gap-3"><Clock className="mt-0.5 h-5 w-5 shrink-0 text-gold-300" /> Mon–Sat 9 AM – 10 PM · Emergency 24/7</li>
            </ul>
          </div>
        </div>
        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-7 text-center text-xs text-pine-100/50 sm:flex-row sm:text-left">
          <p>© {new Date().getFullYear()} ShifaCare Clinic — Demo website by Waqas Mahsood.</p>
          <p>Customised for your clinic with your name, photos and timings.</p>
        </div>
      </div>
    </footer>
  );
}
