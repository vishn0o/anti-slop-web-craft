# Sample pre-launch audit report

Fictional site: a single-page booking site for a neighborhood bike-repair shop,
"Riverside Cycle Works". This shows the required three-step shape: checklist
first, fixes second, verification last. Order matters — the owner gets a chance
to see and reprioritize before anything is changed.

## Step 1 — Audit checklist

### P0 — blocks launch

- `<title>` is `Home` (4 characters); no `<meta name="description">`; no `<link rel="canonical">`. Search results and link previews will show nothing useful.
- Hero image is a 1.8 MB PNG with no `width`/`height`. Largest Contentful Paint will be slow and the page will shift as it loads.
- The "Book a repair" control is a `<div onclick=...>`. It has no accessible name, is not keyboard-reachable, and its tap target is 32 × 32 px.
- No Open Graph or Twitter Card tags. Sharing the link produces a blank preview.
- No `sitemap.xml`, no `robots.txt`, no JSON-LD `LocalBusiness` data.

### P1 — fix before the site feels finished

- The "Quality / Speed / Trust" three-column icon grid says nothing. The shop actually offers same-day brake bleeds, cassette swaps, and wheel truing with published prices. Use that instead.
- Hero copy: "A seamless experience for all your cycling needs." Replace with the booking promise and the turnaround time.
- 6 nested `<div>` wrappers around the booking form and a 40 KB icon font loaded for three glyphs.
- No `:focus-visible` styles anywhere; keyboard users cannot see where they are.
- Alt text on the workshop photo is `image1.png`.

### P2 — polish

- Scroll-linked parallax on the hero with no `prefers-reduced-motion` guard.
- No empty state on the "no slots this week" branch of the booking widget.
- Two links open in new tabs without `rel="noopener noreferrer"`.

## Step 2 — Fixes applied

- Title rewritten to `Bike repairs in Riverside | Riverside Cycle Works` (51 characters); description written to 154 characters; canonical set to the production URL.
- Hero converted to AVIF at 160 KB with explicit `width`/`height` and `fetchpriority="high"`; below-the-fold photos set to `loading="lazy"`.
- Booking control replaced with a real `<button>` with an accessible name, 48 × 48 px minimum target, and a visible focus ring.
- OG and Twitter Card tags added; `sitemap.xml`, `robots.txt`, `manifest.webmanifest`, and `LocalBusiness` JSON-LD added.
- Icon grid replaced with a service list: three rows, each with a price and a turnaround time. Wrapper `<div>`s removed; icon font replaced with three inline SVGs.
- Parallax removed; reduced-motion query added for the remaining transitions; empty state written for the no-slots case; `rel` added to external links; alt text rewritten to describe the actual photo.

## Step 3 — Verification and manual assets

**Verified:** single `<h1>`; logical `<h2>`/`<h3>` order; no horizontal overflow at 360, 768, and 1440 px; all interactive targets ≥ 44 px on mobile; no placeholder copy or `console.log` left in the bundle; LCP image no longer shifts layout.

**Still needed from the owner before launch:**

- An OG image (1200 × 630) showing the workshop, not a logo on a gradient.
- Confirmation of opening hours and the canonical production domain.
- Real prices — the ones in the demo are placeholders and were not invented.

**Note:** nothing was published. The site remains on the staging URL until the three items above are supplied.
