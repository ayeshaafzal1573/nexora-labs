import type { Metadata } from "next";
import Image from "next/image";
import { IMG } from "@/lib/content";
import { PageHero } from "@/components/page-hero";
import { CTA } from "@/components/ui";

export const metadata: Metadata = { title: "About" };

const VALUES = [
  ["Craft", "We sweat the details — performance, accessibility and the tiny interactions that make products feel good."],
  ["Candour", "Honest estimates, honest trade-offs and early warnings. No surprises at the end of a sprint."],
  ["Ownership", "We think like product owners and care about your users, metrics and long-term success."],
  ["Curiosity", "New platforms, new AI models, new patterns — we keep learning so your product stays ahead."],
];

export default function About() {
  return (
    <>
      <PageHero eyebrow="About us" title={<>Small studio. <span className="text-gradient">Big ambitions.</span></>} subtitle="Nexora Labs is a team of designers and engineers who build digital products for startups and growing businesses." />
      <div className="mx-auto grid max-w-7xl gap-5 px-4 sm:grid-cols-3">
        {[IMG.team, IMG.office, IMG.coworking].map((src, i) => (
          <div key={src} className={`relative overflow-hidden rounded-[2rem] border border-white/10 ${i === 1 ? "aspect-[3/4] sm:mt-12" : "aspect-[3/4]"}`}>
            <Image src={src} alt="" fill sizes="(max-width: 640px) 100vw, 400px" className="object-cover" />
          </div>
        ))}
      </div>
      <section className="mx-auto max-w-4xl px-4 py-24 text-center">
        <p className="font-display text-2xl leading-relaxed text-white/80 sm:text-3xl">
          We started Nexora because great ideas deserve better than slow agencies and half-finished code. Our mission is simple: <span className="text-gradient">ship products people love, quickly and properly.</span>
        </p>
      </section>
      <section className="mx-auto grid max-w-7xl gap-5 px-4 sm:grid-cols-2 lg:grid-cols-4">
        {VALUES.map(([t, b]) => (
          <div key={t} className="rounded-3xl border border-white/10 bg-white/[0.03] p-7">
            <h3 className="font-display text-xl font-bold">{t}</h3>
            <p className="mt-2 text-sm text-white/60">{b}</p>
          </div>
        ))}
      </section>
      <CTA />
    </>
  );
}
