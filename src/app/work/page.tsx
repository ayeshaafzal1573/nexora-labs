import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { WORK } from "@/lib/content";
import { PageHero } from "@/components/page-hero";
import { Arrow, CTA } from "@/components/ui";

export const metadata: Metadata = { title: "Work" };

export default function Work() {
  return (
    <>
      <PageHero eyebrow="Our work" title={<>Products with <span className="text-gradient">real impact</span></>} subtitle="A selection of platforms, apps and AI tools from our studio." />
      <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:grid-cols-2">
        {WORK.map((w) => (
          <Link key={w.slug} href={`/work/${w.slug}`} className="group overflow-hidden rounded-3xl border border-white/10 bg-[#0d0d15]">
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image src={w.image} alt={w.title} fill sizes="(max-width: 640px) 100vw, 640px" className="object-cover transition duration-700 group-hover:scale-105" />
            </div>
            <div className="p-7">
              <span className="text-xs font-semibold tracking-wider text-violet-300 uppercase">{w.tag}</span>
              <h2 className="mt-2 font-display text-2xl font-bold">{w.title}</h2>
              <p className="mt-2 text-white/60">{w.summary}</p>
              <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold">Read case study <Arrow /></span>
            </div>
          </Link>
        ))}
      </div>
      <CTA />
    </>
  );
}
