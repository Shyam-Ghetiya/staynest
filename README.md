# StayNest

A desktop-only, pixel-accurate clone of an Airbnb listing page, built with
React + TypeScript + Tailwind v4 (client) and a thin Express API (server).

Reference: https://airbnb-clone-umber-two.vercel.app

## Run it

```bash
npm install        # first time only
npm run dev        # web on http://localhost:5174, API on http://localhost:4100
```

Other scripts:

```bash
npm run build      # type-check + production build of the client
npm run start      # run the Express server (serves the API)
```

## What's inside

| Path | Purpose |
|------|---------|
| `client/src/components/` | The page, one component per section, plus the Photo Tour + Lightbox overlays |
| `client/src/index.css` | Design tokens (`@theme`) — colour, radius, shadow, easing, type |
| `client/src/lib/` | Data hook, asset + format helpers, focus-trap and keyboard-mode utilities |
| `server/data/listing.json` | The listing content served by the API |
| `.claude/` | Sub-agents + skill that drive the AI build workflow |
| `PROMPTS.md` | The prompt sequence used to build it |
| `architecture/` | Production-scale marketplace architecture diagram |

## Views

- **Listing page** — the full property page.
- **Photo Tour** — `?modal=PHOTO_TOUR_SCROLLABLE`.
- **Lightbox** — `&modalItem=<id>`, with keyboard ← / → paging.
