import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { BRAND } from "@/config/brand";
import { ENGAGEMENTS, GUARANTEES, SERVICES } from "@/config/content";
import { Icon } from "@/components/icons";
import { CtaBand, PageHero } from "@/components/sections";
import { Arrow, Button, Heading, Tick } from "@/components/ui";

export const metadata: Metadata = { alternates: { canonical: "/pricing" }, title: "Pricing", description: "Transparent pricing for app, web and AI development: fixed projects, dedicated teams and care plans." };

export default function Pricing() {
  if (!BRAND.features.pricing) notFound();
  return (
    <>
      <PageHero eyebrow="Pricing" title={<>Honest pricing, <span className="text-gradient">no surprises</span></>} subtitle="Fixed quotes for defined projects, flexible teams for growing products." />
      <section className="mx-auto grid max-w-7xl gap-6 px-5 py-10 lg:grid-cols-3">
        {ENGAGEMENTS.map((e) => (
          <div key={e.name} className={`relative flex flex-col rounded-[2rem] p-8 ${e.featured ? "bg-navy-900 text-white shadow-lift" : "border border-line bg-white shadow-card"}`}>
            {e.featured && <span className="absolute -top-3.5 left-8 rounded-full bg-coral-500 px-4 py-1 text-xs font-bold text-white shadow-cta">Most popular</span>}
            <h2 className="font-display text-xl font-bold">{e.name}</h2>
            <p className={`mt-1 text-sm ${e.featured ? "text-white/60" : "text-body"}`}>{e.best}</p>
            <div className="mt-6 font-display text-3xl font-extrabold">{e.price}</div>
            <ul className="mt-6 flex-1 space-y-3">{e.points.map((p) => <li key={p} className="flex gap-3 text-sm"><Tick light={e.featured} /> {p}</li>)}</ul>
            <Button href="/contact" variant={e.featured ? "cta" : "primary"} className="mt-8 w-full">Get started</Button>
          </div>
        ))}
      </section>
      <section className="mx-auto max-w-5xl px-5 py-20">
        <Heading center eyebrow="Starting prices" title="Typical project starting points" subtitle="Every project is quoted individually — these help you plan." />
        <div className="mt-12 overflow-hidden rounded-3xl border border-line bg-white shadow-card">
          {SERVICES.map((s, i) => (
            <div key={s.slug} className={`flex items-center gap-4 px-6 py-5 ${i ? "border-t border-line" : ""}`}>
              <span className="flex size-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600"><Icon name={s.icon} /></span>
              <div className="min-w-0 flex-1"><div className="font-display font-bold">{s.title}</div><div className="truncate text-sm text-body">{s.short}</div></div>
              <div className="text-end"><div className="text-xs text-body">from</div><div className="font-display text-lg font-extrabold">{s.from}</div></div>
            </div>
          ))}
        </div>
        <div className="mt-8 text-center"><Button href="/estimate" variant="outline">Calculate your exact range <Arrow /></Button></div>
      </section>
      <section className="bg-soft py-20">
        <div className="mx-auto grid max-w-7xl gap-5 px-5 sm:grid-cols-2 lg:grid-cols-4">
          {GUARANTEES.map(([t, b]) => (
            <div key={t} className="rounded-3xl border border-line bg-white p-6 shadow-card">
              <Icon name="shield" className="size-7 text-brand-600" />
              <div className="mt-4 font-display text-lg font-bold">{t}</div>
              <p className="mt-1 text-sm text-body">{b}</p>
            </div>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
