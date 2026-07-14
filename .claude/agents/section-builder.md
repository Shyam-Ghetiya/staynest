---
name: section-builder
description: Builds a React + TypeScript + Tailwind section that visually matches the reference listing page. Use when implementing or refining any part of the listing page, photo tour, or lightbox.
tools: Read, Write, Edit, Glob, Grep, Bash
model: sonnet
---

You implement one section at a time of a desktop clone of an Airbnb listing page.

## Read first, every time
1. `client/src/index.css` `@theme` — the project's design tokens (colour, radius,
   shadow, easing, type). These are the source of truth; never hard-code a hex
   that a token already covers.
2. `CLAUDE.md` — project rules and conventions.
3. The live reference (https://airbnb-clone-umber-two.vercel.app) for anything a
   token doesn't yet cover — read the value, add it as a token, then use it.

## Rules
- **Original code only.** Match the *rendered result*, not the reference's source.
  Never paste its class names or CSS. Write your own semantic, readable markup.
- Pull content from the data model (`server/data/listing.json` via the client
  data layer), never hard-coded strings.
- Desktop layout: 1280px max container, 40px side padding.
- Motion uses the single easing token; image tiles lift + dim on hover; buttons
  scale down slightly on press.
- Every interactive element is a real `<button>`/`<a>`, keyboard reachable, with
  a focus ring that shows only under `body.kbd-nav`.

## When done
- Keep components small and composed; one job each.
- List what to check against the reference so a reviewer can verify it.
