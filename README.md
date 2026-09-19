# 🎉 Garba Verse 2026 — The Grandest Garba & Dandiya Night

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

> **Dance • Celebrate • Shine.** The official event website for GarbaVerse 2026 — a premium Navratri Garba & Dandiya Night experience on **Friday, October 2, 2026** at Main Festival Grounds, City Centre.

---

## ✨ Features

- 🎟️ **Digital Pass System** — Flip-card interactive entry passes with QR codes
- 🗂️ **Admin Desk Portal** — Search, manage, and check-in attendees in real-time
- 🖼️ **Gallery** — Filterable photo grid from past GarbaVerse events
- 📅 **Event Schedule** — Animated timeline of the night's program
- ❓ **FAQ Section** — Accordion-style answers to common questions
- 🎨 **Premium UI** — Glassmorphism, gradient animations, micro-interactions
- 📱 **Fully Responsive** — Mobile-first design with wide-screen (1920px+) support
- 🎭 **Rangoli Film Strip Separators** — Festive animated section dividers

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 19 + TypeScript |
| Build Tool | Vite 6 |
| Styling | Tailwind CSS v4 |
| Animations | Framer Motion (motion/react) |
| Icons | Lucide React |
| Routing | React Router v7 |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm 9+

### Installation

```bash
# Clone the repository
git clone https://github.com/pixeldevstud10/garbafest.git
cd garbafest

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at **http://localhost:5173**

### Build for Production

```bash
npm run build
npm run preview
```

---

## 📁 Project Structure

```
src/
├── components/
│   ├── animations/       # ScrollReveal, FilmStripSeparator, etc.
│   ├── layout/           # Navbar, Footer
│   ├── sections/         # HeroSection, AboutSection, GallerySection, etc.
│   ├── ticket/           # DigitalTicket (flip card pass)
│   └── ui/               # Reusable UI primitives
├── lib/
│   ├── constants.ts      # Event data, gallery items, schedule
│   └── types.ts          # Shared TypeScript types
├── pages/
│   ├── HomePage.tsx      # Main landing page
│   └── AdminPage.tsx     # Admin check-in portal
└── index.css             # Global styles & design tokens
```

---

## 🌿 Branch Strategy

| Branch | Purpose |
|---|---|
| `main` | Stable production-ready code |
| `dev/fix` | UI fixes & polish (padding, layout bugs) |

---

## 📸 Sections

1. **Hero** — Full-bleed cinematic landing with CTA
2. **About** — Event highlights and key details
3. **Pass Types** — Ticket tiers (Standard, Premium, VIP, Couple)
4. **Gallery** — Filterable grid of past event photos
5. **Schedule** — Night's program timeline
6. **Registration** — Digital pass generation flow
7. **FAQ** — Common questions & answers
8. **Footer** — Quick links, event details, social handles

---

## 🎟️ Admin Portal

Navigate to `/admin` to access the event check-in desk:
- Search attendees by name or pass ID
- View pass type and status
- One-click check-in confirmation

---

## 📄 License

© 2026 GarbaVerse. All rights reserved.
