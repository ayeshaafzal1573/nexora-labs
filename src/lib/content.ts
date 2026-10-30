/*
 * All marketing copy and pricing lives here so the site can be updated without touching components.
 * Prices are starting points used by the estimator — adjust them to your real rates.
 */

const u = (id: string, w = 1400) => `https://images.unsplash.com/${id}?w=${w}&q=75&auto=format&fit=crop`;

export const SITE = {
  name: "Nexora Labs",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://nexora-labs.vercel.app",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hello@nexoralabs.dev",
  // International format without "+" or spaces, e.g. 923001234567. Empty hides the WhatsApp button.
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? "",
  tagline: "Apps, web platforms & AI products — designed, built and launched.",
};

export const IMG = {
  team: u("photo-1522202176988-66273c2fd55f"),
  pair: u("photo-1531482615713-2afd69097998"),
  office: u("photo-1559136555-9303baea8ebd"),
  code: u("photo-1517694712202-14dd9538aa97"),
  codeDark: u("photo-1555066931-4365d14bab8c"),
  analytics: u("photo-1551288049-bebda4e38f71"),
  dashboard: u("photo-1460925895917-afdab827c52f"),
  design: u("photo-1561070791-2526d30994b5"),
  focus: u("photo-1513258496099-48168024aec0"),
  seminar: u("photo-1524178232363-1fb2b075b655"),
  laptop: u("photo-1453928582365-b6ad33cbcf64"),
  writing: u("photo-1434030216411-0b793f4b4173"),
};

export type IconName = "phone" | "globe" | "spark" | "pen" | "cloud" | "rocket" | "cart" | "heart" | "bank" | "truck" | "book" | "home";

export type Service = {
  slug: string;
  icon: IconName;
  title: string;
  short: string;
  intro: string;
  image: string;
  from: string;
  deliverables: string[];
  tech: string[];
  outcomes: [string, string][];
  faqs: [string, string][];
};

