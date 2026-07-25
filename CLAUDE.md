# CLAUDE.md

Guidance for working in this repository.

## Overview

`hedemark-law-redesign` is a **concept / pitch redesign** of the website for
Hedemark Law, P.C. — a boutique estate planning, probate, and trust
administration firm in San Francisco. It is a static, no-build mockup spanning
ten pages, exploring a more modern visual direction than the firm's live Wix
site. It is **not** connected to any production system.

See `README.md` for the pitch framing and the "before production" checklist
(replace placeholder testimonials, verify stats, wire up real booking, etc.).

## Reference site

The firm's live site — **https://www.hedemarklaw.com/** — is the basis for this
project and the reason this repository exists. It is the source of truth for the
firm's content, services, contact details, and brand. **Each time you make a
change, consult the reference site** to keep this redesign accurate and aligned
with the real firm. (The live site is built on Wix; this repository modernizes its
visual direction.)

## Structure

- `index.html` — homepage.
- `services.html`, `about.html`, `booking.html` — interior pages.
- `blog.html`, `blog-post-1.html` … `blog-post-5.html` — blog index and posts.
- `public/css/site.css` — styles shared by every page.
- `public/js/tailwind-config.js` — the Tailwind Play CDN theme tokens. Must load
  as a **classic** script in `<head>` immediately after the CDN `<script>` tag,
  or the page renders before the theme is registered.
- `public/js/site.js` — behavior shared by every page (footer year, header
  scroll shadow, mobile menu, scroll-reveal observer). Loads at the end of
  `<body>`, **before** any page-specific script. It exposes the reveal
  observer as `window.revealObserver` so pages that inject markup after load
  (`blog.html` pagination) can register the new `.reveal` elements.
- `public/images/` — logo, favicon, hero, portrait, and service imagery.
- `README.md` — project description and the "before production" checklist.
- `.gitignore` — ignores `.DS_Store`, `node_modules/`, and `.claude/`.

Page-specific CSS and JS stay inline in the page that needs them: the
`.testi-slide` transition and the FAQ/carousel script on `index.html`, the
checkmark keyframes and booking flow on `booking.html`, pagination on
`blog.html`. Anything shared by more than one page belongs in `public/`.

## Stack & conventions

- **Tailwind CSS via the Play CDN** (`cdn.tailwindcss.com`) — no build step.
  Custom theme tokens live in `public/js/tailwind-config.js`; font families
  `serif` (Fraunces), `sans` (Inter), `mono` (IBM Plex Mono).
- **The project MUST conform strictly to its color palette, which is derived from
  the reference site** (https://www.hedemarklaw.com/ — a cool navy/blue scheme, no
  gold or green). These are the only approved colors — do not introduce new colors
  or ad-hoc hex values; always use these tokens:
  - `ink` `#00305B` (deep navy — dark sections & primary text),
    `ink2` `#22384D` (dark slate), `fog` `#F4F7F9` (cool off-white background),
    `blue` `#377DBD` (primary accent & buttons), `bluelight` `#8FB9DF`
    (light accent on dark), `azure` `#0F4C85` (deep accent), `mist` `#EAF4F6`
    (pale tint), `mutedtext` `#525252` (body text), `hairline` `#DCE4EA` (borders)
- **Vanilla JavaScript only** — no framework, no bundler. Shared behavior
  (mobile menu, header shadow, footer year, scroll reveal) is in
  `public/js/site.js`; page-specific behavior stays in a `<script>` block at
  the bottom of the page that needs it. Keep everything a **classic** script —
  `type="module"` would break opening the pages from the filesystem.
- **Fonts** are loaded from Google Fonts in the `<head>`.
- **Every page carries** a favicon, canonical URL, OG/Twitter meta, and a
  `LegalService` JSON-LD block. Pages that warrant it add a second block
  (`FAQPage` on the homepage, `Attorney` on About, `BlogPosting` on posts).
  Never add `aggregateRating` or `review` schema — there is no verified review
  data, and inventing it would be a false claim about a real firm.

### Editing & previewing

- Site-wide changes (header, footer, nav, meta) must be applied to **all ten
  pages**, not just `index.html`.
- To preview: open any page in a browser, or serve the folder with
  `npx serve .`.

## Git conventions

- **Commit messages MUST follow the Conventional Commits spec**
  (https://www.conventionalcommits.org/): `<type>[optional scope]: <description>`.
  Common types: `feat`, `fix`, `docs`, `style`, `refactor`, `chore`.
- **Every commit message MUST be exactly three lines** (a blank line separates
  each, per Git convention — do not exceed three lines of content):
  1. **Subject** — the Conventional Commits summary. **MUST be ≤ 100 characters**,
     in the imperative mood (e.g. `feat: add FAQ accordion`, not "Added" /
     "Adds"). A single concise summary of the change.
  2. **Body** — one line explaining **what** changed and **why**.
     **MUST be ≤ 150 characters.**
  3. **Co-author** — the `Co-Authored-By:` trailer, which MUST always remain.
- Keep each commit focused on one logical change.
