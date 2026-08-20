# Crème de la Crème — Artisan Gelato

Marketing + lead-generation site for **Crème de la Crème / NG747 Ilinden**, an
artisan gelato producer in Ilinden, Skopje (North Macedonia), selling into
retail, HORECA and private label across Europe.

All copy, product photography, flavour descriptions and brand assets are taken
from the company's own material (`cremedelacremegelato.com`).

## Stack

- **Next.js 16** (App Router, React 19, TypeScript)
- **Tailwind CSS v4** — brand tokens + custom keyframes in `src/app/globals.css`
- **Motion** (`motion/react`) — scroll-linked sections, stacked cards, marquees, reveals
- **lucide-react** icons
- Fonts: **Nunito** (display) + **Figtree** (body) via `next/font`

## Funnel

Every primary CTA opens the **sample-kit request dialog** (`src/components/lead.tsx`).
Submissions `POST` to `/api/lead`, which validates, logs a structured `[LEAD]`
record (visible in Vercel logs) and — if `LEAD_WEBHOOK_URL` is set — forwards the
payload to a CRM webhook.

```
LEAD_WEBHOOK_URL=https://your-crm.example/webhook   # optional
```

## Structure

```
src/
  app/            layout (fonts, SEO, JSON-LD), page, api/lead
  components/     navbar · hero · drip-band · flavours · lanes · craft ·
                  moments · partners · gallery · visit · closer · lead · ui
  data/site.ts    single source of truth for all copy and content
  lib/utils.ts    cn()
public/
  brand/          logo, icon
  flavours/       7 product jars (+ small variants)
  photos/         plant, process, product and heritage photography
```

## Development

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm start
```
