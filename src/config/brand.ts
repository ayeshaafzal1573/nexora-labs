/*
 * ─────────────────────────────────────────────────────────────────────────────
 *  BRAND CONFIG — change this file to rebrand the whole site for a new agency.
 *  Services, projects, pricing and FAQs live in ./content.ts.
 *  See CUSTOMIZE.md in the project root for a step-by-step guide.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const BRAND = {
  /* ── Identity ───────────────────────────────────────────────────────────── */
  name: "Nexora Labs",
  // The logo text is split so the second part can be tinted with the brand colour.
  logoText: ["Nexora", "Labs"] as [string, string],
  // Letter(s) inside the logo badge. Ignored when `logoImage` is set.
  logoMark: "N",
  // Optional: path to an image in /public (e.g. "/logo.svg"). Replaces the badge + text.
  logoImage: "",
  tagline: "Apps, web platforms & AI products — designed, built and launched.",

  /* ── Colours ────────────────────────────────────────────────────────────────
   * Three hex colours generate the full palette (light tints, hovers, gradients).
   *  primary: links, icons, highlights   accent: call-to-action buttons only
   *  dark:    headings, dark sections and the footer
   */
  colors: {
    primary: "#3d63ff",
    accent: "#ff6a2c",
    dark: "#0a1633",
  },

  /* Heading font: "jakarta" | "sora" | "manrope" | "poppins" | "outfit". Body text is Inter. */
  headingFont: "jakarta" as "jakarta" | "sora" | "manrope" | "poppins" | "outfit",

  /* ── Contact ────────────────────────────────────────────────────────────── */
  // Your domain. On Vercel, the production domain is used automatically when this env var is not set.
  url: (process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "https://nexora-labs.vercel.app")).replace(/\/$/, ""),
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hello@nexoralabs.dev",
  phone: "",
  // International format without "+" or spaces, e.g. 923001234567. Empty hides the WhatsApp button.
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? "",
  whatsappMessage: "Hi! I'd like to discuss a project.",
  address: "",
  workingHours: "Mon–Fri · overlaps US, UK & GCC",
  socials: {
    linkedin: "",
    instagram: "",
    x: "",
    github: "",
    behance: "",
    dribbble: "",
  },

  /* ── Money ──────────────────────────────────────────────────────────────── */
  // Used by the cost estimator. Estimator rates in content.ts are written in USD; `rate` converts them.
  // e.g. Pakistan: { symbol: "Rs ", locale: "en-PK", rate: 280 }   UAE: { symbol: "AED ", locale: "en-AE", rate: 3.67 }
  currency: { symbol: "$", locale: "en-US", rate: 1 },

  /* ── Sections on/off ────────────────────────────────────────────────────── */
  features: {
    estimator: true, // /estimate page, header link and home teaser
    pricing: true, // /pricing page and the engagement models on home
    work: true, // /work case studies and the home showcase
    industries: true,
    faq: true,
    whatsappButton: true, // still needs `whatsapp` above
  },

  /* ── SEO ────────────────────────────────────────────────────────────────── */
  seo: {
    title: "Nexora Labs — Mobile App, Web & AI Development Company",
    description:
      "We design and build mobile apps, web platforms, e-commerce stores and AI solutions for startups and businesses. Fixed quotes, 100% code ownership, launch in weeks.",
    keywords: ["app development company", "mobile app development", "web development agency", "AI development", "MVP development", "UI/UX design"],
  },

  /* ── Page copy ──────────────────────────────────────────────────────────── */
  copy: {
    hero: {
      eyebrow: "App · Web · AI development company",
      title: "We build apps that",
      highlight: "grow your business",
      subtitle:
        "From idea to App Store in weeks. Our senior team designs, builds and launches mobile apps, web platforms and AI tools — with fixed quotes and zero surprises.",
      primaryCta: "Get a free quote",
      secondaryCta: "Estimate cost in 60s",
      trust: ["Fixed-price proposals", "NDA before we talk", "Weekly live demos", "You own 100% of the code"],
      image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=1400&q=75&auto=format&fit=crop",
      imageAlt: "Product team collaborating on an app",
      badgeTitle: "Discovery → MVP in 8 weeks",
      badgeText: "Design, build & launch with one team",
      floatLabel: "Platforms",
      floatValue: "iOS · Android · Web",
      progressLabel: "Sprint progress",
      progressValue: "Release 1.2 shipped ✓",
    },
    techStrip: "Built with the technology leaders trust",
    services: { eyebrow: "Our services", title: "Everything you need to", highlight: "launch & scale", subtitle: "One accountable team for strategy, design, development and growth." },
    estimatorTeaser: {
      title: "How much will your app cost?",
      subtitle: "Pick your platform and features and get an instant price range and timeline — no email required.",
      exampleLabel: "Example: Mobile app + payments + admin",
      examplePrice: "$12,500 – $18,000",
      exampleWeeks: "≈ 10–13 weeks",
      exampleItems: ["iOS & Android app", "Payments & subscriptions", "Admin dashboard", "Custom branded design"],
    },
    work: { eyebrow: "Case studies", title: "Products we've designed & built", subtitle: "Real problems, clean solutions, measurable results." },
    process: { eyebrow: "How we work", title: "From first call to launch — clearly", subtitle: "A proven 5-step process with full transparency at every stage." },
    industries: { eyebrow: "Industries", title: "Experience across the industries that matter", subtitle: "We understand the rules, users and integrations of your market.", image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1400&q=75&auto=format&fit=crop" },
    pricing: { eyebrow: "Engagement models", title: "Flexible ways to work with us", subtitle: "Transparent pricing that fits where your product is today." },
    faq: { eyebrow: "FAQ", title: "Questions clients ask us", subtitle: "Can't find your answer? We're one message away." },
    cta: {
      eyebrow: "Free consultation",
      title: "Ready to turn your idea into a product?",
      subtitle: "Get a fixed-price proposal in 3 days. No commitment, no hard sell — just a clear plan.",
      primary: "Get my free quote",
      secondary: "Estimate the cost",
    },
    about: {
      title: "A product team you'll",
      highlight: "love working with",
      subtitle: "We're a studio of designers and engineers who help startups and businesses turn ideas into products that customers use every day.",
      story: "We started because great ideas deserve better than missed deadlines and half-finished code. Our promise is simple:",
      storyHighlight: "clear plans, honest prices and products people love.",
      images: [
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=900&q=75&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=900&q=75&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=900&q=75&auto=format&fit=crop",
      ],
      values: [
        ["Client-first", "We measure success by your business results, not lines of code."],
        ["Radical transparency", "Shared boards, weekly demos and honest estimates — always."],
        ["Craft & quality", "Clean architecture, automated tests and pixel-perfect interfaces."],
        ["Long-term partners", "Most clients stay with us long after their first launch."],
      ] as [string, string][],
    },
    contact: {
      title: "Let's build your",
      highlight: "next product",
      subtitle: "Share a few details and get a fixed-price proposal within 3 days. Zero commitment.",
      bullets: ["Reply within one business day", "Free 30-minute strategy call", "Fixed-price proposal in 3 days", "NDA available before you share details"],
      successSteps: ["We review your project details", "You get an email to book your free call", "Fixed-price proposal within 3 days"],
      budgets: ["Under $5k", "$5k – $15k", "$15k – $30k", "$30k – $60k", "$60k+"],
      timelines: ["ASAP", "1–3 months", "3–6 months", "Just exploring"],
    },
    footer: {
      blurb: "A product studio for startups and growing businesses worldwide.",
      badges: ["NDA on request", "Fixed quotes", "100% code ownership"],
      credit: "Designed & built in-house with Next.js",
    },
  },
};

export type Brand = typeof BRAND;
