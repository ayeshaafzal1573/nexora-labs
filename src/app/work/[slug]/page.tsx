import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { WORK } from "@/lib/content";
import { CTA, Eyebrow } from "@/components/ui";

export function generateStaticParams() {
  return WORK.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const w = WORK.find((x) => x.slug === slug);
  return w ? { title: w.title, description: w.summary } : {};
}

export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const w = WORK.find((x) => x.slug === slug);
  if (!w) notFound();
  const next = WORK[(WORK.indexOf(w) + 1) % WORK.length]!;
  return (
    <>
      <section className="mx-auto max-w-5xl px-4 pt-40">
        <Link href="/work" className="text-sm text-white/50 hover:text-white">← All work</Link>
        <div className="mt-6"><Eyebrow>{w.tag}</Eyebrow></div>
        <h1 className="mt-5 font-display text-5xl font-bold tracking-tight sm:text-7xl">{w.title}</h1>
        <p className="mt-5 max-w-2xl text-xl text-white/60">{w.summary}</p>
      </section>
      <div className="mx-auto mt-12 max-w-7xl px-4">
        <div className="relative aspect-[21/9] overflow-hidden rounded-[2rem] border border-white/10">
          <Image src={w.image} alt={w.title} fill priority sizes="1200px" className="object-cover" />
        </div>
      </div>
      <section className="mx-auto grid max-w-5xl gap-12 px-4 py-20 md:grid-cols-[1fr_280px]">
        <div className="space-y-10">
          <div>
            <h2 className="font-display text-2xl font-bold">The challenge</h2>
            <p className="mt-3 text-lg text-white/60">{w.challenge}</p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold">Our solution</h2>
            <p className="mt-3 text-lg text-white/60">{w.solution}</p>
          </div>
        </div>
        <aside className="space-y-4">
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
            <div className="text-xs font-semibold tracking-wider text-white/40 uppercase">Stack</div>
            <div className="mt-3 flex flex-wrap gap-2">{w.stack.map((s) => <span key={s} className="rounded-full bg-white/10 px-3 py-1 text-sm">{s}</span>)}</div>
          </div>
        </aside>
      </section>
      <section className="mx-auto grid max-w-5xl gap-5 px-4 sm:grid-cols-3">
        {w.results.map(([v, l]) => (
          <div key={l} className="rounded-3xl border border-white/10 bg-gradient-to-br from-violet-500/10 to-cyan-500/10 p-7">
            <div className="font-display text-4xl font-bold text-gradient">{v}</div>
            <div className="mt-2 text-white/60">{l}</div>
          </div>
        ))}
      </section>
      <section className="mx-auto max-w-5xl px-4 pt-20">
        <Link href={`/work/${next.slug}`} className="group flex items-center justify-between rounded-3xl border border-white/10 p-8 hover:bg-white/[0.03]">
          <div>
            <div className="text-sm text-white/50">Next project</div>
            <div className="font-display text-3xl font-bold group-hover:text-gradient">{next.title}</div>
          </div>
          <span className="text-3xl">→</span>
        </Link>
      </section>
      <CTA />
    </>
  );
}
