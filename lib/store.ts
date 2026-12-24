"use client";
import { useEffect, useState } from "react";
import {
  doctors as defaultDoctors,
  services as defaultServices,
  testimonials as defaultTestimonials,
  faqs as defaultFaqs,
  WHATSAPP,
} from "@/lib/data";

/**
 * Managed site data.
 *
 * Today (Supabase not connected yet) admin edits are stored as an override
 * in this browser's localStorage and the public site reads them from there,
 * so changes appear instantly on the same device. Use Export / Import JSON
 * in Admin → Website Settings to move or publish the data.
 *
 * Later, when Supabase is connected, replace load/save below with Supabase
 * table reads/writes — the SiteData shape is already database-friendly
 * (every record has a stable id).
 */

export type Doctor = {
  id: string;
  name: string;
  specialty: string;
  degree: string;
  experience: string;
  timing: string;
  rating: number;
  nextSlot: string;
  fee: number;
  img: string;
  available: boolean;
};

export type Service = {
  id: string;
  name: string;
  fee: number;
  desc: string;
  img: string;
  icon: string;
  available: boolean;
};

export type Review = {
  id: string;
  name: string;
  area: string;
  text: string;
  stars: number;
};

export type FaqItem = { id: string; q: string; a: string };

export type SiteSettings = {
  clinicName: string;
  tagline: string;
  heroHeadline: string;
  heroSubtext: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  timings: string;
  emergencyText: string;
};

export type SiteData = {
  version: 1;
  settings: SiteSettings;
  doctors: Doctor[];
  services: Service[];
  reviews: Review[];
  faqs: FaqItem[];
};

export const SERVICE_ICONS = [
  "Stethoscope", "Sparkles", "Baby", "HeartPulse", "FlaskConical", "Siren",
  "Activity", "ShieldCheck", "Syringe", "ScanLine", "Pill", "Eye",
  "Bone", "Brain", "Ear", "Thermometer",
] as const;

const slug = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "item";

export const defaultSiteData: SiteData = {
  version: 1,
  settings: {
    clinicName: "ShifaCare Clinic",
    tagline: "Complete care for the whole family",
    heroHeadline: "Good health begins with a doctor who listens.",
    heroSubtext:
      "Complete care for the whole family — experienced specialists, honest fees told upfront, and appointments confirmed on your mobile in minutes.",
    phone: "0332 9247214",
    whatsapp: WHATSAPP,
    email: "care@shifacare.example",
    address: "Main Boulevard, Model Town, Pakistan (demo address)",
    timings: "Mon–Sat · 9 AM – 10 PM",
    emergencyText: "Emergency open 24 hours, 7 days",
  },
  doctors: defaultDoctors.map((d) => ({ ...d, id: slug(d.name), available: true })),
  services: defaultServices.map((s) => ({ ...s, id: slug(s.name), available: true })),
  reviews: defaultTestimonials.map((t, i) => ({ ...t, id: `review-${i + 1}` })),
  faqs: defaultFaqs.map((f, i) => ({ ...f, id: `faq-${i + 1}` })),
};

export const SITE_DATA_KEY = "shifacare-site-data-v1";
const EVENT = "shifacare:site-data";

export function newId(prefix: string) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

/** Validate + merge unknown JSON (localStorage / imported file) over defaults. */
export function normalizeSiteData(raw: unknown): SiteData | null {
  if (!isRecord(raw)) return null;
  const d = defaultSiteData;
  const settings = isRecord(raw.settings)
    ? { ...d.settings, ...Object.fromEntries(
        Object.entries(raw.settings).filter(([, v]) => typeof v === "string")) }
    : d.settings;
  const list = <T,>(v: unknown, fallback: T[]): T[] =>
    Array.isArray(v) && v.every(isRecord) ? (v as T[]) : fallback;
  return {
    version: 1,
    settings: settings as SiteSettings,
    doctors: list<Doctor>(raw.doctors, d.doctors).map((x) => ({
      ...x, id: x.id || slug(x.name || "doctor"),
      fee: Number(x.fee) || 0, rating: Number(x.rating) || 5,
      available: x.available !== false,
    })),
    services: list<Service>(raw.services, d.services).map((x) => ({
      ...x, id: x.id || slug(x.name || "service"),
      fee: Number(x.fee) || 0, available: x.available !== false,
      icon: x.icon || "Stethoscope",
    })),
    reviews: list<Review>(raw.reviews, d.reviews).map((x) => ({
      ...x, id: x.id || newId("review"), stars: Math.min(5, Math.max(1, Number(x.stars) || 5)),
    })),
    faqs: list<FaqItem>(raw.faqs, d.faqs).map((x) => ({ ...x, id: x.id || newId("faq") })),
  };
}

export function loadSiteData(): SiteData {
  try {
    const raw = localStorage.getItem(SITE_DATA_KEY);
    if (!raw) return defaultSiteData;
    return normalizeSiteData(JSON.parse(raw)) ?? defaultSiteData;
  } catch {
    return defaultSiteData;
  }
}

export function saveSiteData(data: SiteData) {
  try {
    localStorage.setItem(SITE_DATA_KEY, JSON.stringify(data));
    window.dispatchEvent(new CustomEvent(EVENT));
  } catch {
    /* storage full / unavailable — admin UI surfaces export as backup */
  }
}

export function resetSiteData() {
  try {
    localStorage.removeItem(SITE_DATA_KEY);
    window.dispatchEvent(new CustomEvent(EVENT));
  } catch { /* ignore */ }
}

export function hasLocalOverrides(): boolean {
  try { return Boolean(localStorage.getItem(SITE_DATA_KEY)); } catch { return false; }
}

/**
 * Public-site hook. Starts from defaults (matches the static HTML, so no
 * hydration mismatch), then swaps in admin-managed data after mount and
 * stays in sync with admin edits / other tabs.
 */
export function useSiteData(): SiteData {
  const [data, setData] = useState<SiteData>(defaultSiteData);
  useEffect(() => {
    const refresh = () => setData(loadSiteData());
    refresh();
    window.addEventListener(EVENT, refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener(EVENT, refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);
  return data;
}
