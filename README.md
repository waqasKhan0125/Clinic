# ShifaCare Clinic — Demo Website

A premium, mobile-responsive clinic/doctor website **demo template** built for freelancing client pitches by **Waqas Mahsood**.

> **This is a demo.** "ShifaCare Clinic", the doctor names, fees, timings, address and patient testimonials are sample content. Everything can be customized with a real client's clinic name, doctors, photos, fees, timings and location.

## Features

- Sticky glass header with mobile hamburger menu
- Hero section with trust stats (animated counters), floating info cards and doctor photo
- Services grid — General Medicine, Dental, Child Care, Gynecology, Lab Tests, Emergency — with fees in Rs
- Doctor cards with photos, specialties, timings, ratings and per-doctor booking
- **WhatsApp appointment booking form** — name, phone, doctor/service, date (today onwards), time slot and message; opens WhatsApp with a pre-filled, formatted appointment request
- Timings & fees table, "Why choose us" section
- Patient testimonials slider (sample reviews for demo)
- Health tips cards and FAQ accordion
- Contact cards, stylized map placeholder with "Get Directions" button
- Floating WhatsApp button, back-to-top, scroll-reveal animations
- SEO meta + Open Graph tags, inline SVG favicon
- Clean white / teal-emerald design with subtle gold accents, Fraunces + Inter typography
- Fully responsive — designed mobile-first for patients booking from their phones

## Tech

- Single self-contained `index.html` (HTML + CSS + vanilla JavaScript)
- Google Fonts (Fraunces, Inter)
- Stock photos from Unsplash
- No build step, no dependencies — works on any static hosting

## Deploy on GitHub Pages

1. Create a repository (e.g. `clinic-website-demo`) on GitHub.
2. Push `index.html` and this `README.md` to the `main` branch.
3. Go to **Settings → Pages → Deploy from a branch → `main` → `/ (root)` → Save**.
4. The site goes live at `https://<username>.github.io/clinic-website-demo/`.

## Customizing for a Real Client

- **Clinic name/logo:** search and replace `ShifaCare` in `index.html`.
- **WhatsApp number:** change `WHATSAPP` in the script (and the `wa.me/` / `tel:` links) to the client's number.
- **Doctors:** replace names, specialties, timings and photo URLs in the Doctors section and the booking form dropdown.
- **Fees & timings:** edit the Services cards and the Timings & Fees table.
- **Address/map:** replace the demo address; optionally swap the styled map card for a Google Maps embed of the real location.
- **Testimonials:** replace sample reviews with real patient feedback (with permission).
- **Colors:** adjust the CSS variables at the top of the `<style>` block (`--teal`, `--gold`, etc.).

## Notes

- Booking requests currently open in WhatsApp (demo number). For a production clinic, the same form can later connect to a backend/admin panel for token management and reminders.
- Remove the "DEMO WEBSITE" ribbon and demo notes before delivering to a paying client.
