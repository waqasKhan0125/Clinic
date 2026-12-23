import Link from "next/link";
import { HeartPulse, MapPin, Phone, Mail, Clock } from "lucide-react";
export function Footer() {
  return (
    <footer className="bg-teal2-900 text-teal2-50">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-white/10 text-gold-400"><HeartPulse className="h-5 w-5" /></span>
            <span className="font-serif text-xl font-bold">ShifaCare Clinic</span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-teal2-100/80">Complete care for the whole family — honest fees, clear timings, no surprises.</p>
        </div>
        <div>
          <h4 className="font-semibold text-gold-400">Quick Links</h4>
          <ul className="mt-4 space-y-2.5 text-sm text-teal2-100/85">
            {[["Services","/#services"],["Doctors","/#doctors"],["Book Appointment","/#book"],["Fees & Timings","/#fees"],["FAQ","/#faq"]].map(([l,h]) => (
              <li key={h}><Link href={h} className="transition hover:text-white">{l}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-gold-400">Services</h4>
          <ul className="mt-4 space-y-2.5 text-sm text-teal2-100/85">
            <li>General Medicine</li><li>Dental Care</li><li>Child Care</li><li>Gynecology</li><li>Laboratory Tests</li><li>24/7 Emergency</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-gold-400">Contact</h4>
          <ul className="mt-4 space-y-3 text-sm text-teal2-100/85">
            <li className="flex gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" /> Main Boulevard, Model Town, Pakistan (demo address)</li>
            <li className="flex gap-2"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" /> 0332 9247214</li>
            <li className="flex gap-2"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" /> care@shifacare.example</li>
            <li className="flex gap-2"><Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" /> Mon–Sat 9 AM – 10 PM · Emergency 24/7</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-teal2-100/60">
        © {new Date().getFullYear()} ShifaCare Clinic — Demo website by Waqas Mahsood. Customised for your clinic with your name, photos and timings.
      </div>
    </footer>
  );
}
