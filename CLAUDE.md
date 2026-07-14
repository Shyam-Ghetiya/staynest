# StayNest — Airbnb Listing Clone · Project Guide

A pixel-accurate, desktop-only clone of a real Airbnb listing page.
**Reference (source of truth):** https://airbnb-clone-umber-two.vercel.app

## Golden rule — original code
Match the reference's **look and behaviour**, not its implementation.
- ✅ Treat the reference as a behavioural spec. Design values (colour, radius,
  shadow, easing, type) are read from the rendered reference and re-expressed as
  our own tokens in `client/src/index.css`'s `@theme` block — the single source
  of truth for values.
- ❌ Never copy the reference's hashed class names or raw CSS. Re-author every
  style under our own semantic names. Their photos and font are listing content
  (fine to use).

## Stack
- **client/** — Vite + React 18 + TypeScript + Tailwind v4 (CSS-first `@theme` tokens).
- **server/** — Node + Express (TypeScript via `tsx`), serves listing JSON at
  `/api/listing`. Backend is intentionally thin (one static document).
- Monorepo via npm workspaces. `npm run dev` runs both (web :5174, api :4100).

## Three views
1. **Listing page** — full property page (header, hero gallery, overview,
   highlights, description, sleeping, amenities + modal, calendar, sticky booking
   card, reviews, map, host, things to know, nearby carousel, scroll-spy sub-nav).
2. **Photo Tour** — `?modal=PHOTO_TOUR_SCROLLABLE`. Category chips + titled mosaics.
3. **Lightbox** — `&modalItem=<id>`. Single photo, prev/next, keyboard ← / →,
   "N of total" counter.

## Fidelity details (values live in `index.css` `@theme`)
- Brand pink `#ff385c`; Reserve CTA is a gradient with a distinct hover gradient.
- Single easing everywhere: `cubic-bezier(.2,0,0,1)`.
- Image-tile hover = slight scale + brightness drop; buttons scale down on press.
- Sticky sub-nav slides down on scroll with an active scroll-spy tab.
- Modals: fade / slide-up; lightbox layered fades.
- **Accessibility:** `body.kbd-nav` toggles keyboard-only focus rings; full
  keyboard nav + focus trapping in modals; respects `prefers-reduced-motion`.

## Conventions
- Components in `client/src/components/`. Tokens live once in `index.css` `@theme`.
- Verify each section against the live reference before marking it done.

## AI workflow
- Sub-agents in `.claude/agents/` (section-builder, pixel-auditor, a11y-auditor),
  a `clone-section` skill in `.claude/skills/`, and a prompt log in `PROMPTS.md`.
