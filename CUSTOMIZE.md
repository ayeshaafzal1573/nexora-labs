# Nayi agency ke liye customize kaise karein

Poori website **sirf 2 files** se chalti hai. Components ko haath lagane ki zaroorat nahi.

| File | Kya hai |
|---|---|
| `src/config/brand.ts` | Naam, logo, colors, font, contact, WhatsApp, currency, SEO, har page ka text, sections on/off |
| `src/config/content.ts` | Services, case studies, process, pricing plans, guarantees, industries, FAQs, estimator rates |

---

## ⏱ 10 minute mein rebrand (checklist)

### 1. Pehchaan: `brand.ts`
```ts
name: "Pixel Forge",
logoText: ["Pixel", "Forge"],   // doosra hissa brand color mein dikhta hai
logoMark: "P",                   // logo badge aur favicon ka letter
logoImage: "",                   // apna logo ho to "/logo.svg" (public/ folder mein rakhein)
tagline: "…",
```

### 2. Colors: sirf 3 hex codes
```ts
colors: {
  primary: "#0f9d76",  // links, icons, highlights
  accent:  "#7c3aed",  // sirf "Get a quote" jaise CTA buttons
  dark:    "#0b2a24",  // headings, dark sections, footer
},
```
Halki aur gehri shades, hover, gradients, favicon aur social share image sab inhi 3 colors se **khud ban jaate hain**.

> Tip: `accent` aisa color rakhein jo `primary` se alag aur tez ho, taake CTA buttons sab se pehle nazar aayein.

### 3. Font
```ts
headingFont: "jakarta" | "sora" | "manrope" | "poppins" | "outfit"
```

### 4. Contact & social
`email`, `phone`, `address`, `workingHours` aur `socials` (jo khaali ho wo nahi dikhega). WhatsApp button ke liye number Vercel env mein daalein (neeche dekhein).

### 5. Currency
Estimator ke rates `content.ts` mein **USD** mein likhe hain; `rate` unhe convert karta hai:
```ts
currency: { symbol: "Rs ", locale: "en-PK", rate: 280 }   // Pakistan
currency: { symbol: "AED ", locale: "en-AE", rate: 3.67 } // UAE
```
⚠️ Ye **text** wali qeematein khud nahi badaltin, inhe haath se update karein:
- `content.ts` → `SERVICES[].from`, `ENGAGEMENTS[].price`
- `brand.ts` → `copy.estimatorTeaser.examplePrice`, `copy.contact.budgets`

### 6. Sections on/off
```ts
features: {
  estimator: true,       // /estimate page + header link + home teaser
  pricing: false,        // band karte hi nav, footer, home aur sitemap se hat jata hai, /pricing → 404
  work: true,
  industries: true,
  faq: true,
  whatsappButton: true,
},
```

### 7. Text
`brand.ts` → `copy` mein har section ka text hai: hero, services, estimator teaser, work, process, industries, pricing, FAQ, CTA, about, contact, footer. Hero aur about ki tasveerein bhi yahin se badalti hain.

### 8. SEO
`brand.ts` → `seo.title`, `seo.description`, `seo.keywords`. Sitemap, robots, structured data aur social share image khud update ho jaate hain.

### 9. Content: `content.ts`
- **SERVICES**: har service ka apna page bana deti hai (`/services/<slug>`). `icon` ke options file ke upar `IconName` mein hain.
- **WORK**: case studies. Image ke liye URL ya `/public` ki file. Asli project na ho to `concept: true` lagayein.
- **PROCESS, ENGAGEMENTS, GUARANTEES, INDUSTRIES, TECH, FAQS**
- **ESTIMATOR**: platform base prices, feature costs, design/timeline multipliers (USD mein).

---

## Deploy (Vercel → Settings → Environment Variables)
| Variable | Kaam |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Agency ka domain (SEO/sitemap ke liye) |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Site pe dikhne wala email |
| `NEXT_PUBLIC_WHATSAPP` | `923001234567` format; khaali ho to button nahi dikhega |
| `RESEND_API_KEY` + `CONTACT_TO` | Quote form ki leads email pe (resend.com free) |
| `CONTACT_FROM` | Resend mein verified sender, jaise `Pixel Forge <hello@pixelforge.pk>` |

## Naye client ke liye recommended tareeqa
1. GitHub pe is repo ko **template** bana dein (Settings → Template repository).
2. Har client ke liye "Use this template" se naya repo banayein.
3. Sirf `brand.ts` + `content.ts` badlein → commit → Vercel pe import karein.

Is tarah har client ka code alag rehta hai, aur base template saaf bacha rehta hai.
