import type { Metadata } from "next";
import { INDUSTRIES, SERVICES } from "@/config/content";
import { Icon } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { CtaBand, PageHero, ServiceCard } from "@/components/sections";
import { Arrow, Button, Heading } from "@/components/ui";

export const metadata: Metadata = { alternates: { canonical: "/services" }, title: "Services", description: "Mobile app, web, AI, UI/UX, e-commerce and MVP development services." };

export default function Services() {
  return (
    <>
      <PageHero eyebrow="Services" title={<>Full-cycle product <span className="text-gradient">development</span></>} subtitle="Strategy, design, engineering and growth — pick one service or get a complete product team.">
        <div className="mt-8 flex flex-wrap justify-center gap-3"><Button href="/contact" size="lg">Get a free quote <Arrow /></Button><Button href="/estimate" size="lg" variant="outline">Estimate cost</Button></div>
      </PageHero>
      <section className="mx-auto grid max-w-7xl gap-6 px-5 py-10 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((s, i) => <Reveal key={s.slug} delay={(i % 3) * 90}><ServiceCard s={s} /></Reveal>)}
      </section>
      <section className="mx-auto max-w-7xl px-5 py-20">
        <Reveal><Heading center eyebrow="Industries" title="Built for your industry" /></Reveal>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((x) => (
            <div key={x.name} className="flex items-center gap-4 rounded-2xl border border-line bg-white p-5 shadow-card">
              <span className="flex size-12 items-center justify-center rounded-xl bg-coral-50 text-coral-500"><Icon name={x.icon} /></span>
              <div><div className="font-display font-bold">{x.name}</div><div className="text-sm text-body">{x.text}</div></div>
            </div>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
