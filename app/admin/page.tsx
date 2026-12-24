"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  LayoutDashboard, Stethoscope, HeartPulse, CalendarCheck, Settings, Star,
  HelpCircle, Plus, Pencil, Trash2, ArrowUp, ArrowDown, Search,
  MessageCircle, Download, Upload, RotateCcw, LogOut, Globe, Users,
  Clock, CheckCircle2, Hourglass, Menu, X, ImagePlus,
  Database, Smartphone, Phone, Lock, Eye, EyeOff, RefreshCw, Save,
  Activity, Sparkles, Baby, FlaskConical, Siren, ShieldCheck, Syringe,
  ScanLine, Pill, Bone, Brain, Ear, Thermometer,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  useSiteData, saveSiteData, resetSiteData, normalizeSiteData, newId,
  hasLocalOverrides, SERVICE_ICONS,
  type SiteData, type Doctor, type Service, type Review, type FaqItem,
} from "@/lib/store";
import {
  fetchAppointments, updateAppointmentStatus, deleteAppointment,
  isSupabaseConfigured, type Appointment,
} from "@/lib/supabase";
import { cn } from "@/lib/utils";

/**
 * Complete website management dashboard.
 * Demo password gate only — for a real client protect with Supabase Auth.
 * Until Supabase is connected, edits save in this browser (localStorage)
 * and the public site on this device reads them instantly. Export JSON to
 * back up / move / publish the data.
 */
const DEMO_PASSWORD = "clinic123";

const serviceIcons: Record<string, any> = {
  Stethoscope, Sparkles, Baby, HeartPulse, FlaskConical, Siren, Activity,
  ShieldCheck, Syringe, ScanLine, Pill, Eye, Bone, Brain, Ear, Thermometer,
};

type Tab = "dashboard" | "doctors" | "services" | "appointments" | "reviews" | "faqs" | "settings";
const TABS: { id: Tab; label: string; icon: any }[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "doctors", label: "Doctors", icon: Stethoscope },
  { id: "services", label: "Services", icon: HeartPulse },
  { id: "appointments", label: "Appointments", icon: CalendarCheck },
  { id: "reviews", label: "Reviews", icon: Star },
  { id: "faqs", label: "FAQ", icon: HelpCircle },
  { id: "settings", label: "Website Settings", icon: Settings },
];

const STATUS = ["pending", "confirmed", "completed", "cancelled"] as const;
const statusStyle: Record<string, string> = {
  pending: "bg-amber-100 text-amber-800",
  confirmed: "bg-emerald-100 text-emerald-800",
  completed: "bg-pine-100 text-pine-800",
  cancelled: "bg-red-100 text-red-700",
};

function Field({ label, children, className }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("space-y-1.5", className)}>
      <Label>{label}</Label>
      {children}
    </div>
  );
}

function Toggle({ on, onChange, label }: { on: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button type="button" role="switch" aria-checked={on} onClick={() => onChange(!on)}
      className="flex items-center gap-2.5 text-sm font-medium text-pine-950/75">
      <span className={cn("relative h-6 w-11 shrink-0 rounded-full transition-colors", on ? "bg-pine-600" : "bg-pine-950/15")}>
        <span className={cn("absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all", on ? "left-[22px]" : "left-0.5")} />
      </span>
      {label}
    </button>
  );
}

function IconBtn({ title, onClick, danger, children }: {
  title: string; onClick: () => void; danger?: boolean; children: React.ReactNode;
}) {
  return (
    <button type="button" title={title} aria-label={title} onClick={onClick}
      className={cn("grid h-9 w-9 place-items-center rounded-xl ring-1 transition",
        danger ? "bg-white text-red-600 ring-red-100 hover:bg-red-50"
               : "bg-white text-pine-700 ring-pine-900/10 hover:bg-pine-50")}>
      {children}
    </button>
  );
}

function EditorCard({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  return (
    <div className="rounded-[1.6rem] bg-white p-6 shadow-lift ring-2 ring-pine-600/30 sm:p-7">
      <div className="mb-5 flex items-center justify-between">
        <h3 className="font-serif text-xl font-semibold text-pine-950">{title}</h3>
        <IconBtn title="Close editor" onClick={onClose}><X className="h-4 w-4" /></IconBtn>
      </div>
      {children}
    </div>
  );
}

function SectionHead({ title, sub, action }: { title: string; sub: string; action?: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <h2 className="font-serif text-3xl font-semibold tracking-tight text-pine-950">{title}</h2>
        <p className="mt-1 text-sm text-pine-950/55">{sub}</p>
      </div>
      {action}
    </div>
  );
}

function move<T>(list: T[], i: number, dir: -1 | 1): T[] {
  const j = i + dir;
  if (j < 0 || j >= list.length) return list;
  const copy = [...list];
  [copy[i], copy[j]] = [copy[j], copy[i]];
  return copy;
}

/** Resize an uploaded photo to a compact JPEG data URL for localStorage. */
function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const max = 640;
      const scale = Math.min(1, max / Math.max(img.width, img.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      canvas.getContext("2d")?.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL("image/jpeg", 0.82));
    };
    img.onerror = reject;
    img.src = url;
  });
}

