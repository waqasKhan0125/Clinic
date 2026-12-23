"use client";
import { useEffect, useState } from "react";
import { Lock, RefreshCw, CalendarCheck, Database, Smartphone, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { fetchAppointments, isSupabaseConfigured, type Appointment } from "@/lib/supabase";

/**
 * Demo admin panel.
 * Password below is only a demo gate — for a real client, protect this page
 * with Supabase Auth and Row Level Security (see supabase/schema.sql).
 */
const DEMO_PASSWORD = "clinic123";

export default function AdminPage() {
  const [unlocked, setUnlocked] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [rows, setRows] = useState<Appointment[]>([]);
  const [mode, setMode] = useState<"supabase" | "demo">("demo");
  const [loading, setLoading] = useState(false);

  async function load() {
    setLoading(true);
    const r = await fetchAppointments();
    setRows(r.data); setMode(r.mode); setLoading(false);
  }
  useEffect(() => { if (unlocked) load(); }, [unlocked]);

  function clearDemo() {
    localStorage.removeItem("shifacare-appointments");
    setRows([]);
  }

  if (!unlocked) {
    return (
      <section className="mx-auto flex max-w-md flex-col items-center px-4 py-20">
        <span className="grid h-14 w-14 place-items-center rounded-2xl bg-teal2-50 text-teal2-700"><Lock className="h-7 w-7" /></span>
        <h1 className="mt-5 font-serif text-3xl font-bold text-teal2-900">Clinic Admin</h1>
        <p className="mt-2 text-center text-sm text-muted-foreground">
          Enter the admin password to view appointment requests.
          <span className="mt-1 block text-xs">(Demo password: <b>clinic123</b> — change before giving to a client.)</span>
        </p>
        <form className="mt-6 w-full space-y-3" onSubmit={e => {
          e.preventDefault();
          if (password === DEMO_PASSWORD) { setUnlocked(true); setError(""); }
          else setError("Wrong password. Try again.");
        }}>
          <Input type="password" placeholder="Admin password" value={password} onChange={e => setPassword(e.target.value)} />
          {error && <p className="rounded-xl bg-red-50 px-4 py-2.5 text-sm font-medium text-red-700">{error}</p>}
          <Button type="submit" variant="gold" size="lg" className="w-full">Open Dashboard</Button>
        </form>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-bold text-teal2-900">Appointments</h1>
          <p className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
            {mode === "supabase"
              ? <><Database className="h-4 w-4 text-teal2-600" /> Live from Supabase database</>
              : <><Smartphone className="h-4 w-4 text-gold-600" /> Demo mode — saved on this device only. Connect Supabase to receive real bookings.</>}
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={load} disabled={loading}>
            <RefreshCw className={loading ? "animate-spin" : ""} /> Refresh
          </Button>
          {mode === "demo" && rows.length > 0 && (
            <Button variant="outline" onClick={clearDemo}><Trash2 /> Clear demo data</Button>
          )}
        </div>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {[[CalendarCheck, rows.length, "Total requests"],
          [ClockIcon, rows.filter(r => r.appointment_date === new Date().toISOString().slice(0, 10)).length, "Booked for today"],
          [Database, isSupabaseConfigured ? "Connected" : "Demo mode", "Database status"]].map(([Icon, v, l]: any) => (
          <Card key={l}><CardContent className="flex items-center gap-4 p-5">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-teal2-50 text-teal2-700"><Icon className="h-5 w-5" /></span>
            <span><b className="block font-serif text-2xl text-teal2-900">{v}</b><span className="text-xs text-muted-foreground">{l}</span></span>
          </CardContent></Card>
        ))}
      </div>

      {rows.length === 0 ? (
        <Card className="mt-8"><CardContent className="py-14 text-center">
          <CalendarCheck className="mx-auto h-10 w-10 text-teal2-600/40" />
          <p className="mt-3 font-semibold text-teal2-900">No appointments yet</p>
          <p className="mt-1 text-sm text-muted-foreground">New booking requests will appear here instantly.</p>
        </CardContent></Card>
      ) : (
        <div className="mt-8 overflow-x-auto rounded-3xl border bg-white shadow-sm">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="bg-teal2-50 text-teal2-900">
              <tr>{["Patient","Phone","Doctor","Service","Date","Time","Status"].map(h => <th key={h} className="px-5 py-3.5 font-semibold">{h}</th>)}</tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={r.id || i} className="border-t transition hover:bg-teal2-50/50">
                  <td className="px-5 py-3.5 font-medium">{r.patient_name}{r.message && <span className="block max-w-[220px] truncate text-xs font-normal text-muted-foreground">{r.message}</span>}</td>
                  <td className="px-5 py-3.5"><a className="text-teal2-700 hover:underline" href={`https://wa.me/${r.phone.replace(/[^0-9]/g, "").replace(/^0/, "92")}`} target="_blank" rel="noreferrer">{r.phone}</a></td>
                  <td className="px-5 py-3.5">{r.doctor}</td>
                  <td className="px-5 py-3.5">{r.service}</td>
                  <td className="px-5 py-3.5">{r.appointment_date}</td>
                  <td className="px-5 py-3.5">{r.appointment_time}</td>
                  <td className="px-5 py-3.5"><Badge variant="gold">{r.status || "pending"}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

function ClockIcon(props: any) {
  return <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>;
}
