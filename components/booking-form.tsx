"use client";
import { useEffect, useState } from "react";
import { CalendarCheck, CheckCircle2, Loader2, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { timeSlots } from "@/lib/data";
import { useSiteData } from "@/lib/store";
import { saveAppointment, isSupabaseConfigured } from "@/lib/supabase";

export function BookingForm() {
  const data = useSiteData();
  const doctors = data.doctors.filter(d => d.available);
  const services = data.services.filter(s => s.available);
  const today = new Date().toISOString().slice(0, 10);
  const [form, setForm] = useState({ name: "", phone: "", doctor: "", service: "", date: today, time: timeSlots[0], message: "" });
  useEffect(() => {
    setForm(f => ({
      ...f,
      doctor: doctors.some(d => d.name === f.doctor) ? f.doctor : (doctors[0]?.name || ""),
      service: services.some(s => s.name === f.service) ? f.service : (services[0]?.name || ""),
    }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data]);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [done, setDone] = useState(false);
  const [mode, setMode] = useState<"supabase" | "demo">("demo");

  // Doctor/service cards dispatch this event to preselect
  useEffect(() => {
    const on = (e: Event) => {
      const d = (e as CustomEvent).detail || {};
      setForm(f => ({ ...f, ...(d.doctor ? { doctor: d.doctor } : {}), ...(d.service ? { service: d.service } : {}), ...(d.date ? { date: d.date } : {}) }));
    };
    window.addEventListener("shifacare:book", on);
    return () => window.removeEventListener("shifacare:book", on);
  }, []);

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (form.name.trim().length < 3) return setError("Please enter the patient name.");
    if (!/^[0-9+\- ]{10,15}$/.test(form.phone.trim())) return setError("Please enter a valid mobile number, e.g. 03xx-xxxxxxx.");
    if (!form.date) return setError("Please choose a date.");
    setSaving(true);
    const result = await saveAppointment({
      patient_name: form.name.trim(), phone: form.phone.trim(), doctor: form.doctor,
      service: form.service, appointment_date: form.date, appointment_time: form.time,
      message: form.message.trim(),
    });
    setSaving(false);
    setMode(result.mode);
    setDone(true);
  }

  const waText = encodeURIComponent(
    `Assalam-o-Alaikum, I want to book an appointment.\nName: ${form.name}\nPhone: ${form.phone}\nDoctor: ${form.doctor}\nService: ${form.service}\nDate: ${form.date}\nTime: ${form.time}${form.message ? `\nNote: ${form.message}` : ""}`
  );

  return (
    <>
      <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="name">Patient name *</Label>
          <Input id="name" placeholder="e.g. Muhammad Ali" value={form.name} onChange={set("name")} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="phone">Mobile number *</Label>
          <Input id="phone" inputMode="tel" placeholder="03xx-xxxxxxx" value={form.phone} onChange={set("phone")} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="doctor">Doctor</Label>
          <Select id="doctor" value={form.doctor} onChange={set("doctor")}>
            {doctors.map(d => <option key={d.id} value={d.name}>{d.name} — {d.specialty}</option>)}
          </Select>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="service">Service</Label>
          <Select id="service" value={form.service} onChange={set("service")}>
            {services.map(s => <option key={s.id} value={s.name}>{s.name}{s.fee ? ` — Rs ${s.fee.toLocaleString()}` : ""}</option>)}
          </Select>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="date">Date *</Label>
          <Input id="date" type="date" min={today} value={form.date} onChange={set("date")} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="time">Time</Label>
          <Select id="time" value={form.time} onChange={set("time")}>
            {timeSlots.map(t => <option key={t}>{t}</option>)}
          </Select>
        </div>
        <div className="space-y-1.5 sm:col-span-2">
          <Label htmlFor="message">Note (optional)</Label>
          <Textarea id="message" placeholder="Briefly describe the problem…" value={form.message} onChange={set("message")} />
        </div>
        {error && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700 sm:col-span-2">{error}</p>}
        <Button type="submit" size="lg" disabled={saving} className="h-12 shadow-glow sm:col-span-2">
          {saving ? <Loader2 className="animate-spin" /> : <CalendarCheck />}
          {saving ? "Booking…" : "Request Appointment"}
        </Button>
        <p className="text-center text-xs text-muted-foreground sm:col-span-2">
          {isSupabaseConfigured
            ? "Your request is saved securely and the clinic confirms on your mobile."
            : "Demo mode: your request is saved on this device and can be sent to the clinic on WhatsApp."}
        </p>
      </form>

      <Dialog open={done} onOpenChange={setDone}>
        <div className="text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-emerald-100 text-emerald-700">
            <CheckCircle2 className="h-7 w-7" />
          </span>
          <DialogTitle className="mt-4">Appointment requested</DialogTitle>
          <DialogDescription className="mt-2">
            {form.name}, your request for {form.doctor} on {form.date} at {form.time} has been
            {mode === "supabase" ? " saved. The clinic will confirm shortly." : " saved on this device (demo mode)."}
            {" "}Tap below to also send it to the clinic on WhatsApp for instant confirmation.
          </DialogDescription>
          <div className="mt-6 grid gap-2">
            <Button variant="whatsapp" size="lg" onClick={() => window.open(`https://wa.me/${data.settings.whatsapp.replace(/\D/g, "")}?text=${waText}`, "_blank")}>
              <MessageCircle /> Send on WhatsApp
            </Button>
            <Button variant="outline" onClick={() => setDone(false)}>Done</Button>
          </div>
        </div>
      </Dialog>
    </>
  );
}
