# ShifaCare Clinic — Next.js + Supabase

A premium clinic website with online appointment booking, built with the modern
full-stack tools professional teams use:

| Layer | Technology |
|---|---|
| Framework | **Next.js** (App Router) + **React** + **TypeScript** |
| Styling | **Tailwind CSS** |
| UI components | **shadcn/ui**-style components (`components/ui/`) |
| Animation | **Framer Motion** |
| Icons | **Lucide React** |
| Database | **Supabase** (PostgreSQL) |
| Hosting | **Vercel** |

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000 — the site works immediately in **demo mode**
(appointments are saved in the browser and can be sent on WhatsApp).

## Connect Supabase (real bookings) — 5 minutes, free

1. Go to https://supabase.com and create a free account + new project.
2. In the project, open **SQL Editor**, paste everything from
   `supabase/schema.sql`, and click **Run**. This creates the
   `appointments` table.
3. Open **Project Settings → API** and copy:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public key** → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Create a file named `.env.local` (copy `.env.example`) and paste the values.
5. Restart `npm run dev`. Bookings now save to Supabase, and the admin page
   (`/admin`) shows them live from the database.

## Deploy on Vercel — free

1. Push this folder to a GitHub repository.
2. Go to https://vercel.com → **Add New → Project** → import the repo.
3. In **Environment Variables**, add the two Supabase values above
   (and optionally `NEXT_PUBLIC_WHATSAPP_NUMBER`).
4. Click **Deploy**. Every future GitHub push redeploys automatically.

## Admin panel

- URL: `/admin`
- Demo password: `clinic123` (change `DEMO_PASSWORD` in `app/admin/page.tsx`)
- For a real client, protect it properly with **Supabase Auth** and tighten
  the Row Level Security policy — instructions are inside `supabase/schema.sql`.

## Customise for a client

- Clinic name, doctors, services, fees, testimonials, FAQ: `lib/data.ts`
- Colours: `tailwind.config.ts` (`teal2`, `gold`) and `app/globals.css`
- WhatsApp number: `NEXT_PUBLIC_WHATSAPP_NUMBER` env var
- Photos: replace the Unsplash URLs in `lib/data.ts` / `components/hero.tsx`

Demo website by **Waqas Mahsood** — Software Engineer, Pakistan.