function PhotoField({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const ref = useRef<HTMLInputElement>(null);
  return (
    <div className="flex items-center gap-4">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={value || "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=200&q=80"}
        alt="" className="h-16 w-16 shrink-0 rounded-2xl object-cover ring-1 ring-pine-900/10" />
      <div className="min-w-0 flex-1 space-y-2">
        <Input placeholder="Photo URL (https://…)" value={value.startsWith("data:") ? "" : value}
          onChange={e => onChange(e.target.value)} />
        <button type="button" onClick={() => ref.current?.click()}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-pine-700 hover:text-pine-600">
          <ImagePlus className="h-4 w-4" /> Or upload a photo from this device
        </button>
        <input ref={ref} type="file" accept="image/*" className="hidden"
          onChange={async e => {
            const f = e.target.files?.[0];
            if (f) onChange(await fileToDataUrl(f));
            e.target.value = "";
          }} />
      </div>
    </div>
  );
}

type Update = (fn: (d: SiteData) => SiteData, msg?: string) => void;

export default function AdminPage() {
  const data = useSiteData();
  const [unlocked, setUnlocked] = useState(false);
  const [password, setPassword] = useState("");
  const [pwError, setPwError] = useState("");
  const [tab, setTab] = useState<Tab>("dashboard");
  const [menuOpen, setMenuOpen] = useState(false);
  const [toast, setToast] = useState("");
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [apptMode, setApptMode] = useState<"supabase" | "demo">("demo");
  const [loadingAppts, setLoadingAppts] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem("shifacare-admin") === "1") setUnlocked(true);
  }, []);

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(""), 3200);
  };

  const update: Update = (fn, msg = "Saved — website updated on this device") => {
    saveSiteData(fn(structuredClone(data)));
    notify(msg);
  };

  async function loadAppointments() {
    setLoadingAppts(true);
    const r = await fetchAppointments();
    setAppointments(r.data);
    setApptMode(r.mode);
    setLoadingAppts(false);
  }
  useEffect(() => { if (unlocked) loadAppointments(); }, [unlocked]);

  if (!unlocked) {
    return (
      <div className="bg-mesh flex min-h-screen items-center justify-center px-4 py-16">
        <div className="w-full max-w-md rounded-[2rem] bg-white p-8 shadow-lift ring-1 ring-pine-900/5 sm:p-10">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-3xl bg-gradient-to-br from-pine-500 to-pine-800 text-white shadow-glow">
            <Lock className="h-7 w-7" />
          </span>
          <h1 className="mt-6 text-center font-serif text-3xl font-semibold text-pine-950">Clinic Admin</h1>
          <p className="mt-2 text-center text-sm leading-relaxed text-pine-950/60">
            Manage doctors, services, appointments and the whole website.
            <span className="mt-1 block text-xs">Authorized clinic staff only.</span>
          </p>
          <form className="mt-7 space-y-3" onSubmit={e => {
            e.preventDefault();
            if (password === DEMO_PASSWORD) {
              sessionStorage.setItem("shifacare-admin", "1");
              setUnlocked(true); setPwError("");
            } else setPwError("Wrong password. Try again.");
          }}>
            <Input type="password" placeholder="Admin password" autoFocus
              value={password} onChange={e => setPassword(e.target.value)} />
            {pwError && <p className="rounded-xl bg-red-50 px-4 py-2.5 text-sm font-medium text-red-700">{pwError}</p>}
            <Button type="submit" size="lg" className="w-full shadow-glow">Open Dashboard</Button>
          </form>
          <Link href="/" className="mt-5 block text-center text-sm font-semibold text-pine-700 hover:text-pine-600">
            ← Back to website
          </Link>
        </div>
      </div>
    );
  }

  const today = new Date().toISOString().slice(0, 10);
  const pending = appointments.filter(a => (a.status || "pending") === "pending").length;

  const sidebar = (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-3 px-5 pb-6 pt-6">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white/10 text-gold-300 ring-1 ring-white/15">
          <HeartPulse className="h-5 w-5" />
        </span>
        <span className="min-w-0 leading-tight">
          <b className="block truncate font-serif text-lg text-white">{data.settings.clinicName}</b>
          <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-pine-300">Admin Panel</span>
        </span>
      </div>
      <nav className="flex-1 space-y-1 px-3">
        {TABS.map(t => (
          <button key={t.id} onClick={() => { setTab(t.id); setMenuOpen(false); }}
            className={cn("flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-[15px] font-medium transition",
              tab === t.id ? "bg-white text-pine-950 shadow-soft" : "text-pine-100/80 hover:bg-white/10 hover:text-white")}>
            <t.icon className="h-5 w-5 shrink-0" />
            <span className="flex-1">{t.label}</span>
            {t.id === "appointments" && pending > 0 && (
              <span className="rounded-full bg-gold-400 px-2 py-0.5 text-xs font-bold text-pine-950">{pending}</span>
            )}
          </button>
        ))}
      </nav>
      <div className="space-y-1 px-3 pb-6 pt-4">
        <Link href="/" className="flex items-center gap-3 rounded-2xl px-4 py-3 text-[15px] font-medium text-pine-100/80 transition hover:bg-white/10 hover:text-white">
          <Globe className="h-5 w-5" /> View website
        </Link>
        <button onClick={() => { sessionStorage.removeItem("shifacare-admin"); setUnlocked(false); }}
          className="flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-[15px] font-medium text-pine-100/80 transition hover:bg-white/10 hover:text-white">
          <LogOut className="h-5 w-5" /> Log out
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-mint-50">
      <aside className="bg-mesh-dark fixed inset-y-0 left-0 z-40 hidden w-72 lg:block">{sidebar}</aside>
      {menuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button aria-label="Close menu" className="absolute inset-0 bg-pine-950/50 backdrop-blur-sm"
            onClick={() => setMenuOpen(false)} />
          <aside className="bg-mesh-dark absolute inset-y-0 left-0 w-72 shadow-lift">{sidebar}</aside>
        </div>
      )}

      <div className="lg:pl-72">
        <header className="sticky top-0 z-30 border-b border-pine-900/5 bg-white/85 backdrop-blur-xl">
          <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4 sm:px-6">
            <button className="grid h-10 w-10 place-items-center rounded-xl text-pine-900 hover:bg-pine-50 lg:hidden"
              aria-label="Open menu" onClick={() => setMenuOpen(true)}>
              <Menu className="h-5 w-5" />
            </button>
            <div className="min-w-0 flex-1">
              <h1 className="truncate font-serif text-xl font-semibold text-pine-950">
                {TABS.find(t => t.id === tab)?.label}
              </h1>
              <p className="hidden text-xs text-pine-950/50 sm:block">
                {isSupabaseConfigured
                  ? "Connected to Supabase database"
                  : "Demo mode — changes save in this browser until Supabase is connected"}
              </p>
            </div>
            <span className={cn("hidden items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold sm:flex",
              isSupabaseConfigured ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800")}>
              {isSupabaseConfigured ? <Database className="h-3.5 w-3.5" /> : <Smartphone className="h-3.5 w-3.5" />}
              {isSupabaseConfigured ? "Supabase live" : "This browser"}
            </span>
            <Link href="/"><Button variant="outline" size="sm"><Eye /> View site</Button></Link>
          </div>
        </header>

        <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-10">
          {tab === "dashboard" && (
            <Dashboard data={data} appointments={appointments} today={today}
              go={setTab} refresh={loadAppointments} loading={loadingAppts} />
          )}
          {tab === "doctors" && <DoctorsManager data={data} update={update} />}
          {tab === "services" && <ServicesManager data={data} update={update} />}
          {tab === "appointments" && (
            <AppointmentsManager rows={appointments} mode={apptMode} loading={loadingAppts}
              reload={loadAppointments} setRows={setAppointments} notify={notify} />
          )}
          {tab === "reviews" && <ReviewsManager data={data} update={update} />}
          {tab === "faqs" && <FaqsManager data={data} update={update} />}
          {tab === "settings" && <SettingsManager data={data} update={update} notify={notify} />}
        </main>
      </div>

      {toast && (
        <div className="fixed bottom-6 left-1/2 z-[60] flex -translate-x-1/2 items-center gap-2 rounded-full bg-pine-950 px-5 py-3 text-sm font-semibold text-white shadow-lift">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-gold-300" /> {toast}
        </div>
      )}
    </div>
  );
}

