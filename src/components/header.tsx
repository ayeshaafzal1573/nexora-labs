"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BRAND } from "@/config/brand";
import { SERVICES } from "@/config/content";
import { Icon } from "@/components/icons";
import { cn } from "@/components/ui";

export function Logo({ light }: { light?: boolean }) {
  if (BRAND.logoImage) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={BRAND.logoImage} alt={BRAND.name} className={cn("h-10 w-auto", light && "brightness-0 invert")} />;
  }
  const [first, second] = BRAND.logoText;
  return (
    <span className={cn("flex items-center gap-2.5 font-display text-xl font-extrabold tracking-tight", light ? "text-white" : "text-ink")}>
      <span className="relative flex size-10 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-navy-900 font-display text-lg text-white shadow-lg shadow-brand-500/30">
        <span className="absolute -end-1 -top-1 size-3.5 rounded-full border-2 border-white bg-coral-500" />
        {BRAND.logoMark}
      </span>
      {first}
      {second && <span className={light ? "text-brand-200" : "text-brand-500"}>{second}</span>}
    </span>
  );
}

const { features } = BRAND;
const NAV = [
  features.work && { href: "/work", label: "Work" },
  features.pricing && { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
].filter(Boolean) as { href: string; label: string }[];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className={cn("fixed inset-x-0 top-0 z-50 transition-all", scrolled || open ? "border-b border-line bg-white/90 shadow-sm backdrop-blur-xl" : "bg-transparent")}>
      <div className="mx-auto flex h-20 max-w-7xl items-center gap-8 px-5">
        <Link href="/" aria-label={`${BRAND.name} home`}><Logo /></Link>
        <nav className="hidden items-center gap-1 lg:flex">
          <div className="group relative">
            <Link href="/services" className={cn("flex items-center gap-1 rounded-full px-4 py-2 text-[15px] font-semibold transition hover:text-brand-600", pathname.startsWith("/services") ? "text-brand-600" : "text-ink")}>
              Services <Icon name="chevron" className="size-4 transition group-hover:rotate-180" />
            </Link>
            <div className="invisible absolute top-full left-0 w-[640px] translate-y-2 pt-3 opacity-0 transition group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
              <div className="grid grid-cols-2 gap-1 rounded-3xl border border-line bg-white p-3 shadow-lift">
                {SERVICES.map((s) => (
                  <Link key={s.slug} href={`/services/${s.slug}`} className="flex gap-3 rounded-2xl p-3 transition hover:bg-soft">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600"><Icon name={s.icon} /></span>
                    <span>
                      <span className="block text-sm font-bold text-ink">{s.title}</span>
                      <span className="block text-xs text-body">{s.short}</span>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className={cn("rounded-full px-4 py-2 text-[15px] font-semibold transition hover:text-brand-600", pathname.startsWith(n.href) ? "text-brand-600" : "text-ink")}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="ms-auto hidden items-center gap-3 lg:flex">
          {features.estimator && <Link href="/estimate" className="text-[15px] font-semibold text-ink hover:text-brand-600">Cost estimator</Link>}
          <Link href="/contact" className="inline-flex h-12 items-center gap-2 rounded-full bg-coral-500 px-6 text-sm font-semibold text-white shadow-cta transition hover:bg-coral-600">
            {BRAND.copy.hero.primaryCta}
          </Link>
        </div>
        <button onClick={() => setOpen(!open)} className="ms-auto flex size-12 items-center justify-center rounded-full border border-line bg-white lg:hidden" aria-label="Menu" aria-expanded={open}>
          <Icon name={open ? "x" : "menu"} />
        </button>
      </div>
      {open && (
        <nav className="max-h-[calc(100vh-5rem)] overflow-y-auto px-5 pb-8 lg:hidden">
          <div className="mb-2 text-xs font-bold tracking-wider text-body uppercase">Services</div>
          {SERVICES.map((s) => (
            <Link key={s.slug} href={`/services/${s.slug}`} className="flex items-center gap-3 rounded-2xl px-2 py-2.5 font-semibold">
              <span className="flex size-9 items-center justify-center rounded-xl bg-brand-50 text-brand-600"><Icon name={s.icon} className="size-4" /></span>
              {s.title}
            </Link>
          ))}
          <div className="my-4 h-px bg-line" />
          {[...NAV, ...(features.estimator ? [{ href: "/estimate", label: "Cost estimator" }] : [])].map((n) => (
            <Link key={n.href} href={n.href} className="block rounded-2xl px-2 py-3 text-lg font-bold">{n.label}</Link>
          ))}
          <Link href="/contact" className="mt-4 block rounded-full bg-coral-500 py-4 text-center font-semibold text-white shadow-cta">{BRAND.copy.hero.primaryCta}</Link>
        </nav>
      )}
    </header>
  );
}
