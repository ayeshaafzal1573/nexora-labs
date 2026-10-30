import Image from "next/image";
import Link from "next/link";
import { ENGAGEMENTS, FAQS, GUARANTEES, IMG, INDUSTRIES, PROCESS, SERVICES, TECH, WORK } from "@/lib/content";
import { Icon } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { CaseCard, CtaBand, FaqList, ServiceCard } from "@/components/sections";
import { Arrow, Button, Eyebrow, Heading, Tick } from "@/components/ui";

export default function Home() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 via-white to-white pt-32 pb-20 sm:pt-40">
        <div className="dot-grid absolute inset-0 [mask-image:linear-gradient(to_bottom,black_40%,transparent)]" />
        <div className="pointer-events-none absolute -top-40 -right-40 size-[600px] rounded-full bg-brand-200/60 blur-3xl" />
        <div className="pointer-events-none absolute top-40 -left-40 size-[400px] rounded-full bg-coral-100/70 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <Eyebrow>App · Web · AI development company</Eyebrow>
            <h1 className="mt-6 font-display text-[2.6rem] leading-[1.05] font-extrabold tracking-tight text-ink sm:text-6xl lg:text-[4.2rem]">
              We build apps that <span className="text-gradient">grow your business</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-body sm:text-xl">
              From idea to App Store in weeks. Our senior team designs, builds and launches mobile apps, web platforms and AI tools — with fixed quotes and zero surprises.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button href="/contact" size="lg">Get a free quote <Arrow /></Button>
              <Button href="/estimate" size="lg" variant="outline"><Icon name="clock" className="size-5 text-brand-600" /> Estimate cost in 60s</Button>
            </div>
            <ul className="mt-9 grid max-w-lg gap-3 sm:grid-cols-2">
              {["Fixed-price proposals", "NDA before we talk", "Weekly live demos", "You own 100% of the code"].map((x) => (
                <li key={x} className="flex items-center gap-2.5 text-sm font-semibold text-ink"><Tick /> {x}</li>
              ))}
            </ul>
          </div>

          <div className="relative mx-auto w-full max-w-xl">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] shadow-lift sm:aspect-square">
              <Image src={IMG.pair} alt="Product team collaborating on an app" fill priority sizes="(max-width: 1024px) 100vw, 600px" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-900/60 via-transparent to-transparent" />
              <div className="absolute inset-x-6 bottom-6 flex items-center gap-4 rounded-2xl bg-white/95 p-4 shadow-lift backdrop-blur">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-coral-500 text-white"><Icon name="rocket" className="size-6" /></span>
                <div className="min-w-0">
                  <div className="truncate font-display font-bold text-ink">Discovery → MVP in 8 weeks</div>
                  <div className="text-sm text-body">Design, build & launch with one team</div>
                </div>
              </div>
            </div>
            <div className="animate-float absolute -top-5 -left-4 rounded-2xl bg-white p-4 shadow-lift sm:-left-10">
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600"><Icon name="phone" /></span>
                <div>
                  <div className="text-xs text-body">Platforms</div>
                  <div className="font-display font-bold text-ink">iOS · Android · Web</div>
                </div>
              </div>
            </div>
            <div className="animate-float absolute top-1/3 -right-3 rounded-2xl bg-navy-900 p-4 text-white shadow-lift [animation-delay:1.5s] sm:-right-8">
              <div className="text-xs text-brand-200">Sprint progress</div>
              <div className="mt-2 flex items-end gap-1">
                {[40, 65, 50, 80, 70, 95].map((h, i) => <span key={i} className="w-3 rounded-sm bg-gradient-to-t from-brand-500 to-coral-400" style={{ height: h * 0.45 }} />)}
              </div>
              <div className="mt-2 text-sm font-bold">Release 1.2 shipped ✓</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Tech strip ── */}
      <section className="border-y border-line bg-white py-8">
        <p className="mb-6 text-center text-xs font-bold tracking-[0.25em] text-body uppercase">Built with the technology leaders trust</p>
        <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
          <div className="animate-marquee flex w-max gap-14">
            {[...TECH, ...TECH].map((t, i) => <span key={i} className="font-display text-2xl font-bold whitespace-nowrap text-navy-900/25">{t}</span>)}
          </div>
        </div>
      </section>

      {/* ── Services ── */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:py-28">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <Heading eyebrow="Our services" title={<>Everything you need to <span className="text-gradient">launch & scale</span></>} subtitle="One accountable team for strategy, design, development and growth." />
          <Button href="/services" variant="outline">View all services <Arrow /></Button>
        </Reveal>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 3) * 90}><ServiceCard s={s} /></Reveal>
          ))}
        </div>
      </section>

      {/* ── Estimator teaser ── */}
      <section className="px-5">
        <Reveal className="mx-auto grid max-w-7xl items-center gap-10 overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-brand-500 to-brand-700 p-8 text-white sm:p-14 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <Eyebrow light>Free tool</Eyebrow>
            <h2 className="mt-5 font-display text-3xl leading-tight font-extrabold sm:text-5xl">How much will your app cost?</h2>
            <p className="mt-4 max-w-lg text-lg text-white/80">Pick your platform and features and get an instant price range and timeline — no email required.</p>
            <Button href="/estimate" size="lg" className="mt-8">Try the cost estimator <Arrow /></Button>
          </div>
          <div className="rounded-3xl bg-white p-6 text-ink shadow-lift">
            <div className="text-sm font-semibold text-body">Example: Mobile app + payments + admin</div>
            <div className="mt-2 font-display text-4xl font-extrabold">$12,500 – $18,000</div>
            <div className="mt-1 text-sm text-body">≈ 10–13 weeks</div>
            <div className="mt-5 space-y-2.5">
              {["iOS & Android app", "Payments & subscriptions", "Admin dashboard", "Custom branded design"].map((x) => (
                <div key={x} className="flex items-center gap-2.5 text-sm font-semibold"><Tick /> {x}</div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* ── Work ── */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:py-28">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <Heading eyebrow="Case studies" title="Products we've designed & built" subtitle="Real problems, clean solutions, measurable results." />
          <Button href="/work" variant="outline">All case studies <Arrow /></Button>
        </Reveal>
        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <Reveal className="lg:col-span-2"><CaseCard w={WORK[0]!} large /></Reveal>
          {WORK.slice(1, 3).map((w, i) => <Reveal key={w.slug} delay={i * 100}><CaseCard w={w} /></Reveal>)}
        </div>
      </section>

      {/* ── Process ── */}
      <section className="relative overflow-hidden bg-navy-900 py-24 sm:py-28">
        <div className="dot-grid-light absolute inset-0" />
        <div className="pointer-events-none absolute -top-40 left-1/3 size-[500px] rounded-full bg-brand-500/25 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-5">
          <Reveal><Heading light center eyebrow="How we work" title="From first call to launch — clearly" subtitle="A proven 5-step process with full transparency at every stage." /></Reveal>
          <div className="mt-16 grid gap-5 md:grid-cols-5">
            {PROCESS.map(([title, body, when], i) => (
              <Reveal key={title} delay={i * 90}>
                <div className="relative h-full rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
                  <div className="flex items-center justify-between">
                    <span className="flex size-11 items-center justify-center rounded-2xl bg-coral-500 font-display text-lg font-extrabold text-white">{i + 1}</span>
                    <span className="text-xs font-semibold text-brand-200">{when}</span>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-white">{title}</h3>
                  <p className="mt-2 text-sm text-white/65">{body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Industries + why us ── */}
      <section className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 sm:py-28 lg:grid-cols-2">
        <Reveal>
          <Heading eyebrow="Industries" title="Experience across the industries that matter" subtitle="We understand the rules, users and integrations of your market." />
          <div className="mt-10 grid gap-3 sm:grid-cols-2">
            {INDUSTRIES.map((x) => (
              <div key={x.name} className="flex items-center gap-4 rounded-2xl border border-line bg-white p-4 shadow-card">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-coral-50 text-coral-500"><Icon name={x.icon} /></span>
                <div>
                  <div className="font-display font-bold text-ink">{x.name}</div>
                  <div className="text-sm text-body">{x.text}</div>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] shadow-lift">
              <Image src={IMG.team} alt="Our team at work" fill sizes="(max-width: 1024px) 100vw, 600px" className="object-cover" />
            </div>
            <div className="absolute -bottom-8 left-6 right-6 grid grid-cols-2 gap-3 sm:left-10 sm:right-10">
              {GUARANTEES.slice(0, 2).map(([t, b]) => (
                <div key={t} className="rounded-2xl bg-white p-4 shadow-lift">
                  <div className="flex items-center gap-2 font-display font-bold text-ink"><Icon name="shield" className="size-5 text-brand-600" /> {t}</div>
                  <div className="mt-1 text-xs text-body">{b}</div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* ── Engagement models ── */}
      <section className="bg-soft py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5">
          <Reveal><Heading center eyebrow="Engagement models" title="Flexible ways to work with us" subtitle="Transparent pricing that fits where your product is today." /></Reveal>
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {ENGAGEMENTS.map((e, i) => (
              <Reveal key={e.name} delay={i * 100}>
                <div className={`relative flex h-full flex-col rounded-[2rem] p-8 ${e.featured ? "bg-navy-900 text-white shadow-lift lg:-translate-y-4" : "border border-line bg-white shadow-card"}`}>
                  {e.featured && <span className="absolute -top-3.5 left-8 rounded-full bg-coral-500 px-4 py-1 text-xs font-bold text-white shadow-cta">Most popular</span>}
                  <h3 className="font-display text-xl font-bold">{e.name}</h3>
                  <p className={`mt-1 text-sm ${e.featured ? "text-white/60" : "text-body"}`}>{e.best}</p>
                  <div className="mt-6 font-display text-3xl font-extrabold">{e.price}</div>
                  <ul className="mt-6 flex-1 space-y-3">
                    {e.points.map((p) => <li key={p} className="flex gap-3 text-sm"><Tick light={e.featured} /> {p}</li>)}
                  </ul>
                  <Button href="/contact" variant={e.featured ? "cta" : "primary"} className="mt-8 w-full">Get started</Button>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-24 sm:py-28 lg:grid-cols-[1fr_1.4fr]">
        <Reveal>
          <Heading eyebrow="FAQ" title="Questions clients ask us" subtitle="Can't find your answer? We're one message away." />
          <Link href="/contact" className="mt-8 inline-flex items-center gap-2 font-semibold text-brand-600 hover:text-coral-500">Ask us anything <Arrow /></Link>
        </Reveal>
        <Reveal delay={100}><FaqList items={FAQS} /></Reveal>
      </section>

      <CtaBand />
    </>
  );
}
