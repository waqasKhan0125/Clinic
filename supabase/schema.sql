-- ShifaCare Clinic — Supabase schema
-- Run this in Supabase Dashboard -> SQL Editor -> New query -> Run

create table if not exists public.appointments (
  id uuid primary key default gen_random_uuid(),
  patient_name text not null,
  phone text not null,
  doctor text not null,
  service text not null,
  appointment_date date not null,
  appointment_time text not null,
  message text default '',
  status text not null default 'pending',
  created_at timestamptz not null default now()
);

alter table public.appointments enable row level security;

-- Patients (anonymous website visitors) can CREATE a booking...
drop policy if exists "anyone can book" on public.appointments;
create policy "anyone can book"
  on public.appointments for insert
  to anon, authenticated
  with check (true);

-- ...and the demo admin can read bookings with the anon key.
-- IMPORTANT for a real client: replace this with Supabase Auth so only
-- the clinic's logged-in account can read patient data:
--   create policy "clinic can read" on public.appointments
--     for select to authenticated using (true);
drop policy if exists "demo admin can read" on public.appointments;
create policy "demo admin can read"
  on public.appointments for select
  to anon, authenticated
  using (true);

create index if not exists appointments_created_idx
  on public.appointments (created_at desc);
