import type { Metadata } from "next";
import { BRAND } from "@/config/brand";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { WORK } from "@/config/content";
import { CtaBand } from "@/components/sections";
import { Arrow, Button, Eyebrow, Tick } from "@/components/ui";

export function generateStaticParams() {
  return WORK.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const w = WORK.find((x) => x.slug === slug);
  return w ? { alternates: { canonical: `/work/${slug}` }, title: `${w.title} Case Study`, description: w.summary } : {};
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  if (!BRAND.features.work) notFound();
  const { slug } = await params;
  const w = WORK.find((x) => x.slug === slug);
  if (!w) notFound();
  const next = WORK[(WORK.indexOf(w) + 1) % WORK.length]!;

  return (
    <>
      <section className="bg-gradient-to-b from-brand-50 to-white pt-32 pb-12 sm:pt-40">
        <div className="mx-auto max-w-5xl px-5">
          <Link href="/work" className="text-sm font-semibold text-body hover:text-brand-600">← All case studies</Link>
          <div className="mt-5 flex flex-wrap gap-2"><Eyebrow>{w.tag}</Eyebrow>{w.concept && <span className="rounded-full bg-navy-900 px-3 py-1.5 text-xs font-bold text-white">Concept project</span>}</div>
          <h1 className="mt-5 font-display text-5xl font-extrabold tracking-tight sm:text-7xl">{w.title}</h1>
          <p className="mt-5 max-w-3xl text-xl text-body">{w.summary}</p>
          {w.link && <Button href={w.link} target="_blank" className="mt-8">View live product <Arrow /></Button>}
        </div>
      </section>
      <div className="mx-auto max-w-6xl px-5">
        <div className="relative aspect-[16/9] overflow-hidden rounded-[2rem] border border-line shadow-lift">
          <Image src={w.image} alt={w.title} fill priority sizes="1200px" className="object-cover object-top" />
        </div>
      </div>
      <section className="mx-auto max-w-5xl px-5 py-20">
        <div className="grid gap-5 sm:grid-cols-3">
          {w.results.map(([v, l]) => (
            <div key={l} className="rounded-3xl bg-navy-900 p-7 text-white">
              <div className="font-display text-4xl font-extrabold text-coral-400">{v}</div>
              <div className="mt-1 text-white/70">{l}</div>
            </div>
          ))}
        </div>
        <div className="mt-16 grid gap-12 md:grid-cols-[1fr_300px]">
          <div className="space-y-10">
            <div><h2 className="font-display text-2xl font-extrabold">The challenge</h2><p className="mt-3 text-lg leading-relaxed text-body">{w.challenge}</p></div>
            <div><h2 className="font-display text-2xl font-extrabold">Our solution</h2><p className="mt-3 text-lg leading-relaxed text-body">{w.solution}</p></div>
            <div>
              <h2 className="font-display text-2xl font-extrabold">Key features</h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">{w.features.map((f) => <li key={f} className="flex gap-3 font-semibold"><Tick /> {f}</li>)}</ul>
            </div>
          </div>
          <aside className="space-y-4">
            <div className="rounded-3xl border border-line bg-white p-6 shadow-card">
              <div className="text-xs font-bold tracking-wider text-body uppercase">Client</div>
              <div className="mt-1 font-display font-bold">{w.client}</div>
              <div className="mt-5 text-xs font-bold tracking-wider text-body uppercase">Tech stack</div>
              <div className="mt-3 flex flex-wrap gap-2">{w.stack.map((s) => <span key={s} className="rounded-full bg-brand-50 px-3 py-1 text-sm font-semibold text-brand-700">{s}</span>)}</div>
            </div>
            <div className="rounded-3xl bg-coral-50 p-6">
              <div className="font-display font-bold">Want something similar?</div>
              <Link href="/contact" className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-coral-600">Get a free quote <Arrow /></Link>
            </div>
          </aside>
        </div>
        <Link href={`/work/${next.slug}`} className="group mt-20 flex items-center justify-between rounded-3xl border border-line bg-white p-8 shadow-card transition hover:shadow-lift">
          <div><div className="text-sm text-body">Next case study</div><div className="font-display text-3xl font-extrabold group-hover:text-brand-600">{next.title}</div></div>
          <span className="flex size-14 items-center justify-center rounded-full bg-coral-500 text-white"><Arrow className="size-5" /></span>
        </Link>
      </section>
      <CtaBand />
    </>
  );
}
