import Link from "next/link";
import { Logo } from "@/components/header";
import { SERVICES } from "@/lib/content";

export function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm text-white/50">A product studio designing and building mobile apps, web platforms and AI solutions for ambitious teams.</p>
        </div>
        <div>
          <div className="text-sm font-semibold text-white">Services</div>
          <ul className="mt-4 space-y-2 text-sm text-white/50">
            {SERVICES.map((s) => <li key={s.slug}><Link href={`/services#${s.slug}`} className="hover:text-white">{s.title}</Link></li>)}
          </ul>
        </div>
        <div>
          <div className="text-sm font-semibold text-white">Company</div>
          <ul className="mt-4 space-y-2 text-sm text-white/50">
            {[["/work", "Work"], ["/about", "About"], ["/contact", "Contact"]].map(([h, l]) => <li key={h}><Link href={h} className="hover:text-white">{l}</Link></li>)}
          </ul>
        </div>
        <div>
          <div className="text-sm font-semibold text-white">Start a project</div>
          <p className="mt-4 text-sm text-white/50">Tell us about your idea and we&apos;ll reply within one business day.</p>
          <Link href="/contact" className="mt-4 inline-block text-sm font-semibold text-violet-300 hover:text-white">hello@nexoralabs.dev →</Link>
        </div>
      </div>
      <div className="border-t border-white/10 py-6 text-center text-xs text-white/40">© {new Date().getFullYear()} Nexora Labs. All rights reserved.</div>
    </footer>
  );
}