/* ---------- dashboard ---------- */

function Dashboard({ data, appointments, today, go, refresh, loading }: {
  data: SiteData; appointments: Appointment[]; today: string;
  go: (t: Tab) => void; refresh: () => void; loading: boolean;
}) {
  const stats = [
    { icon: CalendarCheck, value: appointments.length, label: "Total appointments", tab: "appointments" as Tab },
    { icon: Clock, value: appointments.filter(a => a.appointment_date === today).length, label: "Booked for today", tab: "appointments" as Tab },
    { icon: Hourglass, value: appointments.filter(a => (a.status || "pending") === "pending").length, label: "Pending requests", tab: "appointments" as Tab },
    { icon: Stethoscope, value: data.doctors.filter(d => d.available).length, label: "Doctors available", tab: "doctors" as Tab },
    { icon: HeartPulse, value: data.services.filter(s => s.available).length, label: "Services live", tab: "services" as Tab },
    { icon: Star, value: data.reviews.length, label: "Patient reviews", tab: "reviews" as Tab },
  ];

  const last7 = useMemo(() => {
    const days: { label: string; count: number }[] = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(); d.setDate(d.getDate() - i);
      const key = d.toISOString().slice(0, 10);
      days.push({
        label: d.toLocaleDateString("en-GB", { weekday: "short" }),
        count: appointments.filter(a => (a.created_at || a.appointment_date || "").slice(0, 10) === key).length,
      });
    }
    return days;
  }, [appointments]);
  const maxDay = Math.max(1, ...last7.map(d => d.count));

  const byService = useMemo(() => {
    const map = new Map<string, number>();
    appointments.forEach(a => map.set(a.service, (map.get(a.service) || 0) + 1));
    return [...map.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6);
  }, [appointments]);
  const maxService = Math.max(1, ...byService.map(([, n]) => n));

  return (
    <div className="space-y-8">
      <SectionHead title="Welcome back 👋" sub="Your whole clinic website, managed from one place."
        action={<Button variant="outline" onClick={refresh} disabled={loading}>
          <RefreshCw className={loading ? "animate-spin" : ""} /> Refresh data
        </Button>} />

      {!isSupabaseConfigured && (
        <div className="flex gap-3 rounded-[1.6rem] bg-amber-50 p-5 ring-1 ring-amber-200">
          <Smartphone className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
          <p className="text-sm leading-relaxed text-amber-900">
            <b>Demo mode:</b> everything you change here saves in <b>this browser</b> and the
            website on this device updates instantly. Connect Supabase later to publish changes
            for all visitors — or use <b>Export JSON</b> in Website Settings to back up / move your data.
          </p>
        </div>
      )}

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
        {stats.map(s => (
          <button key={s.label} onClick={() => go(s.tab)}
            className="group rounded-[1.6rem] bg-white p-5 text-left shadow-soft ring-1 ring-pine-900/5 transition hover:-translate-y-0.5 hover:shadow-lift sm:p-6">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-pine-50 text-pine-700 transition group-hover:bg-pine-700 group-hover:text-white">
              <s.icon className="h-5 w-5" />
            </span>
            <b className="mt-4 block font-serif text-3xl font-semibold text-pine-950">{s.value}</b>
            <span className="text-sm text-pine-950/55">{s.label}</span>
          </button>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <div className="rounded-[1.6rem] bg-white p-6 shadow-soft ring-1 ring-pine-900/5">
          <h3 className="font-serif text-lg font-semibold text-pine-950">Appointments — last 7 days</h3>
          <div className="mt-6 flex h-36 items-end gap-2 sm:gap-3">
            {last7.map((d, i) => (
              <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                <span className="text-xs font-bold text-pine-800">{d.count || ""}</span>
                <div className="w-full rounded-t-xl bg-gradient-to-t from-pine-700 to-pine-400 transition-all"
                  style={{ height: `${Math.max(5, (d.count / maxDay) * 72)}%` }} />
                <span className="text-[11px] font-medium text-pine-950/45">{d.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-[1.6rem] bg-white p-6 shadow-soft ring-1 ring-pine-900/5">
          <h3 className="font-serif text-lg font-semibold text-pine-950">Most booked services</h3>
          {byService.length === 0 ? (
            <p className="mt-6 text-sm text-pine-950/50">No appointments yet — bookings from the website will appear here.</p>
          ) : (
            <div className="mt-5 space-y-3.5">
              {byService.map(([name, n]) => (
                <div key={name}>
                  <div className="mb-1 flex justify-between text-sm">
                    <span className="font-medium text-pine-950/80">{name}</span>
                    <b className="text-pine-800">{n}</b>
                  </div>
                  <div className="h-2.5 overflow-hidden rounded-full bg-pine-50">
                    <div className="h-full rounded-full bg-gradient-to-r from-pine-600 to-gold-400"
                      style={{ width: `${(n / maxService) * 100}%` }} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="rounded-[1.6rem] bg-white p-6 shadow-soft ring-1 ring-pine-900/5">
        <div className="flex items-center justify-between">
          <h3 className="font-serif text-lg font-semibold text-pine-950">Latest appointment requests</h3>
          <Button variant="outline" size="sm" onClick={() => go("appointments")}>View all</Button>
        </div>
        {appointments.length === 0 ? (
          <p className="mt-4 text-sm text-pine-950/50">No requests yet. Share your website link to start receiving bookings.</p>
        ) : (
          <ul className="mt-4 divide-y divide-pine-900/5">
            {appointments.slice(0, 5).map(a => (
              <li key={a.id} className="flex flex-wrap items-center gap-x-4 gap-y-1 py-3 text-sm">
                <b className="text-pine-950">{a.patient_name}</b>
                <span className="text-pine-950/55">{a.doctor} · {a.appointment_date} · {a.appointment_time}</span>
                <span className={cn("ml-auto rounded-full px-2.5 py-1 text-xs font-bold capitalize",
                  statusStyle[a.status || "pending"])}>{a.status || "pending"}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

/* ---------- doctors ---------- */

function DoctorsManager({ data, update }: { data: SiteData; update: Update }) {
  const [editing, setEditing] = useState<Doctor | null>(null);
  const blank: Doctor = {
    id: newId("doctor"), name: "", specialty: "", degree: "MBBS", experience: "",
    timing: "Mon–Sat · 9 AM – 2 PM", rating: 5, nextSlot: "Today", fee: 800,
    img: "", available: true,
  };
  const save = () => {
    if (!editing || editing.name.trim().length < 3) return;
    update(d => {
      const i = d.doctors.findIndex(x => x.id === editing.id);
      if (i >= 0) d.doctors[i] = editing; else d.doctors.push(editing);
      return d;
    }, "Doctor saved — website updated");
    setEditing(null);
  };
  return (
    <div className="space-y-6">
      <SectionHead title="Doctors" sub="Add, edit, hide or reorder the doctors shown on the website."
        action={<Button onClick={() => setEditing(blank)}><Plus /> Add doctor</Button>} />
      {editing && (
        <EditorCard title={data.doctors.some(d => d.id === editing.id) ? `Edit ${editing.name}` : "New doctor"}
          onClose={() => setEditing(null)}>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Doctor name *"><Input value={editing.name} placeholder="Dr. …"
              onChange={e => setEditing({ ...editing, name: e.target.value })} /></Field>
            <Field label="Specialty"><Input value={editing.specialty} placeholder="General Physician"
              onChange={e => setEditing({ ...editing, specialty: e.target.value })} /></Field>
            <Field label="Degree"><Input value={editing.degree}
              onChange={e => setEditing({ ...editing, degree: e.target.value })} /></Field>
            <Field label="Experience"><Input value={editing.experience} placeholder="10+ years"
              onChange={e => setEditing({ ...editing, experience: e.target.value })} /></Field>
            <Field label="Timings"><Input value={editing.timing}
              onChange={e => setEditing({ ...editing, timing: e.target.value })} /></Field>
            <Field label="Next slot text"><Input value={editing.nextSlot} placeholder="Today · 5:00 PM"
              onChange={e => setEditing({ ...editing, nextSlot: e.target.value })} /></Field>
            <Field label="Fee (Rs)"><Input type="number" min={0} value={editing.fee}
              onChange={e => setEditing({ ...editing, fee: Number(e.target.value) || 0 })} /></Field>
            <Field label="Rating (0–5)"><Input type="number" min={0} max={5} step={0.1} value={editing.rating}
              onChange={e => setEditing({ ...editing, rating: Math.min(5, Math.max(0, Number(e.target.value) || 0)) })} /></Field>
            <Field label="Photo" className="sm:col-span-2">
              <PhotoField value={editing.img} onChange={v => setEditing({ ...editing, img: v })} />
            </Field>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Toggle on={editing.available} label="Available on website"
              onChange={v => setEditing({ ...editing, available: v })} />
            <span className="flex-1" />
            <Button variant="outline" onClick={() => setEditing(null)}>Cancel</Button>
            <Button onClick={save} disabled={editing.name.trim().length < 3}><Save /> Save doctor</Button>
          </div>
        </EditorCard>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        {data.doctors.map((d, i) => (
          <article key={d.id} className={cn("flex gap-4 rounded-[1.6rem] bg-white p-5 shadow-soft ring-1 ring-pine-900/5",
            !d.available && "opacity-60")}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={d.img} alt="" className="h-20 w-20 shrink-0 rounded-2xl object-cover object-top" />
            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <h3 className="truncate font-serif text-lg font-semibold text-pine-950">{d.name}</h3>
                  <p className="truncate text-sm text-pine-600">{d.specialty} · {d.degree}</p>
                </div>
                <span className={cn("shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold",
                  d.available ? "bg-emerald-100 text-emerald-800" : "bg-pine-950/10 text-pine-950/60")}>
                  {d.available ? "Live" : "Hidden"}
                </span>
              </div>
              <p className="mt-1.5 text-[13px] text-pine-950/55">
                {d.timing} · Rs {d.fee.toLocaleString()} · ★ {Number(d.rating).toFixed(1)}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                <IconBtn title="Move up" onClick={() => update(x => { x.doctors = move(x.doctors, i, -1); return x; }, "Order updated")}>
                  <ArrowUp className="h-4 w-4" /></IconBtn>
                <IconBtn title="Move down" onClick={() => update(x => { x.doctors = move(x.doctors, i, 1); return x; }, "Order updated")}>
                  <ArrowDown className="h-4 w-4" /></IconBtn>
                <IconBtn title={d.available ? "Hide from website" : "Show on website"}
                  onClick={() => update(x => { x.doctors[i].available = !x.doctors[i].available; return x; })}>
                  {d.available ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}</IconBtn>
                <IconBtn title="Edit doctor" onClick={() => setEditing(structuredClone(d))}>
                  <Pencil className="h-4 w-4" /></IconBtn>
                <IconBtn title="Delete doctor" danger onClick={() => {
                  if (confirm(`Delete ${d.name}?`)) update(x => { x.doctors = x.doctors.filter(y => y.id !== d.id); return x; }, "Doctor deleted");
                }}><Trash2 className="h-4 w-4" /></IconBtn>
              </div>
            </div>
          </article>
        ))}
      </div>
      {data.doctors.length === 0 && <p className="text-sm text-pine-950/50">No doctors yet — add your first doctor above.</p>}
    </div>
  );
}

/* ---------- services ---------- */

function ServicesManager({ data, update }: { data: SiteData; update: Update }) {
  const [editing, setEditing] = useState<Service | null>(null);
  const blank: Service = {
    id: newId("service"), name: "", fee: 800, desc: "", img: "",
    icon: "Stethoscope", available: true,
  };
  const save = () => {
    if (!editing || editing.name.trim().length < 3) return;
    update(d => {
      const i = d.services.findIndex(x => x.id === editing.id);
      if (i >= 0) d.services[i] = editing; else d.services.push(editing);
      return d;
    }, "Service saved — website updated");
    setEditing(null);
  };
  return (
    <div className="space-y-6">
      <SectionHead title="Services" sub="Services, fees and photos shown on the website and in booking."
        action={<Button onClick={() => setEditing(blank)}><Plus /> Add service</Button>} />
      {editing && (
        <EditorCard title={data.services.some(s => s.id === editing.id) ? `Edit ${editing.name}` : "New service"}
          onClose={() => setEditing(null)}>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Service name *"><Input value={editing.name} placeholder="General Medicine"
              onChange={e => setEditing({ ...editing, name: e.target.value })} /></Field>
            <Field label="Fee (Rs, 0 = 24/7)"><Input type="number" min={0} value={editing.fee}
              onChange={e => setEditing({ ...editing, fee: Number(e.target.value) || 0 })} /></Field>
            <Field label="Icon">
              <Select value={editing.icon} onChange={e => setEditing({ ...editing, icon: e.target.value })}>
                {SERVICE_ICONS.map(name => <option key={name} value={name}>{name}</option>)}
              </Select>
            </Field>
            <Field label="Description" className="sm:col-span-2">
              <Textarea value={editing.desc} placeholder="What this service covers…"
                onChange={e => setEditing({ ...editing, desc: e.target.value })} />
            </Field>
            <Field label="Photo" className="sm:col-span-2">
              <PhotoField value={editing.img} onChange={v => setEditing({ ...editing, img: v })} />
            </Field>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Toggle on={editing.available} label="Available on website"
              onChange={v => setEditing({ ...editing, available: v })} />
            <span className="flex-1" />
            <Button variant="outline" onClick={() => setEditing(null)}>Cancel</Button>
            <Button onClick={save} disabled={editing.name.trim().length < 3}><Save /> Save service</Button>
          </div>
        </EditorCard>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        {data.services.map((s, i) => {
          const Icon = serviceIcons[s.icon] || Stethoscope;
          return (
            <article key={s.id} className={cn("rounded-[1.6rem] bg-white p-5 shadow-soft ring-1 ring-pine-900/5",
              !s.available && "opacity-60")}>
              <div className="flex items-start gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-pine-50 text-pine-700">
                  <Icon className="h-6 w-6" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-serif text-lg font-semibold text-pine-950">{s.name}</h3>
                    <span className={cn("shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold",
                      s.available ? "bg-emerald-100 text-emerald-800" : "bg-pine-950/10 text-pine-950/60")}>
                      {s.available ? "Live" : "Hidden"}
                    </span>
                  </div>
                  <p className="mt-0.5 line-clamp-2 text-sm text-pine-950/55">{s.desc}</p>
                  <p className="mt-1.5 font-serif font-semibold text-pine-800">
                    {s.fee ? `Rs ${s.fee.toLocaleString()}` : "Open 24/7"}
                  </p>
                </div>
              </div>
              <div className="mt-4 flex gap-1.5">
                <IconBtn title="Move up" onClick={() => update(x => { x.services = move(x.services, i, -1); return x; }, "Order updated")}>
                  <ArrowUp className="h-4 w-4" /></IconBtn>
                <IconBtn title="Move down" onClick={() => update(x => { x.services = move(x.services, i, 1); return x; }, "Order updated")}>
                  <ArrowDown className="h-4 w-4" /></IconBtn>
                <IconBtn title={s.available ? "Hide from website" : "Show on website"}
                  onClick={() => update(x => { x.services[i].available = !x.services[i].available; return x; })}>
                  {s.available ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}</IconBtn>
                <IconBtn title="Edit service" onClick={() => setEditing(structuredClone(s))}>
                  <Pencil className="h-4 w-4" /></IconBtn>
                <IconBtn title="Delete service" danger onClick={() => {
                  if (confirm(`Delete ${s.name}?`)) update(x => { x.services = x.services.filter(y => y.id !== s.id); return x; }, "Service deleted");
                }}><Trash2 className="h-4 w-4" /></IconBtn>
              </div>
            </article>
          );
        })}
      </div>
      {data.services.length === 0 && <p className="text-sm text-pine-950/50">No services yet — add your first service above.</p>}
    </div>
  );
}

/* ---------- appointments ---------- */

function AppointmentsManager({ rows, mode, loading, reload, setRows, notify }: {
  rows: Appointment[]; mode: "supabase" | "demo"; loading: boolean;
  reload: () => void; setRows: (r: Appointment[]) => void; notify: (m: string) => void;
}) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const filtered = rows.filter(a => {
    const q = query.trim().toLowerCase();
    const matchQ = !q || [a.patient_name, a.phone, a.doctor, a.service]
      .some(v => (v || "").toLowerCase().includes(q));
    const matchS = status === "all" || (a.status || "pending") === status;
    return matchQ && matchS;
  });

  async function changeStatus(a: Appointment, next: string) {
    if (!a.id) return;
    const r = await updateAppointmentStatus(a.id, next);
    setRows(rows.map(x => (x.id === a.id ? { ...x, status: next } : x)));
    notify(r.error ? `Status shown locally (database error: ${r.error})` : `Appointment ${next}`);
  }
  async function remove(a: Appointment) {
    if (!a.id || !confirm(`Delete appointment for ${a.patient_name}?`)) return;
    await deleteAppointment(a.id);
    setRows(rows.filter(x => x.id !== a.id));
    notify("Appointment deleted");
  }

  return (
    <div className="space-y-6">
      <SectionHead title="Appointments"
        sub={mode === "supabase" ? "Live from your Supabase database." : "Demo mode — requests saved on this device."}
        action={<Button variant="outline" onClick={reload} disabled={loading}>
          <RefreshCw className={loading ? "animate-spin" : ""} /> Refresh
        </Button>} />
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-pine-950/40" />
          <Input className="pl-11" placeholder="Search patient, phone, doctor or service…"
            value={query} onChange={e => setQuery(e.target.value)} />
        </div>
        <Select className="h-12 rounded-2xl sm:w-48" value={status} onChange={e => setStatus(e.target.value)}>
          <option value="all">All statuses</option>
          {STATUS.map(s => <option key={s} value={s}>{s[0].toUpperCase() + s.slice(1)}</option>)}
        </Select>
      </div>
      {filtered.length === 0 ? (
        <div className="rounded-[1.6rem] bg-white p-10 text-center shadow-soft ring-1 ring-pine-900/5">
          <CalendarCheck className="mx-auto h-10 w-10 text-pine-300" />
          <p className="mt-3 font-medium text-pine-950">No appointments found</p>
          <p className="mt-1 text-sm text-pine-950/55">
            {rows.length ? "Try a different search or filter." : "Bookings from the website will appear here."}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map(a => (
            <article key={a.id} className="rounded-[1.6rem] bg-white p-5 shadow-soft ring-1 ring-pine-900/5">
              <div className="flex flex-wrap items-start gap-x-4 gap-y-2">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-pine-50 font-serif font-semibold text-pine-800">
                  {a.patient_name.split(" ").map(w => w[0]).slice(0, 2).join("")}
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="font-serif text-lg font-semibold text-pine-950">{a.patient_name}</h3>
                  <p className="text-sm text-pine-950/60">{a.doctor} · {a.service}</p>
                  <p className="mt-0.5 flex flex-wrap gap-x-3 text-[13px] text-pine-950/50">
                    <span className="inline-flex items-center gap-1"><CalendarCheck className="h-3.5 w-3.5" />
                      {a.appointment_date} · {a.appointment_time}</span>
                    <span className="inline-flex items-center gap-1"><Phone className="h-3.5 w-3.5" />{a.phone}</span>
                  </p>
                  {a.message && <p className="mt-2 rounded-xl bg-mint-50 px-3.5 py-2.5 text-sm text-pine-950/70">“{a.message}”</p>}
                </div>
                <span className={cn("rounded-full px-3 py-1 text-xs font-bold capitalize",
                  statusStyle[a.status || "pending"])}>{a.status || "pending"}</span>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <Select className="h-10 w-44 rounded-xl" value={a.status || "pending"}
                  onChange={e => changeStatus(a, e.target.value)} aria-label="Change status">
                  {STATUS.map(s => <option key={s} value={s}>{s[0].toUpperCase() + s.slice(1)}</option>)}
                </Select>
                <a href={`https://wa.me/${a.phone.replace(/\D/g, "").replace(/^0/, "92")}?text=${encodeURIComponent(
                  `Assalam-o-Alaikum ${a.patient_name}, this is regarding your appointment with ${a.doctor} on ${a.appointment_date} at ${a.appointment_time}.`)}`}
                  target="_blank" rel="noreferrer">
                  <Button variant="whatsapp" size="sm" className="h-10"><MessageCircle /> WhatsApp patient</Button>
                </a>
                <span className="flex-1" />
                <IconBtn title="Delete appointment" danger onClick={() => remove(a)}>
                  <Trash2 className="h-4 w-4" /></IconBtn>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

/* ---------- reviews & faq ---------- */

function ReviewsManager({ data, update }: { data: SiteData; update: Update }) {
  const [editing, setEditing] = useState<Review | null>(null);
  const blank: Review = { id: newId("review"), name: "", area: "", text: "", stars: 5 };
  const save = () => {
    if (!editing || !editing.name.trim() || !editing.text.trim()) return;
    update(d => {
      const i = d.reviews.findIndex(x => x.id === editing.id);
      if (i >= 0) d.reviews[i] = editing; else d.reviews.push(editing);
      return d;
    }, "Review saved — website updated");
    setEditing(null);
  };
  return (
    <div className="space-y-6">
      <SectionHead title="Patient Reviews" sub="Reviews shown in the website slider."
        action={<Button onClick={() => setEditing(blank)}><Plus /> Add review</Button>} />
      {editing && (
        <EditorCard title="Review" onClose={() => setEditing(null)}>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Patient name *"><Input value={editing.name}
              onChange={e => setEditing({ ...editing, name: e.target.value })} /></Field>
            <Field label="Area"><Input value={editing.area} placeholder="Model Town"
              onChange={e => setEditing({ ...editing, area: e.target.value })} /></Field>
            <Field label="Stars">
              <Select value={editing.stars} onChange={e => setEditing({ ...editing, stars: Number(e.target.value) })}>
                {[5, 4, 3, 2, 1].map(n => <option key={n} value={n}>{"★".repeat(n)} ({n})</option>)}
              </Select>
            </Field>
            <Field label="Review text *" className="sm:col-span-2">
              <Textarea value={editing.text} onChange={e => setEditing({ ...editing, text: e.target.value })} />
            </Field>
          </div>
          <div className="mt-6 flex justify-end gap-2">
            <Button variant="outline" onClick={() => setEditing(null)}>Cancel</Button>
            <Button onClick={save} disabled={!editing.name.trim() || !editing.text.trim()}><Save /> Save review</Button>
          </div>
        </EditorCard>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        {data.reviews.map((r, i) => (
          <article key={r.id} className="rounded-[1.6rem] bg-white p-5 shadow-soft ring-1 ring-pine-900/5">
            <div className="flex gap-1">
              {Array.from({ length: r.stars }).map((_, s) => (
                <Star key={s} className="h-4 w-4 fill-gold-500 text-gold-500" />))}
            </div>
            <p className="mt-3 leading-relaxed text-pine-950/75">“{r.text}”</p>
            <p className="mt-3 text-sm"><b className="text-pine-950">{r.name}</b>
              <span className="text-pine-950/50"> · {r.area}</span></p>
            <div className="mt-4 flex gap-1.5">
              <IconBtn title="Move up" onClick={() => update(x => { x.reviews = move(x.reviews, i, -1); return x; }, "Order updated")}>
                <ArrowUp className="h-4 w-4" /></IconBtn>
              <IconBtn title="Move down" onClick={() => update(x => { x.reviews = move(x.reviews, i, 1); return x; }, "Order updated")}>
                <ArrowDown className="h-4 w-4" /></IconBtn>
              <IconBtn title="Edit review" onClick={() => setEditing(structuredClone(r))}>
                <Pencil className="h-4 w-4" /></IconBtn>
              <IconBtn title="Delete review" danger onClick={() => {
                if (confirm("Delete this review?")) update(x => { x.reviews = x.reviews.filter(y => y.id !== r.id); return x; }, "Review deleted");
              }}><Trash2 className="h-4 w-4" /></IconBtn>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function FaqsManager({ data, update }: { data: SiteData; update: Update }) {
  const [editing, setEditing] = useState<FaqItem | null>(null);
  const blank: FaqItem = { id: newId("faq"), q: "", a: "" };
  const save = () => {
    if (!editing || !editing.q.trim() || !editing.a.trim()) return;
    update(d => {
      const i = d.faqs.findIndex(x => x.id === editing.id);
      if (i >= 0) d.faqs[i] = editing; else d.faqs.push(editing);
      return d;
    }, "FAQ saved — website updated");
    setEditing(null);
  };
  return (
    <div className="space-y-6">
      <SectionHead title="FAQ" sub="Questions and answers shown on the website."
        action={<Button onClick={() => setEditing(blank)}><Plus /> Add question</Button>} />
      {editing && (
        <EditorCard title="Question" onClose={() => setEditing(null)}>
          <div className="grid gap-4">
            <Field label="Question *"><Input value={editing.q}
              onChange={e => setEditing({ ...editing, q: e.target.value })} /></Field>
            <Field label="Answer *"><Textarea value={editing.a}
              onChange={e => setEditing({ ...editing, a: e.target.value })} /></Field>
          </div>
          <div className="mt-6 flex justify-end gap-2">
            <Button variant="outline" onClick={() => setEditing(null)}>Cancel</Button>
            <Button onClick={save} disabled={!editing.q.trim() || !editing.a.trim()}><Save /> Save FAQ</Button>
          </div>
        </EditorCard>
      )}
      <div className="space-y-3">
        {data.faqs.map((f, i) => (
          <article key={f.id} className="rounded-[1.6rem] bg-white p-5 shadow-soft ring-1 ring-pine-900/5">
            <h3 className="font-serif text-lg font-semibold text-pine-950">{f.q}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-pine-950/60">{f.a}</p>
            <div className="mt-4 flex gap-1.5">
              <IconBtn title="Move up" onClick={() => update(x => { x.faqs = move(x.faqs, i, -1); return x; }, "Order updated")}>
                <ArrowUp className="h-4 w-4" /></IconBtn>
              <IconBtn title="Move down" onClick={() => update(x => { x.faqs = move(x.faqs, i, 1); return x; }, "Order updated")}>
                <ArrowDown className="h-4 w-4" /></IconBtn>
              <IconBtn title="Edit FAQ" onClick={() => setEditing(structuredClone(f))}>
                <Pencil className="h-4 w-4" /></IconBtn>
              <IconBtn title="Delete FAQ" danger onClick={() => {
                if (confirm("Delete this question?")) update(x => { x.faqs = x.faqs.filter(y => y.id !== f.id); return x; }, "FAQ deleted");
              }}><Trash2 className="h-4 w-4" /></IconBtn>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

/* ---------- website settings ---------- */

function SettingsManager({ data, update, notify }: { data: SiteData; update: Update; notify: (m: string) => void }) {
  const [draft, setDraft] = useState(data.settings);
  const importRef = useRef<HTMLInputElement>(null);
  useEffect(() => { setDraft(data.settings); }, [data.settings]);
  const set = (k: keyof typeof draft) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setDraft({ ...draft, [k]: e.target.value });

  function exportJson() {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "shifacare-website-data.json";
    a.click();
    URL.revokeObjectURL(a.href);
    notify("Website data exported as JSON");
  }
  async function importJson(file: File) {
    try {
      const parsed = normalizeSiteData(JSON.parse(await file.text()));
      if (!parsed) throw new Error("bad file");
      saveSiteData(parsed);
      notify("Website data imported — site updated");
    } catch {
      notify("Import failed — please choose a valid exported JSON file");
    }
  }

  return (
    <div className="space-y-6">
      <SectionHead title="Website Settings" sub="Clinic name, contact details and homepage text." />
      <div className="rounded-[1.6rem] bg-white p-6 shadow-soft ring-1 ring-pine-900/5 sm:p-7">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Clinic name"><Input value={draft.clinicName} onChange={set("clinicName")} /></Field>
          <Field label="Tagline"><Input value={draft.tagline} onChange={set("tagline")} /></Field>
          <Field label="Homepage headline" className="sm:col-span-2">
            <Input value={draft.heroHeadline} onChange={set("heroHeadline")} /></Field>
          <Field label="Homepage subtext" className="sm:col-span-2">
            <Textarea value={draft.heroSubtext} onChange={set("heroSubtext")} /></Field>
          <Field label="Phone (display)"><Input value={draft.phone} onChange={set("phone")} /></Field>
          <Field label="WhatsApp number (with country code)">
            <Input value={draft.whatsapp} placeholder="923329247214" onChange={set("whatsapp")} /></Field>
          <Field label="Email"><Input value={draft.email} onChange={set("email")} /></Field>
          <Field label="Clinic timings"><Input value={draft.timings} onChange={set("timings")} /></Field>
          <Field label="Emergency text"><Input value={draft.emergencyText} onChange={set("emergencyText")} /></Field>
          <Field label="Address"><Input value={draft.address} onChange={set("address")} /></Field>
        </div>
        <div className="mt-6 flex justify-end">
          <Button onClick={() => update(d => { d.settings = draft; return d; }, "Settings saved — website updated")}>
            <Save /> Save settings
          </Button>
        </div>
      </div>

      <div className="rounded-[1.6rem] bg-white p-6 shadow-soft ring-1 ring-pine-900/5 sm:p-7">
        <h3 className="flex items-center gap-2 font-serif text-xl font-semibold text-pine-950">
          <Database className="h-5 w-5 text-pine-600" /> Backup & publish data
        </h3>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-pine-950/60">
          Until Supabase is connected, your edits live in <b>this browser only</b>.
          Export the JSON to back it up, move it to another device, or send it to your
          developer to publish for all visitors. Import restores an exported file.
          {hasLocalOverrides() ? " You currently have local edits saved." : " No local edits yet — website is showing default content."}
        </p>
        <div className="mt-5 flex flex-wrap gap-2.5">
          <Button variant="outline" onClick={exportJson}><Download /> Export JSON</Button>
          <Button variant="outline" onClick={() => importRef.current?.click()}><Upload /> Import JSON</Button>
          <input ref={importRef} type="file" accept="application/json,.json" className="hidden"
            onChange={e => { const f = e.target.files?.[0]; if (f) importJson(f); e.target.value = ""; }} />
          <Button variant="outline" className="text-red-600 hover:bg-red-50"
            onClick={() => {
              if (confirm("Reset the whole website to default content? Your local edits will be removed.")) {
                resetSiteData();
                notify("Website reset to defaults");
              }
            }}>
            <RotateCcw /> Reset to defaults
          </Button>
        </div>
        <div className="mt-6 flex gap-3 rounded-2xl bg-mint-50 p-4 ring-1 ring-pine-900/5">
          <Users className="mt-0.5 h-5 w-5 shrink-0 text-pine-600" />
          <p className="text-sm leading-relaxed text-pine-950/65">
            <b>Next step (later):</b> connect Supabase so appointments and website
            content are stored in a real database for every visitor, and protect
            this panel with Supabase Auth instead of the demo password.
          </p>
        </div>
      </div>
    </div>
  );
}
