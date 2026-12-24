# Mahalaxmi Sweets — Digital Showroom (Phase 3)

> **Timeless Traditions. Unforgettable Sweetness.**

A luxury, light-themed, product-focused digital showroom for **Mahalaxmi Sweets** built with **React + Vite + TypeScript + Tailwind CSS v4 + Framer Motion + React Hook Form + Zod + Supabase**.

---

## Highlights (Phase 3)

- **Complete Brand Transformation**: Rebranded from previous iterations to **Mahalaxmi Sweets** with an original lightweight SVG lotus wordmark (`src/components/common/BrandLogo.tsx`) and matching `public/favicon.svg`.
- **Previous Business Info Removed**: All Borivali address details, phone numbers, email addresses, Google Maps embed, store section, and previous brand copy have been removed. Future contact fields in `src/config/site.ts` remain hidden unless configured.
- **Immersive Scroll-Controlled Gift Box Reveal (`src/components/home/GiftBoxReveal.tsx`)**:
  - Apple-style scroll storytelling powered by Framer Motion `useScroll`, `useTransform`, and `useSpring`.
  - 5 progressive stages (0–20% First Impression, 20–40% Anticipation, 40–65% Photographic Unboxing with clip-path & lid lift, 65–85% Sweets Close-Up, 85–100% Collection Transition).
  - Works smoothly scrolling both down and up, uses GPU-only transforms, and renders a graceful static layout for `prefers-reduced-motion`.
- **Product-Focused Digital Showroom**: Hero, Scroll Gift Box Reveal, Collections, Interactive Signature Sweets (category filter + tasting-notes modal), Alternating Editorial Storytelling, Gifting Collections (auto-selects enquiry type), Interactive Gallery Lightbox (keyboard + touch swipe), Optional Supabase Enquiry Form, and Minimal Light Footer.
- **Zero E-Commerce**: No shopping carts, checkout, payments, prices, discounts, accounts, or order tracking.
- **Supabase Backend Preserved**: Existing `public.contact_enquiries` table, migration (`supabase/migrations/20261224000000_create_contact_enquiries.sql`), and `submit-enquiry` Edge Function (`supabase/functions/submit-enquiry/index.ts`) are preserved untouched.

---

## Commands

```bash
npm install
npm run dev
npm run typecheck
npm run lint
npm test
npm run build
npm run preview
```

---

## Configuration

Copy `.env.example` to `.env` for local development. Never commit `.env` or expose `SUPABASE_SERVICE_ROLE_KEY` in frontend `VITE_*` variables. Existing Supabase credentials in your local `.env` are preserved automatically.
