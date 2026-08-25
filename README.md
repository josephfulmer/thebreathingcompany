# Breathe — breathwork business site

A self-contained site: home page, workshops calendar with booking, blog, and
an admin panel to manage all of it. Everything runs from this one codebase —
there's no Calendly, Squarespace, Mailchimp, or other subscription in the
stack. The only recurring costs are the server you run it on and the domain
name.

**What "owning the stack" means here:**
- **Booking calendar** — built in, stored in your own SQLite database file.
  No per-booking or per-seat fee to anyone.
- **Email** — sent over plain SMTP using credentials from *your own* mailbox
  or mail server. Not a marketing platform, just email.
- **Blog & content** — stored in the same database, edited from `/admin`.
- **Hosting** — you choose. A cheap VPS (DigitalOcean, Hetzner, etc.),
  a Node-friendly host, or your own hardware all work the same way.

## Local development

```bash
npm install
cp .env.example .env.local     # then fill in the values
npm run seed                   # adds two sample workshops + one blog post
npm run dev
```

Visit `http://localhost:3000`. Log into `/admin` with the `ADMIN_PASSWORD`
you set in `.env.local`.

## How the pieces work

- **Database**: `better-sqlite3` writes to `data/app.db`, a single file. No
  separate database server to run or pay for. Back it up by copying that
  file (or the whole `data/` folder).
- **Admin auth**: one password (`ADMIN_PASSWORD`), stored nowhere but your
  environment variables. Logging in sets a signed cookie — no third-party
  auth provider.
- **Email**: `lib/mail.js` uses `nodemailer` over standard SMTP. Point it at
  any mailbox on your domain — see "Setting up email" below. If SMTP isn't
  configured yet, bookings still work and the email content is logged to the
  server console instead of sent, so nothing breaks during setup.
- **Booking logic**: capacity is checked against confirmed bookings at
  submit time (`app/api/bookings/route.js`), so a workshop can't be
  overbooked.

## Setting up email (no SaaS required)

You need SMTP credentials — a host, port, username, and password that let a
server send mail "from" your domain. You almost certainly already have
these if you have business email. Common sources:

- **A mailbox you already pay for** (Google Workspace, Microsoft 365, your
  registrar's included email) — every one of these exposes SMTP settings in
  its account security/app-password settings.
- **A cheap dedicated option** if you don't have business email yet: Migadu
  or Zoho Mail both offer inexpensive plain mailboxes on your own domain
  with no automation/marketing upsell.
- **Fully self-hosted**: run Postfix on the same VPS as the site. More setup
  (SPF/DKIM/reverse DNS, and mail server IP reputation is finicky), but zero
  reliance on anyone else.

Whichever you pick, put the host/port/user/password into your environment
variables (see `.env.example`). Set up SPF and DKIM records for your domain
pointing at whichever mailbox/server you use — this is what keeps your
booking confirmations out of spam, and your DNS provider's dashboard will
walk you through it.

## Deploying to your own server

This is a standard Node.js app, so any VPS works:

1. Provision a small VPS (1 vCPU / 1–2 GB RAM is plenty for this).
2. Install Node.js 20+.
3. Clone/copy this project onto the server.
4. `npm install && npm run build`
5. Set your environment variables (either a `.env.local` file, or real
   env vars — check your host's docs). Use the real `ADMIN_PASSWORD`,
   `SESSION_SECRET`, and SMTP settings, not the example ones.
6. `npm run seed` once, to create the database and (optionally) sample
   content — then edit/delete the samples from `/admin`.
7. Run it with a process manager so it restarts on crash/reboot, e.g.:
   ```bash
   npm install -g pm2
   pm2 start npm --name breathe -- start
   pm2 save
   pm2 startup
   ```
8. Put Caddy or Nginx in front of it for HTTPS and to map port 80/443 to
   the app's port 3000. Caddy is the simplest — a two-line Caddyfile gets
   you free automatic HTTPS:
   ```
   yourdomain.com {
       reverse_proxy localhost:3000
   }
   ```
9. Point your domain's DNS A record at the VPS's IP address.

**Backups**: the entire site's data is the `data/app.db` file. A daily cron
job that copies it somewhere (or `rsync`s it off-server) is a complete
backup strategy.

**Updates**: since you own the code, review `npm outdated` periodically —
especially Next.js itself, which gets occasional security patches.

## Admin panel

Go to `/admin`, log in with `ADMIN_PASSWORD`, and you can:
- Add/remove workshops (date, time, capacity, price, location)
- View all bookings per workshop, and cancel one if needed
- Write and publish blog posts (Markdown supported in the content field)

## Project structure

```
app/
  page.js                 home page
  workshops/               list + [slug] detail & booking form
  blog/                    list + [slug] post
  admin/                   login + dashboard
  api/                     all backend routes (workshops, bookings, blog, auth)
lib/
  db.js                    SQLite connection + schema
  mail.js                  SMTP sending + email templates
  auth.js                  admin session cookie signing/verification
components/                shared UI (nav, footer, booking form, hero visual)
data/                      app.db lives here at runtime (not checked into git)
```
