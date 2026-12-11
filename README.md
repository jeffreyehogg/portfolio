# Jeff Hogg — Software Engineering Portfolio

Personal software engineering portfolio at [jeffhogg.com](https://www.jeffhogg.com), built with **Astro 5**, **TypeScript**, and **Tailwind CSS v4**, deployed on **Cloudflare Workers**.

## Architecture

- **Static-First Delivery:** All pages (`/`, `/portfolio`, `/about`, `/contact`, `/donate`, `/tend`, `/aura`, `/algoquest`, `/robots.txt`, `/sitemap.xml`) are prerendered at build time and served from Cloudflare Workers Static Assets with zero client framework runtime.
- **On-Demand Edge Endpoint:** `POST /api/contact` runs on Cloudflare Workers with **Cloudflare Turnstile** server-side verification, **Zod** validation, and **Resend** email delivery.
- **Edge Headers & Redirects:** Security headers and redirects live in [public/_headers](public/_headers) and [public/_redirects](public/_redirects).

## Scripts

```bash
pnpm dev        # Local Astro dev server
pnpm typecheck  # astro check && tsc --noEmit
pnpm build      # Production build (dist/)
pnpm preview    # Preview production build
pnpm deploy     # Build and deploy to Cloudflare Workers via Wrangler
```

## Environment Variables

Copy `.env.example` to `.env.local` for local development. In production, store secrets on the Cloudflare Worker:

- `PUBLIC_TURNSTILE_SITEKEY` — Cloudflare Turnstile sitekey
- `TURNSTILE_SECRET` — Cloudflare Turnstile secret key (Worker secret)
- `TURNSTILE_HOSTNAMES` — Comma-separated allowed hostnames (`www.jeffhogg.com,jeffhogg.com`)
- `RESEND_API_KEY` — Resend API key (Worker secret)
- `RESEND_EMAIL_TO` — Destination email address for contact submissions