export const SERVICES: Service[] = [
  {
    slug: "mobile-app-development",
    icon: "phone",
    title: "Mobile App Development",
    short: "iOS and Android apps that feel native, load fast and get great reviews.",
    intro: "From consumer apps to field-force tools, we design and build mobile products with React Native, Flutter, Swift and Kotlin — and handle store submission, analytics and updates after launch.",
    image: IMG.laptop,
    from: "$8,000",
    deliverables: ["iOS & Android apps from one codebase", "Push notifications & deep links", "In-app payments & subscriptions", "Offline mode & background sync", "App Store & Play Store launch", "Crash reporting & analytics"],
    tech: ["React Native", "Flutter", "Swift", "Kotlin", "Firebase", "Expo"],
    outcomes: [["2 platforms", "from a single codebase"], ["8–12 weeks", "typical MVP timeline"], ["100%", "code ownership"]],
    faqs: [
      ["Native or cross-platform?", "For most products cross-platform (React Native or Flutter) gives native performance at roughly half the cost. We recommend fully native only when you need deep device features."],
      ["Do you publish to the stores?", "Yes — we prepare listings, screenshots and privacy forms, and handle review feedback until your app is live."],
    ],
  },
  {
    slug: "web-development",
    icon: "globe",
    title: "Web Apps & SaaS",
    short: "Fast, secure web platforms — from marketing sites to multi-tenant SaaS.",
    intro: "We build web products that load in milliseconds, rank on Google and scale with your business: customer portals, dashboards, marketplaces and subscription SaaS.",
    image: IMG.dashboard,
    from: "$5,000",
    deliverables: ["Responsive web apps & portals", "Admin dashboards & CMS", "Payments, subscriptions & invoicing", "Role-based access & SSO", "SEO & Core Web Vitals", "APIs & third-party integrations"],
    tech: ["Next.js", "React", "Node.js", "PostgreSQL", "Prisma", "Stripe"],
    outcomes: [["<1s", "page loads"], ["90+", "Lighthouse scores"], ["SEO-ready", "from day one"]],
    faqs: [
      ["Can you take over an existing project?", "Yes. We start with a short code audit, fix the riskiest issues first and then continue feature work."],
      ["Where is it hosted?", "Wherever suits you — Vercel, AWS, Google Cloud or your own servers. You always own the accounts."],
    ],
  },
  {
    slug: "ai-development",
    icon: "spark",
    title: "AI & Automation",
    short: "AI assistants, document intelligence and automations that save real hours.",
    intro: "We turn AI hype into working software: chatbots trained on your knowledge base, document extraction, smart search and workflow automation — with guardrails, evaluation and cost control.",
    image: IMG.codeDark,
    from: "$6,000",
    deliverables: ["AI chat assistants on your data", "Document & invoice extraction", "Semantic search (RAG)", "Workflow & email automation", "AI features inside existing apps", "Evaluation, safety & cost monitoring"],
    tech: ["OpenAI", "Claude", "LangChain", "Python", "Vector DBs", "n8n"],
    outcomes: [["Hours → minutes", "for repetitive tasks"], ["Cited", "answers from your data"], ["Private", "deployment options"]],
    faqs: [
      ["Is our data safe?", "Yes. We use enterprise APIs that don't train on your data, and can deploy fully private models when required."],
      ["How do you measure quality?", "Every AI feature ships with an evaluation set, so accuracy is measured — not guessed — before and after launch."],
    ],
  },
  {
    slug: "ui-ux-design",
    icon: "pen",
    title: "UI/UX & Product Design",
    short: "Research-led interfaces and design systems people enjoy using.",
    intro: "Good design is the cheapest way to improve conversion. We research your users, map journeys and design clean, accessible interfaces — then hand over a design system your team can grow.",
    image: IMG.design,
    from: "$2,500",
    deliverables: ["User research & interviews", "User flows & wireframes", "High-fidelity UI in Figma", "Clickable prototypes", "Design systems & components", "Usability testing"],
    tech: ["Figma", "FigJam", "Maze", "Framer"],
    outcomes: [["Higher", "conversion & retention"], ["Faster", "development handoff"], ["WCAG", "accessible by default"]],
    faqs: [
      ["Can you redesign our existing product?", "Yes — we audit what you have, prioritise the biggest UX problems and redesign in stages so nothing breaks."],
      ["Do we get the Figma files?", "Always. You get full ownership of all design files and assets."],
    ],
  },
  {
    slug: "ecommerce-development",
    icon: "cart",
    title: "E-commerce Development",
    short: "High-converting online stores on Shopify or fully custom.",
    intro: "We build stores that sell: fast product pages, smooth checkout, local and international payments, and the analytics to grow — on Shopify or a custom headless stack.",
    image: IMG.analytics,
    from: "$3,500",
    deliverables: ["Shopify & headless storefronts", "Custom checkout & payment gateways", "Inventory & order management", "Multi-currency & multi-language", "Marketing integrations & pixels", "Speed & conversion optimisation"],
    tech: ["Shopify", "Next.js", "Stripe", "WooCommerce", "Klaviyo"],
    outcomes: [["Faster", "checkout flows"], ["Local + global", "payment options"], ["Data-driven", "growth"]],
    faqs: [
      ["Shopify or custom?", "Shopify is perfect for most stores. Go custom when you need unique checkout logic, marketplaces or deep integrations."],
      ["Can you migrate our store?", "Yes — products, customers, orders and SEO redirects are migrated without losing rankings."],
    ],
  },
  {
    slug: "mvp-development",
    icon: "rocket",
    title: "MVP for Startups",
    short: "Launch a market-ready MVP in 8–10 weeks and start learning from users.",
    intro: "Built for founders: we scope the smallest product that proves your idea, design it, build it and launch it — with analytics wired in so your next decision is based on data.",
    image: IMG.pair,
    from: "$7,500",
    deliverables: ["Discovery & scope workshop", "Clickable prototype for investors", "Production-ready MVP", "Analytics & feedback loops", "Launch support", "Post-launch roadmap"],
    tech: ["Next.js", "React Native", "Supabase", "Stripe", "PostHog"],
    outcomes: [["8–10 weeks", "to launch"], ["Investor-ready", "prototype in week 2"], ["Scales", "beyond the MVP"]],
    faqs: [
      ["Can you sign an NDA?", "Of course — we sign an NDA before you share any details about your idea."],
      ["What happens after launch?", "We stay on a flexible monthly plan to iterate on feedback, or hand over to your in-house team with full documentation."],
    ],
  },
];

