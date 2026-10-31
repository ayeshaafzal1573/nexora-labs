import type { Metadata } from "next";
import Image from "next/image";
import { BRAND } from "@/config/brand";
import { GUARANTEES } from "@/config/content";
import { Icon } from "@/components/icons";
import { CtaBand, PageHero } from "@/components/sections";
import { Heading } from "@/components/ui";

export const metadata: Metadata = { alternates: { canonical: "/about" }, title: "About Us", description: BRAND.copy.about.subtitle };

const VALUE_ICONS = ["users", "chat", "spark", "shield"] as const;

export default function About() {
  const { about } = BRAND.copy;
  return (
    <>
      <PageHero eyebrow="About us" title={<>{about.title} <span className="text-gradient">{about.highlight}</span></>} subtitle={about.subtitle} />
      <section className="mx-auto grid max-w-7xl gap-5 px-5 sm:grid-cols-3">
        {about.images.map((src, i) => (
          <div key={src} className={`relative aspect-[3/4] overflow-hidden rounded-[2rem] shadow-card ${i === 1 ? "sm:mt-14" : ""}`}>
            <Image src={src} alt="" fill sizes="(max-width: 640px) 100vw, 420px" className="object-cover" />
          </div>
        ))}
      </section>
      <section className="mx-auto max-w-4xl px-5 py-24 text-center">
        <p className="font-display text-2xl leading-relaxed font-bold text-ink sm:text-3xl">
          {about.story} <span className="text-gradient">{about.storyHighlight}</span>
        </p>
      </section>
      <section className="bg-soft py-24">
        <div className="mx-auto max-w-7xl px-5">
          <Heading center eyebrow="Our values" title="What we stand for" />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {about.values.map(([t, b], i) => (
              <div key={t} className="rounded-3xl border border-line bg-white p-7 shadow-card">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-coral-50 text-coral-500"><Icon name={VALUE_ICONS[i % VALUE_ICONS.length]!} /></span>
                <div className="mt-5 font-display text-lg font-bold">{t}</div>
                <p className="mt-1 text-sm text-body">{b}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {GUARANTEES.map(([t, b]) => (
              <div key={t} className="rounded-3xl bg-navy-900 p-7 text-white">
                <Icon name="shield" className="size-6 text-coral-400" />
                <div className="mt-4 font-display font-bold">{t}</div>
                <p className="mt-1 text-sm text-white/65">{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
