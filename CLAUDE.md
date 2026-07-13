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

## Structure

- `index.html` — the entire mockup. All markup, the inline Tailwind config,
  `<style>` block, and vanilla-JS behavior live in this one file.
- `public/images/` — image assets (e.g. `justin.png`).
- `README.md` — project description and status.
- `.gitignore` — ignores `.DS_Store` and `node_modules/`.

## Stack & conventions

- **Tailwind CSS via the Play CDN** (`cdn.tailwindcss.com`) — no build step.
  Custom theme tokens are defined in the inline `tailwind.config` in
  `index.html`: colors `ink`, `ink2`, `fog`, `brass`, `brasslight`, `pine`,
  `mutedtext`, `hairline`; font families `serif` (Fraunces), `sans` (Inter),
  `mono` (IBM Plex Mono). Reuse these tokens rather than hard-coding hex values.
- **Vanilla JavaScript only** — no framework, no bundler. Interactive behavior
  (mobile menu, FAQ accordion, testimonial carousel, scroll reveal) is in the
  `<script>` block at the bottom of `index.html`.
- **Fonts** are loaded from Google Fonts in the `<head>`.

### Editing & previewing

- To make changes, edit `index.html` directly.
- To preview: open `index.html` in a browser, or serve the folder with
  `npx serve .`.

## Git conventions

- **The first line (subject) of every commit message MUST be summarized in no
  more than 100 characters.** Keep it a single concise summary of the change.
- Write the subject in the imperative mood (e.g. "Add FAQ accordion", not
  "Added" / "Adds").
- If more detail is needed, leave the subject line, add one blank line, then a
  body that explains **what** changed and **why**.
- Keep each commit focused on one logical change.