export const INDUSTRIES: { icon: IconName; name: string; text: string }[] = [
  { icon: "book", name: "Education", text: "LMS, school ERPs, parent apps" },
  { icon: "heart", name: "Healthcare", text: "Telehealth, booking, records" },
  { icon: "bank", name: "Fintech", text: "Wallets, lending, dashboards" },
  { icon: "cart", name: "Retail & E-commerce", text: "Stores, loyalty, marketplaces" },
  { icon: "truck", name: "Logistics", text: "Tracking, fleet, delivery apps" },
  { icon: "home", name: "Real Estate", text: "Listings, CRM, property portals" },
];

export type CaseStudy = {
  slug: string;
  title: string;
  client: string;
  tag: string;
  concept?: boolean;
  image: string;
  summary: string;
  challenge: string;
  solution: string;
  features: string[];
  stack: string[];
  results: [string, string][];
  link?: string;
};

export const WORK: CaseStudy[] = [
  {
    slug: "lumen-lms",
    title: "Lumen LMS",
    client: "EdTech platform",
    tag: "Web · Mobile · EdTech",
    image: "/lumen-lms.jpg",
    summary: "A complete learning platform for schools, colleges and universities — with attendance, parent portal and Urdu/RTL support.",
    challenge: "Institutions juggled separate tools for lessons, attendance, grading and parent communication, and their old LMS felt slow and cluttered on phones.",
    solution: "One role-based platform for students, teachers, parents and admins. Teachers take attendance in seconds, parents get absence alerts, and at-risk students are flagged automatically.",
    features: ["4 user roles", "Attendance & timetables", "Auto-graded quizzes", "Parent portal", "English & Urdu (RTL)", "Installable PWA"],
    stack: ["Next.js 16", "Prisma", "Turso", "Tailwind CSS", "Vercel"],
    results: [["4", "roles in one app"], ["2", "languages incl. RTL"], ["<120ms", "server response"]],
    link: "https://lumen-lms-nine.vercel.app/",
  },
  {
    slug: "pulse-analytics",
    title: "Pulse Analytics",
    client: "Concept project",
    concept: true,
    tag: "SaaS · Dashboard",
    image: IMG.analytics,
    summary: "A real-time KPI dashboard concept for e-commerce teams.",
    challenge: "Teams exported spreadsheets every morning to understand yesterday's sales.",
    solution: "Live dashboards, anomaly alerts and shareable reports on a streaming data pipeline.",
    features: ["Live KPIs", "Anomaly alerts", "Shareable reports", "Mobile views"],
    stack: ["React", "Node.js", "PostgreSQL", "WebSockets"],
    results: [["Live", "data, no exports"], ["1-click", "reports"], ["Mobile", "ready"]],
  },
  {
    slug: "carely",
    title: "Carely",
    client: "Concept project",
    concept: true,
    tag: "Mobile · Healthcare",
    image: IMG.focus,
    summary: "A patient companion app concept for appointments, reminders and secure messaging.",
    challenge: "Patients missed follow-ups and clinics spent hours on reminder calls.",
    solution: "Smart reminders, appointment booking and encrypted chat with care teams.",
    features: ["Booking", "Smart reminders", "Secure chat", "Health records"],
    stack: ["React Native", "Firebase", "Node.js"],
    results: [["iOS + Android", "one codebase"], ["Push", "reminders"], ["E2E", "encrypted chat"]],
  },
  {
    slug: "docsense-ai",
    title: "DocSense AI",
    client: "Concept project",
    concept: true,
    tag: "AI · Automation",
    image: IMG.codeDark,
    summary: "An AI assistant concept that reads contracts and answers questions with citations.",
    challenge: "Legal teams spent days searching long documents for clauses.",
    solution: "Retrieval-augmented answers with source citations, plus clause extraction to spreadsheets.",
    features: ["Cited answers", "Clause extraction", "Bulk upload", "Private deployment"],
    stack: ["Python", "LLM APIs", "Vector search", "Next.js"],
    results: [["Cited", "answers only"], ["Bulk", "extraction"], ["Private", "hosting"]],
  },
];

