import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BRAND } from "@/config/brand";
import { PROCESS, SERVICES, WORK } from "@/config/content";
import { Icon } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { CaseCard, CtaBand, FaqList, ServiceCard } from "@/components/sections";
import { Arrow, Button, Eyebrow, Heading, Tick } from "@/components/ui";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = SERVICES.find((x) => x.slug === slug);
  return s ? { alternates: { canonical: `/services/${slug}` }, title: s.title, description: s.intro } : {};
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = SERVICES.find((x) => x.slug === slug);
  if (!s) notFound();
  const others = SERVICES.filter((x) => x.slug !== s.slug).slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 to-white pt-32 pb-20 sm:pt-40">
        <div className="dot-grid absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2">
          <div>
            <Link href="/services" className="text-sm font-semibold text-body hover:text-brand-600">← All services</Link>
            <div className="mt-5"><Eyebrow>{s.title}</Eyebrow></div>
            <h1 className="mt-5 font-display text-4xl leading-[1.08] font-extrabold tracking-tight sm:text-6xl">{s.short}</h1>
            <p className="mt-6 text-lg leading-relaxed text-body">{s.intro}</p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button href={`/contact?service=${encodeURIComponent(s.title)}`} size="lg">Get a free quote <Arrow /></Button>
              <span className="text-sm text-body">Projects from <span className="font-display text-lg font-extrabold text-ink">{s.from}</span></span>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2.5rem] shadow-lift">
            <Image src={s.image} alt="" fill priority sizes="(max-width: 1024px) 100vw, 600px" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5">
        <div className="grid gap-4 rounded-[2rem] bg-navy-900 p-8 text-white sm:grid-cols-3 sm:p-10">
          {s.outcomes.map(([v, l]) => (
            <div key={l}><div className="font-display text-3xl font-extrabold text-coral-400">{v}</div><div className="mt-1 text-white/70">{l}</div></div>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-24 lg:grid-cols-2">
        <Reveal>
          <Heading eyebrow="What you get" title="Deliverables" />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {s.deliverables.map((d) => <li key={d} className="flex gap-3 rounded-2xl border border-line bg-white p-4 font-semibold shadow-card"><Tick /> {d}</li>)}
          </ul>
        </Reveal>
        <Reveal delay={100}>
          <Heading eyebrow="Technology" title="Our stack" />
          <div className="mt-8 flex flex-wrap gap-3">
            {s.tech.map((t) => <span key={t} className="flex items-center gap-2 rounded-full border border-line bg-white px-5 py-3 font-semibold shadow-card"><Icon name="code" className="size-4 text-brand-600" /> {t}</span>)}
          </div>
          <div className="mt-10 rounded-3xl bg-brand-50 p-6">
            <div className="font-display text-lg font-bold">Not sure what you need?</div>
            <p className="mt-1 text-body">Get an instant price range for your idea in under a minute.</p>
            {BRAND.features.estimator && <Link href="/estimate" className="mt-4 inline-flex items-center gap-2 font-semibold text-brand-600">Open the cost estimator <Arrow /></Link>}
          </div>
        </Reveal>
      </section>

      <section className="bg-soft py-24">
        <div className="mx-auto max-w-7xl px-5">
          <Heading center eyebrow="Process" title={`How we deliver ${s.title.toLowerCase()}`} />
          <div className="mt-14 grid gap-4 md:grid-cols-5">
            {PROCESS.map(([t, b], i) => (
              <div key={t} className="rounded-3xl border border-line bg-white p-6 shadow-card">
                <span className="flex size-10 items-center justify-center rounded-xl bg-navy-900 font-bold text-white">{i + 1}</span>
                <div className="mt-4 font-display font-bold">{t}</div>
                <p className="mt-1 text-sm text-body">{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {BRAND.features.work && WORK[0] && (
        <section className="mx-auto max-w-7xl px-5 py-24">
          <Heading eyebrow="Recent work" title="See it in action" />
          <div className="mt-12 max-w-4xl"><CaseCard w={WORK[0]} large /></div>
        </section>
      )}

      <section className="mx-auto max-w-4xl px-5 pb-10">
        <Heading center eyebrow="FAQ" title={`${s.title} — FAQs`} />
        <div className="mt-10"><FaqList items={s.faqs} /></div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pt-20">
        <Heading eyebrow="More services" title="You might also need" />
        <div className="mt-10 grid gap-6 md:grid-cols-3">{others.map((o) => <ServiceCard key={o.slug} s={o} />)}</div>
      </section>
      <CtaBand />
    </>
  );
}
