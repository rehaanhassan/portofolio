# Rehaan — Photography & Videography Portfolio

Premium portfolio site for an independent UK photographer and videographer.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS
- Motion (React)
- Lucide React
- Resend (contact form)
- pnpm

## Getting started

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL for SEO / OG |
| `RESEND_API_KEY` | Server-only Resend API key |
| `CONTACT_TO_EMAIL` | Inbox for enquiries |
| `CONTACT_FROM_EMAIL` | Verified Resend from address |

Without `RESEND_API_KEY`, the contact API still validates payloads and returns success while logging the enquiry server-side — useful for local development.

## Replacing mock media

All temporary assets live under:

- `public/images/` — hero, portfolio, about, services, showreel poster, cinematic, OG
- `public/videos/showreel/showreel.mp4` — homepage showreel
- `public/videos/portfolio/` — optional muted hover previews

Mock SVGs are clearly labelled. Swap filenames referenced in `src/data/portfolio.ts` and section components when original media is ready.

## Scripts

```bash
pnpm dev
pnpm lint
pnpm exec tsc --noEmit
pnpm build
pnpm start
```