# The Curated Corner

A premium, enterprise-grade marketing website for **The Curated Corner** — an editorial
destination for handpicked fashion, beauty, and lifestyle finds.

Built with a modern, production-ready stack and an award-worthy design language inspired by
Apple, Stripe, Linear, and Vercel: elegant typography, glassmorphism, soft gradients, smooth
micro-interactions, and full dark/light theming.

## Tech stack

- **Next.js 14** (App Router) + **React 18**
- **TypeScript** (strict)
- **Tailwind CSS** with a CSS-variable design-token system
- **Framer Motion** for scroll reveals, carousels, and micro-interactions
- **Lucide React** icons
- **next-themes** for dark/light mode
- `next/font` (Inter + Playfair Display), `next/og` for dynamic Open Graph images

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

Other scripts:

```bash
npm run build      # production build
npm run start      # serve the production build
npm run lint       # ESLint (next lint)
npm run typecheck  # tsc --noEmit
```

## Project structure

```
src/
  app/                 # App Router: layout, page, 404, loading, SEO routes, OG image
  components/
    layout/            # Navbar, Footer
    sections/          # Hero, About, Services, Features, Portfolio, Process,
                       # Testimonials, Pricing, FAQ, Blog, Contact, CTA, Trusted By
    common/            # Cookie consent, Back-to-top, Scroll progress
    providers/         # Theme provider
    ui/                # Button, Reveal, SectionHeading, Marquee, Counter, ThemeToggle, Logo
  lib/                 # site config/content (site.ts), animation variants, utils
```

All copy and content live in `src/lib/site.ts`, so sections stay presentational and easy to reuse.

## Features

- Sticky glassmorphic navbar with scroll effects and an animated mobile menu
- Full-screen hero with animated gradients, floating dashboard cards, animated stat counters
- Animated brand marquee, story/mission/vision + timeline, interactive service cards
- Split feature section, filterable masonry portfolio, four-step animated process
- Auto-playing testimonial carousel, three-tier pricing, animated FAQ accordion
- Blog preview, contact form with embedded map, newsletter footer
- Extras: cookie consent, back-to-top, route loading animation, custom 404
- **SEO**: metadata, Open Graph/Twitter cards, canonical URL, `sitemap.xml`, `robots.txt`,
  web manifest, and JSON-LD structured data (Organization, WebSite, FAQPage)
- **Accessibility**: semantic HTML, ARIA labels, keyboard navigation, visible focus rings,
  skip link, and reduced-motion support
