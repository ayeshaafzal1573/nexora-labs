import type { Metadata } from "next";
import Image from "next/image";
import { GUARANTEES, IMG } from "@/lib/content";
import { Icon } from "@/components/icons";
import { CtaBand, PageHero } from "@/components/sections";
import { Heading } from "@/components/ui";

export const metadata: Metadata = { title: "About Us", description: "Nexora Labs is a product studio of designers and engineers building apps, web platforms and AI tools." };

const VALUES: [string, string, "users" | "shield" | "spark" | "chat"][] = [
  ["Client-first", "We measure success by your business results, not lines of code.", "users"],
  ["Radical transparency", "Shared boards, weekly demos and honest estimates — always.", "chat"],
  ["Craft & quality", "Clean architecture, automated tests and pixel-perfect interfaces.", "spark"],
  ["Long-term partners", "Most clients stay with us long after their first launch.", "shield"],
];

export default function About() {
  return (
    <>
      <PageHero eyebrow="About us" title={<>A product team you&apos;ll <span className="text-gradient">love working with</span></>} subtitle="Nexora Labs is a studio of designers and engineers who help startups and businesses turn ideas into products that customers use every day." />
      <section className="mx-auto grid max-w-7xl gap-5 px-5 sm:grid-cols-3">
        {[IMG.team, IMG.office, IMG.pair].map((src, i) => (
          <div key={src} className={`relative aspect-[3/4] overflow-hidden rounded-[2rem] shadow-card ${i === 1 ? "sm:mt-14" : ""}`}>
            <Image src={src} alt="" fill sizes="(max-width: 640px) 100vw, 420px" className="object-cover" />
          </div>
        ))}
      </section>
      <section className="mx-auto max-w-4xl px-5 py-24 text-center">
        <p className="font-display text-2xl leading-relaxed font-bold text-ink sm:text-3xl">
          We started Nexora because great ideas deserve better than missed deadlines and half-finished code. Our promise is simple: <span className="text-gradient">clear plans, honest prices and products people love.</span>
        </p>
      </section>
      <section className="bg-soft py-24">
        <div className="mx-auto max-w-7xl px-5">
          <Heading center eyebrow="Our values" title="What we stand for" />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map(([t, b, icon]) => (
              <div key={t} className="rounded-3xl border border-line bg-white p-7 shadow-card">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-coral-50 text-coral-500"><Icon name={icon} /></span>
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
