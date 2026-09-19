# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

React 19 + TypeScript + Vite. Tailwind CSS v3 for styling. Supabase (PostgreSQL) for registrations and admin data. `motion` (Framer Motion v12) for animations. Deployed on Vercel.

## Users

Families and mixed-age groups in India who want to attend a traditional festive Garba and Dandiya event during Navratri. Primary jobs: discover the event, understand the offerings, select and register for a pass, and receive a confirmation they can present at the gate.

Secondary user: Event organizers / admins who manage registrations, verify cash payments, and check attendees in/out on the night via the `/admin` dashboard.

## Product Purpose

GarbaVerse is a Navratri Garba & Dandiya festival with an online pass-registration landing site. The site's primary job is to convert visitors into registered attendees: presenting event details, pass tiers, schedule, gallery, and venue, and driving them to register. The admin panel handles the operational side — payment verification and gate check-in.

Organized under the **GarbaFest** brand. The event name is **GarbaVerse 2026**; organizer branding will be finalized later.

## Positioning

A premium, festive, mobile-first Navratri event site that combines cultural authenticity (mandalas, saffron/rani palette, Cinzel typography) with modern UX — making it visually distinct from generic event-ticketing pages.

## Operating Context

- Attendees browse on mobile, often on low-bandwidth connections during the festive season.
- Pass payment is **cash-at-desk only** (no online gateway): visitors register online and receive a unique Cash Token; they pay at the event registration desk to receive a physical Garba ID Pass.
- Admins operate the `/admin` page on tablets or laptops at the event venue to verify cash tokens, confirm payment, and scan/check-in attendees.

## Capabilities and Constraints

- **Pass tiers (confirmed):** Solo Dancer Pass (₹199 · 1 person), Dandiya Couple Pass (₹349 · 2 people), Group Raas Pass (₹799 · up to 5 people).
- **No online payment gateway** — cash-at-desk model only. This is a deliberate constraint.
- **Backend:** Supabase (Postgres + realtime). Environment variables `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` required; falls back to graceful warnings when unconfigured.
- **Event date / venue:** Both are **placeholder values** — October 2, 2026 and "City Centre Grounds" are not confirmed. Do not treat as finalized until updated.
- **Capacity:** ~500 attendees total.
- **Student discounts** exist at the physical registration desk; not handled online.
- **Passes are non-transferable** and linked to the registrant's name and contact.

## Brand Commitments

- **Event name:** GarbaVerse 2026
- **Organizer name:** GarbaFest (interim — will be updated later; do **not** use "Doonverse" anywhere)
- **Tagline:** Dance • Celebrate • Shine
- **Color palette (locked):** Saffron `#FF7A00`, Rani Pink `#E11D48`, Teal `#0E7490`, Gold `#F59E0B`, Dark `#060B18`
- **Visual identity (locked):** Mandala motifs, dark deep-blue backgrounds, saffron/gold gradients, Cinzel (display) + Inter (body) + Space Grotesk (mono) fonts
- **Tone:** Festive, warm, celebratory, culturally authentic — not generic or corporate

## Evidence on Hand

- No confirmed real photography assets yet; gallery uses Unsplash placeholder images.
- No confirmed testimonials or press coverage.
- No confirmed real venue name, address, or capacity beyond placeholder.

## Product Principles

1. **Conversion first.** Every page section exists to move visitors toward registering for a pass. CTA hierarchy is always Pass → Register → Contact.
2. **Cultural authenticity above generic patterns.** Design decisions must honor Navratri's festive visual vocabulary rather than defaulting to category-standard event-page templates.
3. **Operationally honest.** The cash-at-desk flow must always be clearly communicated — never suggest or imply online payment where none exists.
4. **Mobile-first, fast.** Attendees are on mobile in a festive context; animations and layouts must be light and performant on mid-range Android devices.
5. **Admin reliability.** The `/admin` page is a live operational tool — it must be robust, scannable, and work under venue conditions (bright sunlight, gloves, distraction).
