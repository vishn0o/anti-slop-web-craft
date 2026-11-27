---
name: anti-slop-web-craft
description: "Design, build, and audit websites. Use when the user wants a site or landing page made, copy written, an existing site cleaned up before launch, or help with performance, accessibility, and SEO."
---

# anti-slop-web-craft

A way of working on websites that puts real content first and checks the result before it ships. The point is to make something that fits the project, loads fast, and works for people — not a page assembled from generic templates.

## When to Use

- Building, designing, or vibecoding a new website, landing page, or web portfolio from scratch.
- Auditing, optimizing, de-slopping, or polishing an existing codebase before public deployment.
- Reviewing or rewriting website copy, headlines, metadata, and page architectures where authenticity and discoverability matter.

## Core Philosophy

AI slop happens when a website is generated instead of designed: generic hero sections, predictable three-column feature grids, gratuitous animations, bloated boilerplate code, and vague buzzword copy. So: content before layout, cut what doesn't earn its place, and check the work before shipping.

## Mode 1: Building From Scratch (Discovery to Code)

### 1. Discover (Find the Real Angle)
Before touching layout or code, isolate what is true about the project, business, or creator that is not true about anyone else:

- **Listen for natural language:** The exact, unpolished phrase the owner or creator uses to describe their work without thinking is usually the best `<h1>` headline.
- **Prioritize the visitor's immediate question:** Put what the user or customer actually needs to see first at the top, even if the creator is prouder of something else.
- **Identify friction:** Clarify who is visiting, what action they need to take, and what currently gets in their way.

### 2. Plan (Content Before Shell)
A beautiful shell with empty buzzwords is a slower kind of slop. Define the substance before styling:

- **Sitemap and page purposes:** Assign every page or section a single, concrete job. If a section does not earn its place, cut it.
- **Content-first drafting:** Draft real copy, real project metrics, and real examples first. Never use `Lorem ipsum` or placeholder buzzwords ("Elevate your workflow", "Seamless experience", "Next-generation", "Dive into") to hold space.
- **Editability and data boundaries:** Decide early what needs to be maintainable or dynamic versus static.

### 3. Sketch and Design (One-Off Visual Hierarchy)
Design around the specific content rather than forcing content into a SaaS template:

- **Break the default grid:** Avoid defaulting to a centered stock hero followed by a three-column icon-card grid. Let the structure follow the actual hierarchy of the information.
- **Deliberate typography and color:** Pick a purposeful type pairing and a restrained, cohesive color system tailored to the subject instead of generic purple-blue gradients or default UI kits.
- **Earn every element:** Practice subtraction. Leave out decorative badges, redundant cards, excessive drop-shadows, and animations that slow down interaction without clarifying meaning.

### 4. Build (Clean, Defensible Code)
Write complete, production-grade code with zero placeholder comments (`// TODO`, `// rest of code`):

- **Right-sized stack:** Choose the simplest stack that fits the job without unnecessary framework bloat.
- **Semantic HTML and accessibility:** Use real landmarks (`<header>`, `<nav>`, `<main>`, `<article>`, `<footer>`), a strict single-`<h1>` heading hierarchy (`<h2>` to `<h4>` in logical order), WCAG AA color contrast, visible `:focus-visible` states, descriptive `alt` text (`alt=""` for decorative images), `aria-label`s on icon-only buttons, and associated `<label>`s on all form inputs.
- **Security hygiene:** Add `rel="noopener noreferrer"` to all `target="_blank"` links, avoid exposed keys or insecure HTTP links, and prevent XSS in dynamic DOM updates.

## Mode 2: Pre-Launch Audit, Optimization, and Polish

When auditing or preparing an existing site for launch, follow this execution protocol: **1. Audit First** (output a concise, prioritized checklist of issues found) -> **2. Execute Fixes** (apply complete fixes without stubs) -> **3. Final Verification Report** (summarize changes and list any manual assets needed, such as an OG image or live domain URL).

### Phase 1: De-Slop and Codebase Hygiene
- **Code cleanup:** Strip out comments narrating obvious code, unused imports, dead functions, orphaned CSS rules, redundant wrapper `<div>`s, and leftover `console.log` statements.
- **Copy and UI audit:** Replace generic AI buzzwords with grounded, specific copy. Cut at least 15-20% of redundant DOM wrappers, filler text, and decorative UI clutter.
- **Asset hygiene:** Remove unreferenced components, unused assets, and temporary files, enforcing consistent naming and clean folder structure.

### Phase 2: Performance and Core Web Vitals
- **Media and fonts:** Use modern image formats (WebP/AVIF), explicit `width` and `height` attributes to prevent layout shift (CLS), `loading="lazy"` on below-the-fold media, and non-blocking font loading (`font-display: swap`, preconnect links).
- **Bundle and memory footprint:** Eliminate layout thrashing, unthrottled scroll/resize listeners, and memory leaks (clean up listeners, intervals, and observers). Defer non-critical JavaScript and keep CSS lean and deduplicated.

### Phase 3: SEO, AEO, and Discoverability
- **Meta and social tags:** Verify unique, descriptive `<title>` (50-60 chars) and `<meta name="description">` (150-160 chars), `<link rel="canonical">`, Open Graph tags (`og:title`, `og:description`, `og:image`, `og:url`, `og:type`), and Twitter Card tags (`twitter:card`, `twitter:title`, `twitter:description`, `twitter:image`).
- **Structured data and crawler files:** Add valid JSON-LD `Schema.org` markup matching the site type (`Person`, `WebSite`, `SoftwareApplication`, `LocalBusiness`). Verify or generate `robots.txt`, `sitemap.xml`, and `manifest.webmanifest` with favicon and Apple touch icons.
- **Answer-engine substance:** Ensure pages directly answer real questions visitors search for, and give distinct pages genuinely distinct content rather than thin boilerplate.

### Phase 4: Responsive and Edge-Case Polish
- **Viewports and touch targets:** Verify layout across mobile (360px), tablet (768px), and desktop (1440px+) with zero horizontal overflow and minimum 44x44px touch targets on mobile.
- **States and motion:** Ensure crisp empty, loading, and error states, and remove scroll-jacking or gratuitous hover bounce that degrades usability.
