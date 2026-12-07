# Charge City website

Marketing site for [Charge City](https://chargecity.co) (Coulomb EV Solutions Pvt Ltd), built with Next.js 16, React 19, Tailwind CSS v4 and Framer Motion.

Project conventions (design tokens, components, forms, SEO) are in [AGENTS.md](AGENTS.md).

## Develop

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Copy `.env.example` to `.env.local` and fill in the EmailJS values so the contact and franchise forms can send.

## Deploy on Render

Create a **Web Service** (not a Static Site) from this repo:

| Setting | Value |
|---|---|
| Runtime | Node |
| Build command | `npm ci && npm run build` |
| Start command | `npm start` |

Add these environment variables in the service's **Environment** tab:

- `NEXT_PUBLIC_EMAILJS_SERVICE_ID`
- `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`
- `NEXT_PUBLIC_EMAILJS_FRANCHISE_TEMPLATE_ID`
- `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`

They're read at build time, so redeploy after changing them. The build also generates `sitemap.xml` and `robots.txt`.

## Structure

```
app/            Routes (App Router). Old Wix URLs are rewritten in next.config.js.
components/
  sections/     Page sections (navbar, footer, hero, …)
  ui/           Primitives (Button, animations, headings, JSON-LD)
  forms/        Enquiry and franchise forms (react-hook-form + zod + EmailJS)
  product/      Product cards
content/legal/  Privacy, refund and terms text
lib/            Site details, charger catalogue, metadata and EmailJS helpers
public/         Images and product brochures
```
