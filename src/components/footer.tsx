import Link from "next/link";
import { BRAND } from "@/config/brand";
import { SERVICES } from "@/config/content";
import { Logo } from "@/components/header";
import { Icon } from "@/components/icons";

const SOCIAL_LABELS: Record<string, string> = { linkedin: "LinkedIn", instagram: "Instagram", x: "X", github: "GitHub", behance: "Behance", dribbble: "Dribbble" };

export function Footer() {
  const { copy, features } = BRAND;
  const socials = Object.entries(BRAND.socials).filter(([, url]) => url);
  const company = [
    features.work && ["/work", "Case studies"],
    features.pricing && ["/pricing", "Pricing"],
    features.estimator && ["/estimate", "Cost estimator"],
    ["/about", "About us"],
    ["/contact", "Contact"],
  ].filter(Boolean) as [string, string][];

  return (
    <footer className="relative overflow-hidden bg-navy-950 text-white/70">
      <div className="dot-grid-light absolute inset-0" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 pt-20 pb-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Logo light />
          <p className="mt-5 max-w-xs text-sm leading-relaxed">{BRAND.tagline} {copy.footer.blurb}</p>
          <div className="mt-6 flex flex-wrap gap-2 text-xs">
            {copy.footer.badges.map((x) => <span key={x} className="rounded-full border border-white/10 px-3 py-1.5">{x}</span>)}
          </div>
          {socials.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-2">
              {socials.map(([key, url]) => (
                <a key={key} href={url} target="_blank" rel="noreferrer" className="rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/20">{SOCIAL_LABELS[key] ?? key}</a>
              ))}
            </div>
          )}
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
            {company.map(([h, l]) => <li key={h}><Link href={h} className="hover:text-white">{l}</Link></li>)}
          </ul>
        </div>
        <div>
          <div className="font-display font-bold text-white">Let&apos;s talk</div>
          <p className="mt-5 text-sm">Tell us about your project — we reply within one business day.</p>
          <a href={`mailto:${BRAND.email}`} className="mt-4 flex items-center gap-2 font-semibold text-white hover:text-coral-400"><Icon name="mail" className="size-4" /> {BRAND.email}</a>
          {BRAND.phone && <a href={`tel:${BRAND.phone.replace(/\s/g, "")}`} className="mt-2 flex items-center gap-2 font-semibold text-white hover:text-coral-400"><Icon name="phone" className="size-4" /> {BRAND.phone}</a>}
          {BRAND.address && <p className="mt-2 text-sm">{BRAND.address}</p>}
          <Link href="/contact" className="mt-6 inline-flex h-12 items-center rounded-full bg-coral-500 px-6 text-sm font-semibold text-white shadow-cta hover:bg-coral-600">{copy.hero.primaryCta}</Link>
        </div>
      </div>
      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-6 text-xs">
          <span>© {new Date().getFullYear()} {BRAND.name}. All rights reserved.</span>
          <span>{copy.footer.credit}</span>
        </div>
      </div>
    </footer>
  );
}
