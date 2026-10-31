# Nexora Labs — Agency Website

A conversion-focused marketing site for an app, web and AI development studio. Built with Next.js 16, React 19 and Tailwind CSS 4.

## Lead-generation features
- **Interactive cost estimator** (`/estimate`) with a live price range and timeline, which hands the result to the quote form.
- **Two-step quote form** (`/contact`), with honeypot spam protection. When email is configured, each lead goes to your inbox and the client gets an auto-reply.
- **Six service landing pages** (`/services/[slug]`), each with deliverables, tech stack, process, FAQs and a pre-filled quote link.
- **Case studies**, a **pricing** page with engagement models, and a floating **WhatsApp** button.
- **SEO:** per-page metadata, sitemap, robots, a generated social share image and ProfessionalService structured data.

## Run
```bash
npm install
cp .env.example .env
npm run dev
```

## Configure (Vercel → Settings → Environment Variables)
| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Your domain, used for SEO and the sitemap |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Email shown on the site |
| `NEXT_PUBLIC_WHATSAPP` | WhatsApp number such as `923001234567`; leave it empty to hide the button |
| `RESEND_API_KEY`, `CONTACT_TO` | Deliver leads by email (free key at resend.com) |
| `CONTACT_FROM` | Verified sender address, once your domain is set up in Resend |

## White-label template
The whole site is driven by two files, so it can be rebranded for any agency in minutes:
- `src/config/brand.ts`: name, logo, three brand colours (the full palette is derived from them), heading font, contact details, currency, SEO, all page copy and section toggles.
- `src/config/content.ts`: services, case studies, pricing, process, FAQs and estimator rates.

See **[CUSTOMIZE.md](CUSTOMIZE.md)** for the step-by-step guide.

## License
Proprietary — © 2026 Ayesha Afzal. All rights reserved.
