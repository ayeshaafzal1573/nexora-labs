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

All copy, prices and estimator rates live in `src/lib/content.ts`.

## License
Proprietary — © 2026 Ayesha Afzal. All rights reserved.
