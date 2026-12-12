# UJJAINDIA website: setup guide

This folder contains everything: the website, the admin panel, the database setup and the configuration.

| What | Where |
| --- | --- |
| Website and admin source code | `src/` |
| Database tables and starter categories | `database/schema.sql`, `database/seed.sql` |
| Configuration (company details, database, admin login) | `.env.example` → copy to `.env` |
| One-command server setup | `docker-compose.yml`, `Dockerfile` |

Your company details (ujjaindia.in, both phone numbers, emails, Pune office) are already filled in.

---

## Option A: Docker (easiest, runs website + database together)

Works on any VPS (Hostinger VPS, DigitalOcean, AWS Lightsail, etc.) or your own computer with Docker Desktop.

1. Install **Node.js 20+** and **Docker** on the machine.
2. Unzip this folder and open a terminal inside it.
3. Install the setup tools and create your configuration:
   ```bash
   npm install
   npm run setup
   ```
   It asks for your admin email and a password (10+ characters), then writes `.env`
   with a hashed password, a random session key and a random database password.
4. Start everything:
   ```bash
   docker compose up -d --build
   ```
5. Open **http://localhost:3000** (or your server IP) for the website and **/admin** to sign in.

Useful commands: `docker compose logs -f web` (see logs), `docker compose down` (stop),
`docker compose up -d --build` (after changing code). Your database is kept in the `db-data` volume.

**Live domain and HTTPS:** point ujjaindia.in to the server and put a reverse proxy with SSL in front
of port 3000 (Caddy, Nginx + Certbot, or your host's panel). The admin login requires HTTPS on the live site.
To test over plain http://IP first, set `ADMIN_ALLOW_HTTP=true` in `.env`, then set it back.

---

## Option B: Node.js server + hosted database

1. Create a free PostgreSQL database at **Neon** (neon.tech) or **Supabase** and copy its connection string.
2. Unzip, then:
   ```bash
   npm install
   npm run setup
   ```
3. Open `.env`, paste the connection string into `DATABASE_URL` and clear `DATABASE_SSL` (leave it empty).
4. Create the tables and start:
   ```bash
   npm run db:init
   npm run build
   npm start
   ```
   Keep it running with PM2: `npx pm2 start "npm start" --name ujjaindia`.

## Option C: Vercel

1. Push this folder to your GitHub repository and import it at vercel.com.
2. In Project → Settings → Environment Variables, add every line from your `.env`
   (except `POSTGRES_PASSWORD`, `DATABASE_SSL` and `ADMIN_ALLOW_HTTP`), with `DATABASE_URL` from Neon or Supabase.
3. Deploy, then visit `/admin`. Note: Vercel limits uploads to about 4 MB, which matches the admin's image limit.

---

## Using the admin panel

Go to **/admin** and sign in.

- **Blog posts:** write in the editor (Markdown, with Preview), add a cover image, category, SEO title
  and meta description, then switch on **Published**. Drafts stay hidden.
- **Portfolio:** add projects with a cover image, summary, description, client, technologies and category.
- **Categories:** add, rename or delete categories for blog and portfolio.
- **Images:** upload images and paste the Markdown line shown under each image into a post.

Changes appear on the website straight away.

**Forgot the admin password?** Run `npm run setup` again, then restart (`docker compose up -d` or `npm start`).

## Contact form email

To receive enquiries by email, create a free **Resend** account, verify ujjaindia.in,
and fill in `RESEND_API_KEY` (and check `CONTACT_FROM_EMAIL`) in `.env`. Until then the form
shows a clear "temporarily unavailable" message with your phone and WhatsApp instead.

## Security checklist

- Never share `.env`. It holds your password hash, session key and database password.
- Use a strong, unique admin password.
- Keep `ADMIN_ALLOW_HTTP=false` on the live site.
- Back up the database regularly (`docker compose exec db pg_dump -U ujjaindia ujjaindia > backup.sql`).
