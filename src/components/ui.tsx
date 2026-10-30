import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

export const cn = (...c: Array<string | false | null | undefined>) => c.filter(Boolean).join(" ");

export function ButtonLink({ variant = "primary", className, ...props }: ComponentProps<typeof Link> & { variant?: "primary" | "ghost" }) {
  return (
    <Link
      className={cn(
        "group inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition active:scale-[0.98]",
        variant === "primary"
          ? "bg-white text-black hover:bg-violet-200"
          : "border border-white/15 bg-white/5 text-white backdrop-blur hover:bg-white/10",
        className,
      )}
      {...props}
    />
  );
}

export function Arrow() {
  return (
    <svg viewBox="0 0 24 24" className="size-4 transition group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
      <path d="M5 12h14m-6-6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold tracking-wider text-violet-200 uppercase">
      <span className="size-1.5 rounded-full bg-gradient-to-r from-violet-400 to-cyan-400" />
      {children}
    </span>
  );
}

export function SectionHead({ eyebrow, title, subtitle, center }: { eyebrow: string; title: ReactNode; subtitle?: string; center?: boolean }) {
  return (
    <div className={cn("max-w-2xl", center && "mx-auto text-center")}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">{title}</h2>
      {subtitle && <p className="mt-4 text-lg text-white/60">{subtitle}</p>}
    </div>
  );
}

export function Check() {
  return (
    <svg viewBox="0 0 24 24" className="size-4 shrink-0 text-emerald-400" fill="none" stroke="currentColor" strokeWidth={2.5} aria-hidden>
      <path d="m5 12 5 5L20 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CTA() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-24">
      <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-violet-600/40 via-indigo-600/20 to-cyan-500/30 p-10 text-center sm:p-20">
        <div className="grid-bg absolute inset-0" />
        <div className="relative">
          <h2 className="mx-auto max-w-3xl font-display text-4xl font-bold tracking-tight text-white sm:text-6xl">Have an idea? Let&apos;s build it together.</h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-white/70">Book a free 30-minute strategy call. You&apos;ll leave with a scoped plan, timeline and estimate — no strings attached.</p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/contact">Start your project <Arrow /></ButtonLink>
            <ButtonLink href="/work" variant="ghost">See our work</ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
