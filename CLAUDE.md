# CLAUDE.md

Guidance for working in this repository.

## Overview

`hedemark-law-redesign` is a **concept / pitch redesign** of the homepage for
Hedemark Law, P.C. — a boutique estate planning, probate, and trust
administration firm in San Francisco. It is a single-file static mockup exploring
a more modern visual direction than the firm's live Wix site. It is **not**
connected to any production system.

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

- `index.html` — the entire mockup. All markup, the inline Tailwind config,
  `<style>` block, and vanilla-JS behavior live in this one file.
- `public/images/` — image assets (e.g. `justin.png`).
- `README.md` — project description and status.
- `.gitignore` — ignores `.DS_Store` and `node_modules/`.

## Stack & conventions

- **Tailwind CSS via the Play CDN** (`cdn.tailwindcss.com`) — no build step.
  Custom theme tokens are defined in the inline `tailwind.config` in
  `index.html`; font families `serif` (Fraunces), `sans` (Inter),
  `mono` (IBM Plex Mono).
- **The project MUST conform strictly to its color palette, which is derived from
  the reference site** (https://www.hedemarklaw.com/ — a cool navy/blue scheme, no
  gold or green). These are the only approved colors — do not introduce new colors
  or ad-hoc hex values; always use these tokens:
  - `ink` `#00305B` (deep navy — dark sections & primary text),
    `ink2` `#22384D` (dark slate), `fog` `#F4F7F9` (cool off-white background),
    `blue` `#377DBD` (primary accent & buttons), `bluelight` `#8FB9DF`
    (light accent on dark), `azure` `#0F4C85` (deep accent), `mist` `#EAF4F6`
    (pale tint), `mutedtext` `#525252` (body text), `hairline` `#DCE4EA` (borders)
- **Vanilla JavaScript only** — no framework, no bundler. Interactive behavior
  (mobile menu, FAQ accordion, testimonial carousel, scroll reveal) is in the
  `<script>` block at the bottom of `index.html`.
- **Fonts** are loaded from Google Fonts in the `<head>`.

### Editing & previewing

- To make changes, edit `index.html` directly.
- To preview: open `index.html` in a browser, or serve the folder with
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
