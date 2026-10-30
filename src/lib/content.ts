const u = (id: string, w = 1400) => `https://images.unsplash.com/${id}?w=${w}&q=75&auto=format&fit=crop`;

export const IMG = {
  team: u("photo-1522202176988-66273c2fd55f"),
  coworking: u("photo-1531482615713-2afd69097998"),
  office: u("photo-1559136555-9303baea8ebd"),
  code: u("photo-1517694712202-14dd9538aa97"),
  codeDark: u("photo-1555066931-4365d14bab8c"),
  analytics: u("photo-1551288049-bebda4e38f71"),
  dashboard: u("photo-1460925895917-afdab827c52f"),
  design: u("photo-1561070791-2526d30994b5"),
  focus: u("photo-1513258496099-48168024aec0"),
  seminar: u("photo-1524178232363-1fb2b075b655"),
  laptop: u("photo-1453928582365-b6ad33cbcf64"),
};

export const SERVICES = [
  {
    slug: "mobile-apps",
    title: "Mobile App Development",
    short: "Native-feeling iOS and Android apps built with Swift, Kotlin and React Native.",
    points: ["iOS & Android", "React Native & Flutter", "App Store launch", "Offline-first sync"],
    accent: "from-violet-500 to-fuchsia-500",
  },
  {
    slug: "web-platforms",
    title: "Web Platforms & SaaS",
    short: "Fast, scalable web products — from marketing sites to multi-tenant SaaS.",
    points: ["Next.js & React", "Dashboards & portals", "Payments & subscriptions", "SEO & Core Web Vitals"],
    accent: "from-cyan-400 to-blue-500",
  },
  {
    slug: "ai-solutions",
    title: "AI & Automation",
    short: "LLM assistants, document intelligence and workflow automation that actually ship.",
    points: ["AI copilots & chatbots", "RAG on your data", "Workflow automation", "Evaluation & guardrails"],
    accent: "from-emerald-400 to-teal-500",
  },
  {
    slug: "product-design",
    title: "Product Design (UI/UX)",
    short: "Research-led design systems and interfaces people enjoy using.",
    points: ["UX research", "Design systems", "Prototyping", "Usability testing"],
    accent: "from-amber-400 to-orange-500",
  },
  {
    slug: "cloud-devops",
    title: "Cloud & DevOps",
    short: "Reliable infrastructure, CI/CD and observability on AWS, GCP and Vercel.",
    points: ["Cloud architecture", "CI/CD pipelines", "Monitoring", "Cost optimisation"],
    accent: "from-sky-400 to-indigo-500",
  },
  {
    slug: "mvp",
    title: "MVP in 8 Weeks",
    short: "Validate your idea fast with a launch-ready product and a clear roadmap.",
    points: ["Discovery sprint", "Clickable prototype", "Production MVP", "Analytics from day one"],
    accent: "from-pink-500 to-rose-500",
  },
];

/* Sample case studies: concept projects that show the kind of work the studio does. */
export const WORK = [
  {
    slug: "lumen-lms",
    title: "Lumen LMS",
    tag: "EdTech · Web & Mobile",
    image: "/lumen-lms.jpg",
    summary: "A learning platform for schools, colleges and universities with attendance, parent portal and Urdu/RTL support.",
    challenge: "Institutions juggled separate tools for lessons, attendance, grading and parent communication.",
    solution: "One role-based platform for students, teachers, parents and admins, with at-risk detection, timetables and verifiable certificates — mobile-first and installable.",
    stack: ["Next.js 16", "Prisma", "Turso", "Tailwind CSS"],
    results: [["4", "user roles in one app"], ["2", "languages incl. RTL"], ["<120ms", "server response"]],
  },
  {
    slug: "pulse-analytics",
    title: "Pulse Analytics",
    tag: "SaaS · Dashboard",
    image: IMG.analytics,
    summary: "A real-time KPI dashboard concept for e-commerce teams.",
    challenge: "Teams exported spreadsheets every morning to understand yesterday's sales.",
    solution: "Live dashboards, anomaly alerts and shareable reports built on a streaming data pipeline.",
    stack: ["React", "Node.js", "PostgreSQL", "WebSockets"],
    results: [["Live", "data, no exports"], ["1-click", "shareable reports"], ["Mobile", "ready views"]],
  },
  {
    slug: "carely",
    title: "Carely",
    tag: "HealthTech · Mobile",
    image: IMG.focus,
    summary: "A patient companion app concept for appointments, reminders and secure messaging.",
    challenge: "Patients missed follow-ups and clinics spent hours on reminder calls.",
    solution: "Smart reminders, appointment booking and an encrypted chat with care teams.",
    stack: ["React Native", "Firebase", "Node.js"],
    results: [["iOS + Android", "one codebase"], ["Push", "smart reminders"], ["E2E", "encrypted chat"]],
  },
  {
    slug: "docsense-ai",
    title: "DocSense AI",
    tag: "AI · Automation",
    image: IMG.codeDark,
    summary: "An AI assistant concept that reads contracts and answers questions with citations.",
    challenge: "Legal teams spent days searching long documents for clauses.",
    solution: "Retrieval-augmented answers with source citations, plus clause extraction to spreadsheets.",
    stack: ["Python", "LLM APIs", "Vector search", "Next.js"],
    results: [["Cited", "answers only"], ["Bulk", "clause extraction"], ["Private", "deployment"]],
  },
];

export const PROCESS = [
  ["Discover", "Workshops to understand your users, goals and constraints. You get a scoped roadmap and fixed estimate."],
  ["Design", "Wireframes, a design system and clickable prototypes tested with real users."],
  ["Build", "Two-week sprints with demos, transparent boards and automated tests."],
  ["Launch & grow", "Store submission, monitoring, analytics and an ongoing improvement plan."],
];

export const INDUSTRIES = ["EdTech", "HealthTech", "FinTech", "E-commerce", "Logistics", "Real Estate", "SaaS", "Media"];

export const TECH = ["React", "Next.js", "React Native", "Flutter", "Swift", "Kotlin", "Node.js", "Python", "PostgreSQL", "AWS", "Vercel", "OpenAI", "Claude", "Figma"];

export const FAQS = [
  ["How much does an app cost?", "Most MVPs land between a few weeks and three months of work. After a free discovery call we send a fixed-scope estimate, so there are no surprises."],
  ["How long does it take?", "A focused MVP typically takes 6–10 weeks. Larger platforms are delivered in phases so you can launch early and keep improving."],
  ["Do I own the code?", "Yes. Full intellectual-property ownership and repository access transfer to you on delivery."],
  ["Do you offer support after launch?", "Yes — monthly care plans cover monitoring, updates, OS upgrades and new features."],
];
