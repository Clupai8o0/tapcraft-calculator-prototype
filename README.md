# TapCraft Studio Calculator

A full-featured 3D printing business management application — migrated from Base44 to run entirely on free, open-source tools.

## What Changed (Migration from Base44)

The original app used Base44's proprietary SDK for data storage, authentication, file uploads, and serverless functions. This version replaces all Base44 dependencies with:

- **Dexie.js (IndexedDB)** — All data is stored locally in the browser using IndexedDB via Dexie.js. No external database or server required.
- **Local Auth** — Authentication is handled locally (auto-authenticated local user). No external auth provider needed.
- **Local File Storage** — File uploads are stored as base64 data URIs in the browser.
- **Vite + React** — Standard Vite build tooling with `@` path aliases (replaces `@base44/vite-plugin`).

All UI, pages, components, and functionality are preserved exactly as in the original.

## Features

- 3D Printing Cost Calculator with pricing tiers and margins
- Etsy Fee Calculator with profit analysis
- Quote Management with PDF export
- Inventory Management (Filaments, Printers, Hardware, Packaging, Products)
- CRM (Leads, Contacts, Deals, Tasks, Communications)
- Social Media Management (Campaigns, Calendar, Library, Analytics)
- Sales Tracking and Reports
- Dashboard with business analytics
- Dark/Light theme support
- Responsive design

## Getting Started

```bash
npm install
npm run dev
```

The app will be available at `http://localhost:5173`.

## Building for Production

```bash
npm run build
npm run preview
```

## Docker

```bash
docker build -t tapcraft-calculator .
docker run -p 3000:3000 tapcraft-calculator
```

## Tech Stack

- React 18 + React Router
- Vite
- Tailwind CSS + shadcn/ui
- Dexie.js (IndexedDB)
- TanStack React Query
- Recharts
- Framer Motion
- jsPDF + html2canvas
