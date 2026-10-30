import type { Metadata } from "next";
import { Suspense } from "react";
import { SITE } from "@/lib/content";
import { Icon } from "@/components/icons";
import { QuoteForm } from "@/components/quote-form";
import { Eyebrow, Tick } from "@/components/ui";

export const metadata: Metadata = { title: "Get a Free Quote", description: "Tell us about your project and get a fixed-price proposal within 3 days." };

export default function Contact() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 to-white pt-32 pb-24 sm:pt-40">
      <div className="dot-grid absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[1fr_1.25fr]">
        <div>
          <Eyebrow>Free quote</Eyebrow>
          <h1 className="mt-6 font-display text-4xl leading-[1.08] font-extrabold tracking-tight sm:text-6xl">Let&apos;s build your <span className="text-gradient">next product</span></h1>
          <p className="mt-5 text-lg text-body">Share a few details and get a fixed-price proposal within 3 days. Zero commitment.</p>
          <ul className="mt-10 space-y-4">
            {["Reply within one business day", "Free 30-minute strategy call", "Fixed-price proposal in 3 days", "NDA available before you share details"].map((x) => (
              <li key={x} className="flex items-center gap-3 font-semibold"><Tick /> {x}</li>
            ))}
          </ul>
          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            <a href={`mailto:${SITE.email}`} className="rounded-3xl border border-line bg-white p-6 shadow-card transition hover:shadow-lift">
              <Icon name="mail" className="size-6 text-brand-600" />
              <div className="mt-3 text-sm text-body">Email us</div>
              <div className="font-display font-bold break-all">{SITE.email}</div>
            </a>
            <div className="rounded-3xl border border-line bg-white p-6 shadow-card">
              <Icon name="clock" className="size-6 text-brand-600" />
              <div className="mt-3 text-sm text-body">Working hours</div>
              <div className="font-display font-bold">Mon–Fri · overlaps US, UK & GCC</div>
            </div>
          </div>
        </div>
        <div className="rounded-[2.5rem] border border-line bg-white p-6 shadow-lift sm:p-10">
          <Suspense fallback={<div className="h-96 animate-pulse rounded-3xl bg-soft" />}>
            <QuoteForm />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
