# UJJAINDIA website

## Upload to cPanel / shared hosting (no npm needed)

The ready-to-upload website is in **`release/ujjaindia-website-php-mysql.zip`**: the full site as plain HTML, plus the PHP admin panel (`/admin`), a MySQL `database.sql` and `config.php`. Download it, then follow `INSTALL.txt` inside it:

1. Create a MySQL database and user in cPanel, then import `database.sql` with phpMyAdmin.
2. Upload the contents of `public_html/` to your hosting `public_html` folder.
3. Edit `config.php` with your database name, user and password, and choose an `install_key`.
4. Open `https://your-domain/admin/setup.php` once to create the admin account.

Never commit your filled-in `config.php` or any `.env` file: this repository only holds templates.

The rest of this page is for developers who change the source code. To rebuild the zip after changes, run `bash scripts/build-php-hosting.sh` (needs Node 20.9+); the PHP admin source is in `php-hosting/`.

---

Company website for UJJAINDIA (ujjaindia.in). Built with Next.js 16 (App Router), React 19 and TypeScript. No CSS framework: the design system lives in `src/app/globals.css`.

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
| `NEXT_PUBLIC_SITE_URL` | Canonical URL, sitemap and Open Graph (default `https://ujjaindia.in`) |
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


## Admin panel

The admin panel lives at `/admin`. It manages blog posts, portfolio projects, categories and images.

1. Create a PostgreSQL database and put its connection string in `DATABASE_URL`. Tables are created on first use.
2. Run `npm run admin:hash -- "a long, unique password"` and copy the two printed lines into your environment.
3. Set `ADMIN_EMAIL` to the email you will sign in with.
4. Restart the server and open `/admin/login`.

Security: passwords are stored only as bcrypt hashes, sessions are signed httpOnly cookies that expire after 8 hours,
login is rate limited (5 attempts per 15 minutes per IP), every admin page and action re-checks the session,
uploaded images are type-checked and limited to 4 MB, and article Markdown is sanitised before it is shown.

Published posts appear under `/insights` and published projects under `/portfolio` (and on the home page) straight away.
The built-in articles and demo projects stay as well; edit `src/data/` to remove them.

## Installable app (PWA)

`src/app/manifest.ts`, `public/sw.js` and `src/app/offline/page.tsx` make the site installable on Android, desktop Chrome/Edge
and iOS (Safari, Share > Add to Home Screen). Visited pages work offline and other pages show the offline screen.
The service worker only registers on production builds served over HTTPS (or localhost). If you change caching rules,
bump `VERSION` in `public/sw.js`.
