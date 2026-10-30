import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { CaseStudy, Service } from "@/lib/content";
import { Icon } from "@/components/icons";
import { Arrow, Button, Eyebrow } from "@/components/ui";

export function PageHero({ eyebrow, title, subtitle, children }: { eyebrow: string; title: ReactNode; subtitle: ReactNode; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-brand-50/70 to-white pt-36 pb-16 sm:pt-44">
      <div className="dot-grid absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="pointer-events-none absolute -top-32 -right-32 size-[480px] rounded-full bg-brand-200/50 blur-3xl" />
      <div className="relative mx-auto max-w-4xl px-5 text-center">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-6 font-display text-4xl leading-[1.08] font-extrabold tracking-tight text-ink sm:text-6xl">{title}</h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-body">{subtitle}</p>
        {children}
      </div>
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20">
      <div className="relative overflow-hidden rounded-[2.5rem] bg-navy-900 px-6 py-16 text-center sm:px-16 sm:py-20">
        <div className="dot-grid-light absolute inset-0" />
        <div className="pointer-events-none absolute -top-24 -left-24 size-80 rounded-full bg-brand-500/40 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 -bottom-24 size-80 rounded-full bg-coral-500/30 blur-3xl" />
        <div className="relative">
          <Eyebrow light>Free consultation</Eyebrow>
          <h2 className="mx-auto mt-6 max-w-3xl font-display text-3xl leading-tight font-extrabold text-white sm:text-5xl">Ready to turn your idea into a product?</h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-white/70">Get a fixed-price proposal in 3 days. No commitment, no hard sell — just a clear plan.</p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Button href="/contact" size="lg">Get my free quote <Arrow /></Button>
            <Button href="/estimate" size="lg" variant="ghostLight">Estimate the cost</Button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServiceCard({ s }: { s: Service }) {
  return (
    <Link href={`/services/${s.slug}`} className="group flex h-full flex-col rounded-3xl border border-line bg-white p-7 shadow-card transition duration-300 hover:-translate-y-1.5 hover:border-brand-200 hover:shadow-lift">
      <span className="flex size-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-500 group-hover:text-white">
        <Icon name={s.icon} className="size-6" />
      </span>
      <h3 className="mt-6 font-display text-xl font-bold text-ink">{s.title}</h3>
      <p className="mt-2 flex-1 text-body">{s.short}</p>
      <div className="mt-6 flex items-center justify-between border-t border-line pt-5">
        <span className="text-sm text-body">From <span className="font-bold text-ink">{s.from}</span></span>
        <span className="flex size-10 items-center justify-center rounded-full bg-soft text-ink transition group-hover:bg-coral-500 group-hover:text-white"><Arrow /></span>
      </div>
    </Link>
  );
}

export function CaseCard({ w, large }: { w: CaseStudy; large?: boolean }) {
  return (
    <Link href={`/work/${w.slug}`} className="group block overflow-hidden rounded-[2rem] border border-line bg-white shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-lift">
      <div className={`relative overflow-hidden bg-soft ${large ? "aspect-[16/9]" : "aspect-[4/3]"}`}>
        <Image src={w.image} alt={w.title} fill sizes="(max-width: 1024px) 100vw, 700px" className="object-cover object-top transition duration-700 group-hover:scale-105" />
        <div className="absolute start-5 top-5 flex gap-2">
          <span className="rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-ink shadow">{w.tag}</span>
          {w.concept && <span className="rounded-full bg-navy-900/80 px-3 py-1 text-xs font-semibold text-white">Concept</span>}
        </div>
      </div>
      <div className="p-7">
        <h3 className="font-display text-2xl font-bold text-ink">{w.title}</h3>
        <p className="mt-2 text-body">{w.summary}</p>
        <div className="mt-5 grid grid-cols-3 gap-3 border-t border-line pt-5">
          {w.results.map(([v, l]) => (
            <div key={l}>
              <div className="font-display text-lg font-extrabold text-brand-600">{v}</div>
              <div className="text-xs text-body">{l}</div>
            </div>
          ))}
        </div>
      </div>
    </Link>
  );
}

export function FaqList({ items }: { items: [string, string][] }) {
  return (
    <div className="divide-y divide-line rounded-3xl border border-line bg-white shadow-card">
      {items.map(([q, a]) => (
        <details key={q} className="group px-6 py-5 sm:px-8">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-lg font-bold text-ink">
            {q}
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-soft text-brand-600 transition group-open:rotate-45 group-open:bg-coral-500 group-open:text-white">+</span>
          </summary>
          <p className="mt-3 pe-12 leading-relaxed text-body">{a}</p>
        </details>
      ))}
    </div>
  );
}
