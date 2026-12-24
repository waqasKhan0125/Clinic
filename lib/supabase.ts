import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export type Appointment = {
  id?: string;
  patient_name: string;
  phone: string;
  doctor: string;
  service: string;
  appointment_date: string;
  appointment_time: string;
  message?: string;
  status?: string;
  created_at?: string;
};

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(url && anonKey && !url.includes("your-project"));

let client: SupabaseClient | null = null;
export function getSupabase(): SupabaseClient | null {
  if (!isSupabaseConfigured) return null;
  if (!client) client = createClient(url!, anonKey!);
  return client;
}

const LS_KEY = "shifacare-appointments";

export async function saveAppointment(a: Appointment): Promise<{ mode: "supabase" | "demo"; error?: string }> {
  const supabase = getSupabase();
  if (supabase) {
    const { error } = await supabase.from("appointments").insert([a]);
    if (!error) return { mode: "supabase" };
    // fall through to demo storage so the patient request is never lost
    saveLocal(a);
    return { mode: "demo", error: error.message };
  }
  saveLocal(a);
  return { mode: "demo" };
}

function saveLocal(a: Appointment) {
  try {
    const list = loadLocal();
    list.unshift({ ...a, id: crypto.randomUUID(), status: "pending", created_at: new Date().toISOString() });
    localStorage.setItem(LS_KEY, JSON.stringify(list));
  } catch { /* storage unavailable */ }
}

export function loadLocal(): Appointment[] {
  try { return JSON.parse(localStorage.getItem(LS_KEY) || "[]"); } catch { return []; }
}

export async function fetchAppointments(): Promise<{ mode: "supabase" | "demo"; data: Appointment[]; error?: string }> {
  const supabase = getSupabase();
  if (supabase) {
    const { data, error } = await supabase.from("appointments").select("*").order("created_at", { ascending: false }).limit(200);
    if (!error) return { mode: "supabase", data: data ?? [] };
    return { mode: "demo", data: loadLocal(), error: error.message };
  }
  return { mode: "demo", data: loadLocal() };
}

export function saveLocalList(list: Appointment[]) {
  try { localStorage.setItem(LS_KEY, JSON.stringify(list)); } catch { /* ignore */ }
}

/** Admin: change appointment status (Supabase when connected, else local). */
export async function updateAppointmentStatus(
  id: string, status: string,
): Promise<{ mode: "supabase" | "demo"; error?: string }> {
  const supabase = getSupabase();
  if (supabase) {
    const { error } = await supabase.from("appointments").update({ status }).eq("id", id);
    if (!error) return { mode: "supabase" };
    return { mode: "demo", error: error.message };
  }
  saveLocalList(loadLocal().map(a => (a.id === id ? { ...a, status } : a)));
  return { mode: "demo" };
}

/** Admin: delete an appointment (Supabase when connected, else local). */
export async function deleteAppointment(
  id: string,
): Promise<{ mode: "supabase" | "demo"; error?: string }> {
  const supabase = getSupabase();
  if (supabase) {
    const { error } = await supabase.from("appointments").delete().eq("id", id);
    if (!error) return { mode: "supabase" };
    return { mode: "demo", error: error.message };
  }
  saveLocalList(loadLocal().filter(a => a.id !== id));
  return { mode: "demo" };
}
