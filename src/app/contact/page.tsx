import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { Check, Eyebrow } from "@/components/ui";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  return (
    <section className="relative overflow-hidden pt-40 pb-24">
      <div className="grid-bg absolute inset-0" />
      <div className="pointer-events-none absolute -top-40 -left-40 size-[600px] rounded-full bg-violet-600/20 blur-[130px]" />
      <div className="relative mx-auto grid max-w-7xl gap-14 px-4 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <Eyebrow>Contact</Eyebrow>
          <h1 className="mt-6 font-display text-4xl font-bold tracking-tight sm:text-6xl">Let&apos;s build <span className="text-gradient">something great</span></h1>
          <p className="mt-5 text-lg text-white/60">Tell us about your idea. We reply within one business day with next steps and a time for a free strategy call.</p>
          <ul className="mt-10 space-y-4">
            {["Free 30-minute strategy call", "Fixed-scope proposal within 3 days", "NDA available on request", "You own 100% of the code"].map((x) => (
              <li key={x} className="flex items-center gap-3 text-white/80"><Check /> {x}</li>
            ))}
          </ul>
          <div className="mt-12 rounded-3xl border border-white/10 bg-white/[0.03] p-6">
            <div className="text-sm text-white/50">Prefer email?</div>
            <a href="mailto:hello@nexoralabs.dev" className="mt-1 block font-display text-xl font-bold hover:text-violet-300">hello@nexoralabs.dev</a>
          </div>
        </div>
        <div className="rounded-[2rem] border border-white/10 bg-[#0d0d15]/80 p-6 backdrop-blur sm:p-10">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
