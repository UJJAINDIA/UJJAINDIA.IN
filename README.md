# UJJAINDIA website

Company website for UJJAINDIA Group (ujjait.com). Built with Next.js 16 (App Router), React 19 and TypeScript. No CSS framework: the design system lives in `src/app/globals.css`.

## Run it

```bash
npm install
cp .env.example .env.local   # fill in what you have
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
```

Node 20.9 or newer is required.

## Deploy

The site is ready for Vercel (import the repo, add the environment variables, deploy). Any Node host that runs `npm run build && npm start` also works. Static export is not used because the contact form needs the `/api/contact` route.

## Configuration

Everything is set through environment variables (see `.env.example`). Anything left empty is hidden on the site, so there are never dead buttons.

| Variable | What it controls |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL, sitemap and Open Graph (default `https://ujjait.com`) |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Email shown in contact section and footer |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Shows the floating WhatsApp button and contact WhatsApp button |
| `NEXT_PUBLIC_PHONE`, `NEXT_PUBLIC_ADDRESS` | Contact details |
| `NEXT_PUBLIC_MAP_EMBED_URL` | Replaces the map placeholder with a Google Maps embed |
| `NEXT_PUBLIC_*_URL` | Social profile links in the footer |
| `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` | Contact form delivery through [Resend](https://resend.com) |

Until the Resend variables are set, the contact form validates input and then tells the visitor that online enquiries are unavailable, rather than pretending to send.

## Editing content

All copy lives in `src/data/`:

- `site.ts` – company details, navigation and the **home page statistics** (placeholder values; set `statsAreVerified = true` once real)
- `services.ts` – 18 services, each with its own page at `/services/[slug]`
- `industries.ts` – 25 industries, each with a page at `/industries/[slug]`
- `solutions.ts` – 12 solutions at `/solutions/[slug]`
- `technologies.ts` – technology ecosystem
- `portfolio.ts` – **demo** projects, labelled as demo on the site; replace with real case studies
- `company.ts` – about copy, process, reasons and **sample** testimonials (labelled as samples; set `testimonialsAreSamples = false` once real)
- `posts.ts` – blog articles at `/insights/[slug]`

## Structure

```
src/
  app/          routes, layout, sitemap.ts, robots.ts, OG image, API route
  components/   Header (mega menus + mobile drawer), HeroScene (CSS 3D + canvas),
                sections, ContactForm, PortfolioGrid, Testimonials, etc.
  data/         all content
  lib/seo.ts    metadata and JSON-LD helpers
```

## SEO and accessibility

Per-page titles, descriptions, canonical URLs and Open Graph tags; generated OG image; `sitemap.xml` and `robots.txt`; Organization, BreadcrumbList, Service, BlogPosting and FAQPage structured data. Keyboard-accessible menus, skip link, visible focus, form errors linked to fields, and `prefers-reduced-motion` respected throughout. The 3D hero uses CSS transforms and a small canvas (no WebGL), pauses when off screen, and simplifies on touch devices.