export const PROCESS: [string, string, string][] = [
  ["Discovery call", "Free 30-minute call to understand your goals, users and budget.", "Day 1"],
  ["Proposal & estimate", "Fixed scope, timeline and price — in writing, within 3 days.", "Day 3"],
  ["Design sprint", "Wireframes and a clickable prototype you can test with real users.", "Week 1–2"],
  ["Build in sprints", "Two-week sprints with live demos and a shared progress board.", "Week 3+"],
  ["Launch & support", "Store/web launch, monitoring and an optional care plan.", "Go live"],
];

export const ENGAGEMENTS = [
  {
    name: "Fixed-scope project",
    best: "Best for MVPs & defined projects",
    price: "From $3,500",
    points: ["Fixed price & timeline", "Milestone-based payments", "Weekly demos", "30 days free bug-fix warranty"],
    featured: false,
  },
  {
    name: "Dedicated product team",
    best: "Best for growing products",
    price: "From $4,500 / month",
    points: ["PM + designer + engineers", "Flexible monthly scope", "Daily async updates", "Scale up or down any month"],
    featured: true,
  },
  {
    name: "Care & growth plan",
    best: "Best after launch",
    price: "From $800 / month",
    points: ["Monitoring & uptime alerts", "OS & security updates", "Small features each month", "Priority support"],
    featured: false,
  },
];

export const GUARANTEES = [
  ["Fixed quotes", "No hourly surprises — the price we agree is the price you pay."],
  ["You own everything", "Code, designs and accounts are 100% yours from day one."],
  ["NDA first", "We sign a non-disclosure agreement before you share your idea."],
  ["30-day warranty", "Any bug found within 30 days of launch is fixed free of charge."],
];

export const TECH = ["React", "Next.js", "React Native", "Flutter", "Swift", "Kotlin", "Node.js", "Python", "PostgreSQL", "AWS", "Vercel", "OpenAI", "Claude", "Stripe", "Shopify", "Figma"];

export const FAQS: [string, string][] = [
  ["How much does it cost to build an app?", "Most projects start between $5,000 and $25,000 depending on platforms, features and design. Use our estimator for an instant range, then we'll send a fixed quote after a free call."],
  ["How long will my project take?", "A focused MVP usually takes 6–10 weeks. Bigger platforms are delivered in phases so you can launch early and grow."],
  ["Will I own the source code?", "Yes. You get full intellectual-property ownership, repository access and all design files."],
  ["Do you work with clients outside Pakistan?", "Yes — we work with clients in the US, UK, Middle East and Europe, with overlapping working hours and English communication."],
  ["What if I only have an idea?", "That's the perfect time to talk. Our discovery sprint turns an idea into a clear scope, prototype and roadmap."],
  ["Do you provide support after launch?", "Yes — our care plans cover monitoring, updates, new features and priority support."],
];

/* ── Estimator ─────────────────────────────────────────────────── */

export const ESTIMATOR = {
  platforms: [
    { id: "web", label: "Web app", base: 5000 },
    { id: "mobile", label: "Mobile app (iOS + Android)", base: 8000 },
    { id: "both", label: "Web + mobile", base: 12000 },
    { id: "ai", label: "AI solution", base: 6000 },
    { id: "store", label: "E-commerce store", base: 3500 },
  ],
  features: [
    { id: "auth", label: "User accounts & login", cost: 800 },
    { id: "payments", label: "Payments & subscriptions", cost: 1800 },
    { id: "admin", label: "Admin dashboard", cost: 2200 },
    { id: "chat", label: "Chat & notifications", cost: 1600 },
    { id: "maps", label: "Maps & location", cost: 1200 },
    { id: "ai", label: "AI features", cost: 2500 },
    { id: "booking", label: "Booking & calendar", cost: 1400 },
    { id: "multi", label: "Multi-language", cost: 900 },
    { id: "integrations", label: "Third-party integrations", cost: 1500 },
  ],
  design: [
    { id: "template", label: "Clean & simple", factor: 1 },
    { id: "custom", label: "Custom branded", factor: 1.2 },
    { id: "premium", label: "Premium with motion", factor: 1.4 },
  ],
  timeline: [
    { id: "flex", label: "Flexible", factor: 0.95 },
    { id: "standard", label: "Standard", factor: 1 },
    { id: "rush", label: "ASAP", factor: 1.25 },
  ],
};
