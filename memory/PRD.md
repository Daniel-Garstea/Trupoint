# Trupoint — Premium Travel Agency Website (PRD)

## Original problem statement
Build a complete, modern, premium travel agency website for **Trupoint** — a travel and holiday agency. The site must feel like a professionally art-directed premium travel brand (inspired by two Behance travel references), with a strong visual identity, outstanding photography, refined typography (Sora headings / Poppins body), generous whitespace, and full multi-page functionality: homepage with hero, travel search, destinations, packages, story, experiences, why-choose, testimonials, journal, newsletter, footer; plus Destinations overview/detail, Packages overview/detail, About, Contact, Journal, Privacy, Terms.

## User decisions (from clarifying questions)
- Logo: user attaches own logo later → temporary lowercase "trupoint" wordmark in Sora (single `Logo.jsx` swap point); simple dot favicon.
- Packages/prices/testimonials: clearly labelled sample content with illustrative prices ("Illustrative price" labels, "Sample" chips on testimonials, disclaimers on packages page).
- Forms: frontend-only (validation + honest success states; nothing sent or stored — success copy states this explicitly).

## Architecture
- Stack: React 19 (CRA/craco) + react-router-dom 7 + Tailwind 3 + framer-motion 11 + lenis (smooth scrolling). No backend needed per user choice (frontend-only forms).
- Design tokens: `tailwind.config.js` colors — cream #F2EDE7, ink #0D1A18, forest #183D35 (dark #112C26), sand #DCD5CB, muted #686259; fonts Sora/Poppins. CSS extras in `index.css` (marquee, scroll-line, link-line, img-frame zoom, reduced-motion support).
- Content as structured data (no hardcoding across components): `src/data/site.js`, `destinations.js` (6 destinations), `packages.js` (9 sample packages), `journal.js` (4 articles), `content.js` (experiences, why, testimonials, images).
- Shared components: Navbar (transparent→solid on scroll, full-screen mobile menu), Footer (dark #0D1A18, placeholder contact info), PageHero, SearchPanel, DestinationCard, PackageCard, InquiryForm, NewsletterForm, Marquee, Reveal (FadeUp/SectionHeading/ArrowLink), Buttons, Logo.
- Pages: Home, Destinations, DestinationDetail, Packages, PackageDetail, About, Contact, Journal, Article, Privacy, Terms, NotFound. Router wrapped in ErrorBoundary; ScrollManager handles scroll-to-top and #hash (Experiences anchor).
- Every interactive element carries a `data-testid`.

## Implemented (2026-10-18)
- Full design system + all 12 pages; kinetic hero (masked line-by-line reveal, parallax scale), slow editorial marquee, staggered scroll reveals, hover image zoom + arrow micro-interactions; Lenis momentum scrolling with reduced-motion opt-out.
- Functional: search panel → /packages query filtering (destination + type) with context chips, clear-all, empty states; destinations page search/region/type filters; packages category pills + destination select + sort (price/duration); destination detail (highlights, gallery, recommended experiences, travel info, related packages, inquiry); package detail (facts bar, overview, itinerary timeline, included/excluded, inquiry, related); contact form + inquiry forms with validation and honest preview success states; newsletter validation with honest success; mobile menu; 404; legal pages marked as sample template content.
- Verified end-to-end in preview (desktop 1440 + mobile 390): nav states, all routes, filtering flows, form error/success states; no horizontal overflow, no console errors.

## Personas
- Leisure traveler browsing destinations and ready-made packages.
- Couple/family planning a specific trip and sending an inquiry.
- Site owner (later): swaps wordmark for real logo, fills real contact details, connects forms to a backend.

## Backlog / next (P0–P2)
- P0: Swap in the real Trupoint logo when provided; replace contact placeholders with real business info.
- P1: Backend for inquiries/newsletter (FastAPI + MongoDB — endpoints scaffolded as frontend-only today), cookie consent banner.
- P2: Content management for destinations/packages (move data files behind API), real testimonial collection, more journal articles.

## Known placeholders (honest content)
- Logo = temporary wordmark; contact details = "[email address]" etc.; testimonials = Sample; prices = Illustrative; forms = design preview only (success states say nothing was sent); legal pages = sample template text.
