import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { BRAND } from "@/config/brand";
import { WORK } from "@/config/content";
import { Reveal } from "@/components/reveal";
import { CaseCard, CtaBand, PageHero } from "@/components/sections";

export const metadata: Metadata = { alternates: { canonical: "/work" }, title: "Case Studies", description: `Apps, web platforms and AI products designed and built by ${BRAND.name}.` };

export default function Work() {
  if (!BRAND.features.work) notFound();
  return (
    <>
      <PageHero eyebrow="Case studies" title={<>Work that <span className="text-gradient">delivers results</span></>} subtitle="A selection of products from our studio — from EdTech platforms to AI assistants." />
      <section className="mx-auto grid max-w-7xl gap-6 px-5 py-10 lg:grid-cols-2">
        {WORK.map((w, i) => <Reveal key={w.slug} delay={(i % 2) * 100} className={i === 0 ? "lg:col-span-2" : ""}><CaseCard w={w} large={i === 0} /></Reveal>)}
      </section>
      <CtaBand />
    </>
  );
}
