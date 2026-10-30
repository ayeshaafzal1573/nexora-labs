import Link from "next/link";
import { SERVICES, SITE } from "@/lib/content";
import { Logo } from "@/components/header";
import { Icon } from "@/components/icons";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-950 text-white/70">
      <div className="dot-grid-light absolute inset-0" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 pt-20 pb-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Logo light />
          <p className="mt-5 max-w-xs text-sm leading-relaxed">{SITE.tagline} A product studio for startups and growing businesses worldwide.</p>
          <div className="mt-6 flex flex-wrap gap-2 text-xs">
            {["NDA on request", "Fixed quotes", "100% code ownership"].map((x) => (
              <span key={x} className="rounded-full border border-white/10 px-3 py-1.5">{x}</span>
            ))}
          </div>
        </div>
        <div>
          <div className="font-display font-bold text-white">Services</div>
          <ul className="mt-5 space-y-3 text-sm">
            {SERVICES.map((s) => <li key={s.slug}><Link href={`/services/${s.slug}`} className="hover:text-white">{s.title}</Link></li>)}
          </ul>
        </div>
        <div>
          <div className="font-display font-bold text-white">Company</div>
          <ul className="mt-5 space-y-3 text-sm">
            {[["/work", "Case studies"], ["/pricing", "Pricing"], ["/estimate", "Cost estimator"], ["/about", "About us"], ["/contact", "Contact"]].map(([h, l]) => (
              <li key={h}><Link href={h} className="hover:text-white">{l}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <div className="font-display font-bold text-white">Let&apos;s talk</div>
          <p className="mt-5 text-sm">Tell us about your project — we reply within one business day.</p>
          <a href={`mailto:${SITE.email}`} className="mt-4 flex items-center gap-2 font-semibold text-white hover:text-coral-400"><Icon name="mail" className="size-4" /> {SITE.email}</a>
          <Link href="/contact" className="mt-6 inline-flex h-12 items-center rounded-full bg-coral-500 px-6 text-sm font-semibold text-white shadow-cta hover:bg-coral-600">Get a free quote</Link>
        </div>
      </div>
      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-6 text-xs">
          <span>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</span>
          <span>Designed & built in-house with Next.js</span>
        </div>
      </div>
    </footer>
  );
}
