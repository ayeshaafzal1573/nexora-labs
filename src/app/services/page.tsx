import type { Metadata } from "next";
import Image from "next/image";
import { IMG, SERVICES } from "@/lib/content";
import { PageHero } from "@/components/page-hero";
import { Arrow, ButtonLink, CTA, Check } from "@/components/ui";

export const metadata: Metadata = { title: "Services" };
const PICS = [IMG.laptop, IMG.dashboard, IMG.codeDark, IMG.design, IMG.office, IMG.focus];

export default function Services() {
  return (
    <>
      <PageHero eyebrow="Services" title={<>Everything you need to <span className="text-gradient">ship</span></>} subtitle="Pick a single service or bring us in as your complete product team." />
      <div className="mx-auto max-w-7xl space-y-24 px-4 py-12">
        {SERVICES.map((s, i) => (
          <section key={s.slug} id={s.slug} className="grid scroll-mt-28 items-center gap-10 lg:grid-cols-2">
            <div className={i % 2 ? "lg:order-2" : ""}>
              <span className={`inline-block rounded-full bg-gradient-to-r ${s.accent} px-3 py-1 text-xs font-bold`}>0{i + 1}</span>
              <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">{s.title}</h2>
              <p className="mt-4 text-lg text-white/60">{s.short}</p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {s.points.map((p) => <li key={p} className="flex items-center gap-2 text-white/80"><Check /> {p}</li>)}
              </ul>
              <ButtonLink href="/contact" variant="ghost" className="mt-8">Discuss your project <Arrow /></ButtonLink>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-white/10">
              <Image src={PICS[i]!} alt="" fill sizes="(max-width: 1024px) 100vw, 600px" className="object-cover" />
              <div className={`absolute inset-0 bg-gradient-to-tr ${s.accent} opacity-20 mix-blend-overlay`} />
            </div>
          </section>
        ))}
      </div>
      <CTA />
    </>
  );
}
