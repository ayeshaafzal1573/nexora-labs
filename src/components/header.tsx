"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { cn } from "@/components/ui";

const NAV = [
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Logo() {
  return (
    <span className="flex items-center gap-2.5 font-display text-lg font-bold text-white">
      <span className="relative flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-cyan-400">
        <span className="size-3.5 rotate-45 rounded-[3px] border-2 border-white" />
      </span>
      Nexora<span className="text-white/50">Labs</span>
    </span>
  );
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className={cn("fixed inset-x-0 top-0 z-50 transition", scrolled || open ? "border-b border-white/10 bg-[#07070c]/80 backdrop-blur-xl" : "bg-transparent")}>
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4">
        <Link href="/" aria-label="Nexora Labs home"><Logo /></Link>
        <nav className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/5 p-1 md:flex">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className={cn("rounded-full px-4 py-2 text-sm font-medium transition", pathname.startsWith(n.href) ? "bg-white text-black" : "text-white/70 hover:text-white")}>
              {n.label}
            </Link>
          ))}
        </nav>
        <Link href="/contact" className="hidden h-11 items-center rounded-full bg-gradient-to-r from-violet-500 to-cyan-500 px-5 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 transition hover:opacity-90 md:inline-flex">
          Get a free quote
        </Link>
        <button onClick={() => setOpen(!open)} className="flex size-11 items-center justify-center rounded-full border border-white/15 md:hidden" aria-label="Menu" aria-expanded={open}>
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={2}>
            <path d={open ? "M6 6l12 12M18 6 6 18" : "M4 7h16M4 12h16M4 17h16"} strokeLinecap="round" />
          </svg>
        </button>
      </div>
      {open && (
        <nav className="space-y-1 px-4 pb-6 md:hidden">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="block rounded-2xl px-4 py-3 text-lg font-semibold text-white/80 hover:bg-white/5">{n.label}</Link>
          ))}
          <Link href="/contact" className="mt-3 block rounded-2xl bg-gradient-to-r from-violet-500 to-cyan-500 px-4 py-3 text-center font-semibold">Get a free quote</Link>
        </nav>
      )}
    </header>
  );
}
