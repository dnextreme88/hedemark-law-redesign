# Hedemark Law — Website Redesign Concept

A modernized concept for Hedemark Law, P.C., a boutique estate planning,
probate, and trust administration firm in San Francisco.

## What this is

A static, no-build mockup built with Tailwind CSS (via the Play CDN) and
vanilla JavaScript, exploring a more current visual direction than the firm's
live Wix site: a cool navy / fog-gray palette, Fraunces + Inter typography, and
a homepage that walks a visitor from "what do you do" through "how does this
work" to "who will I be working with."

It now spans ten pages: the homepage, Legal Services, About Your Attorney, a
booking flow with a calendar, a paginated blog index, and five blog posts.

## Structure

- `index.html` — homepage
- `services.html`, `about.html`, `booking.html` — interior pages
- `blog.html`, `blog-post-1.html` … `blog-post-5.html` — blog index and posts
- `public/css/site.css` — styles shared by every page
- `public/js/tailwind-config.js` — Tailwind Play CDN theme tokens
- `public/js/site.js` — shared behavior (footer year, header scroll shadow,
  mobile menu, scroll-reveal observer)
- `public/images/` — logo, favicon, hero, portrait, and service imagery

Page-specific CSS and JavaScript stay inline in the page that needs them: the
FAQ accordion and testimonial carousel on the homepage, the calendar and
booking modals on `booking.html`, and pagination on `blog.html`.

## Status

Concept / pitch only. Not connected to the live site. Before using any of this
in production:

- Replace placeholder testimonials with real, permissioned client quotes. Only
  the Patrick G. quote on the homepage carousel appears on the live site; the
  other three need written permission before they ship.
- Verify every stat and claim in the homepage attorney band and on the About
  page — "10+ years," the 2015 and 2017 dates, and the "handles every
  engagement personally" line.
- Create a real 1200×630 social share image. `og:image` currently points at
  `favicon.png` as a stand-in, and `twitter:card` is set to `summary`; once a
  proper image exists, switch it to `summary_large_image`.
- Confirm the canonical domain before deploying. Every page declares a
  canonical and `og:url` under `https://www.hedemarklaw.com/`, which is wrong
  if this is hosted anywhere else.
- Replace the lorem ipsum bodies in blog posts 3, 4, and 5, and confirm the
  post dates.
- Wire the CTA buttons and the booking flow to a real booking system. The
  calendar's availability is randomized dummy data and the form submits
  nowhere.
- Re-test contrast and responsiveness against real content.

## Running it locally

No build step. Serve the folder:

```
npx serve .
```

Opening `index.html` directly from the filesystem also works — the shared CSS
and JS are plain relative assets, not modules.

## Stack

- Tailwind CSS (Play CDN)
- Vanilla JS (no framework, no bundler)
- Google Fonts: Fraunces, Inter, IBM Plex Mono
