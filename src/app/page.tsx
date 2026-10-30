import Image from "next/image";
import Link from "next/link";
import { FAQS, IMG, INDUSTRIES, PROCESS, SERVICES, TECH, WORK } from "@/lib/content";
import { Arrow, ButtonLink, CTA, Check, Eyebrow, SectionHead } from "@/components/ui";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pt-36 pb-20 sm:pt-44">
        <div className="grid-bg absolute inset-0" />
        <div className="pointer-events-none absolute -top-40 left-1/2 size-[900px] -translate-x-1/2 rounded-full bg-violet-600/25 blur-[140px]" />
        <div className="pointer-events-none absolute top-60 -right-40 size-[500px] rounded-full bg-cyan-500/20 blur-[120px]" />
        <div className="relative mx-auto max-w-7xl px-4 text-center">
          <Eyebrow>Mobile · Web · AI product studio</Eyebrow>
          <h1 className="mx-auto mt-7 max-w-5xl font-display text-5xl leading-[1.02] font-bold tracking-tight text-white sm:text-7xl lg:text-8xl">
            We turn bold ideas into <span className="text-gradient">products people love</span>
          </h1>
          <p className="mx-auto mt-7 max-w-2xl text-lg text-white/60 sm:text-xl">
            Strategy, design and engineering under one roof. We help startups and enterprises launch mobile apps, web platforms and AI tools — faster, and built to scale.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/contact">Book a free strategy call <Arrow /></ButtonLink>
            <ButtonLink href="/work" variant="ghost">Explore our work</ButtonLink>
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-white/50">
            {["Fixed-scope estimates", "You own 100% of the code", "Weekly demos"].map((x) => (
              <span key={x} className="flex items-center gap-2"><Check /> {x}</span>
            ))}
          </div>

          {/* Visual collage */}
          <div className="relative mx-auto mt-20 max-w-6xl">
            <div className="relative aspect-[16/8] overflow-hidden rounded-[2rem] border border-white/10 shadow-2xl shadow-violet-900/40">
              <Image src={IMG.coworking} alt="Product team collaborating" fill priority sizes="(max-width: 1200px) 100vw, 1150px" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07070c] via-[#07070c]/20 to-transparent" />
            </div>
            <div className="animate-float absolute -left-2 top-10 hidden rounded-2xl border border-white/10 bg-[#11111a]/90 p-4 text-left backdrop-blur-xl sm:block lg:-left-10">
              <div className="text-xs text-white/50">Sprint 6 · Demo day</div>
              <div className="mt-1 font-display text-lg font-bold">Release 1.4 shipped 🚀</div>
              <div className="mt-3 flex gap-1">
                {[90, 60, 75, 100, 85, 95, 70].map((h, i) => <span key={i} className="w-3 rounded-sm bg-gradient-to-t from-violet-500 to-cyan-400" style={{ height: h * 0.4 }} />)}
              </div>
            </div>
            <div className="animate-float absolute -right-2 bottom-16 hidden rounded-2xl border border-white/10 bg-[#11111a]/90 p-4 text-left backdrop-blur-xl [animation-delay:2s] sm:block lg:-right-10">
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-300"><Check /></span>
                <div>
                  <div className="text-sm font-semibold">App Store review passed</div>
                  <div className="text-xs text-white/50">iOS & Android live</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tech marquee */}
      <section className="border-y border-white/10 py-8">
        <p className="mb-6 text-center text-xs font-semibold tracking-[0.25em] text-white/40 uppercase">Technologies we build with</p>
        <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_15%,black_85%,transparent)]">
          <div className="animate-marquee flex w-max gap-12">
            {[...TECH, ...TECH].map((t, i) => <span key={i} className="font-display text-2xl font-semibold whitespace-nowrap text-white/30">{t}</span>)}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-7xl px-4 py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead eyebrow="What we do" title={<>End-to-end product <span className="text-gradient">development</span></>} subtitle="One team from first sketch to app-store launch and beyond." />
          <ButtonLink href="/services" variant="ghost">All services <Arrow /></ButtonLink>
        </div>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Link key={s.slug} href={`/services#${s.slug}`} className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-7 transition hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.06]">
              <div className={`absolute -top-20 -right-20 size-48 rounded-full bg-gradient-to-br ${s.accent} opacity-20 blur-2xl transition group-hover:opacity-40`} />
              <span className={`relative flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br ${s.accent} font-display text-lg font-bold text-white`}>{String(i + 1).padStart(2, "0")}</span>
              <h3 className="relative mt-6 font-display text-xl font-bold">{s.title}</h3>
              <p className="relative mt-2 text-white/60">{s.short}</p>
              <span className="relative mt-6 inline-flex items-center gap-1 text-sm font-semibold text-violet-300">Learn more <Arrow /></span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured work */}
      <section className="bg-white/[0.02] py-28">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead eyebrow="Selected work" title="Products we've designed & built" />
            <ButtonLink href="/work" variant="ghost">All projects <Arrow /></ButtonLink>
          </div>
          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            {WORK.map((w, i) => (
              <Link key={w.slug} href={`/work/${w.slug}`} className={`group overflow-hidden rounded-3xl border border-white/10 bg-[#0d0d15] ${i === 0 ? "lg:col-span-2" : ""}`}>
                <div className={`relative overflow-hidden ${i === 0 ? "aspect-[21/9]" : "aspect-[16/10]"}`}>
                  <Image src={w.image} alt={w.title} fill sizes="(max-width: 1024px) 100vw, 1200px" className="object-cover transition duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d15] to-transparent" />
                  <span className="absolute top-5 left-5 rounded-full bg-black/50 px-3 py-1 text-xs font-semibold backdrop-blur">{w.tag}</span>
                </div>
                <div className="flex items-end justify-between gap-4 p-7">
                  <div>
                    <h3 className="font-display text-2xl font-bold">{w.title}</h3>
                    <p className="mt-2 max-w-xl text-white/60">{w.summary}</p>
                  </div>
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-white/15 transition group-hover:bg-white group-hover:text-black"><Arrow /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="mx-auto max-w-7xl px-4 py-28">
        <SectionHead center eyebrow="How we work" title="A clear process, zero surprises" subtitle="Transparent sprints, weekly demos and a single point of contact." />
        <div className="mt-16 grid gap-5 md:grid-cols-4">
          {PROCESS.map(([title, body], i) => (
            <div key={title} className="relative rounded-3xl border border-white/10 bg-white/[0.03] p-7">
              <span className="font-display text-5xl font-bold text-white/10">0{i + 1}</span>
              <h3 className="mt-4 font-display text-xl font-bold">{title}</h3>
              <p className="mt-2 text-sm text-white/60">{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why us */}
      <section className="mx-auto grid max-w-7xl items-center gap-14 px-4 pb-28 lg:grid-cols-2">
        <div className="relative aspect-square overflow-hidden rounded-[2rem] border border-white/10">
          <Image src={IMG.team} alt="Our team at work" fill sizes="(max-width: 1024px) 100vw, 600px" className="object-cover" />
        </div>
        <div>
          <SectionHead eyebrow="Why Nexora" title="A senior team that treats your product like our own" />
          <ul className="mt-8 space-y-5">
            {[
              ["Product thinking first", "We challenge assumptions and focus on outcomes, not just features."],
              ["Senior engineers only", "Every project is led by people who have shipped products at scale."],
              ["Fixed scope, honest pricing", "Clear estimates up front and a shared board you can see every day."],
              ["Built to last", "Clean architecture, automated tests and documentation you can hand to any team."],
            ].map(([t, b]) => (
              <li key={t} className="flex gap-4">
                <span className="mt-1 flex size-8 shrink-0 items-center justify-center rounded-full bg-emerald-500/15"><Check /></span>
                <div>
                  <div className="font-semibold text-white">{t}</div>
                  <div className="text-white/60">{b}</div>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap gap-2">
            {INDUSTRIES.map((x) => <span key={x} className="rounded-full border border-white/10 px-3 py-1.5 text-sm text-white/70">{x}</span>)}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-4 pb-10">
        <SectionHead center eyebrow="FAQ" title="Questions, answered" />
        <div className="mt-12 space-y-3">
          {FAQS.map(([q, a]) => (
            <details key={q} className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                {q}
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white/10 transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-4 text-white/60">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <CTA />
    </>
  );
}
