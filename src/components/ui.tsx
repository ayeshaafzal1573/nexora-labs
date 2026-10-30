import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { Icon } from "@/components/icons";

export const cn = (...c: Array<string | false | null | undefined>) => c.filter(Boolean).join(" ");

const variants = {
  cta: "bg-coral-500 text-white shadow-cta hover:bg-coral-600",
  primary: "bg-navy-900 text-white hover:bg-navy-800",
  outline: "border border-line bg-white text-ink hover:border-navy-900",
  ghostLight: "border border-white/20 bg-white/5 text-white backdrop-blur hover:bg-white/15",
  white: "bg-white text-navy-900 hover:bg-brand-50",
};

export function Button({ variant = "cta", size = "md", className, ...props }: ComponentProps<typeof Link> & { variant?: keyof typeof variants; size?: "md" | "lg" }) {
  return (
    <Link
      className={cn(
        "group inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition active:scale-[0.98]",
        size === "lg" ? "h-14 px-7 text-base" : "h-12 px-6 text-sm",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}

export function Arrow({ className = "size-4" }: { className?: string }) {
  return <Icon name="arrow" className={cn(className, "transition group-hover:translate-x-0.5")} />;
}

export function Eyebrow({ children, light }: { children: ReactNode; light?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold tracking-wider uppercase", light ? "bg-white/10 text-brand-200" : "bg-brand-50 text-brand-600")}>
      <span className={cn("size-1.5 rounded-full", light ? "bg-coral-400" : "bg-coral-500")} />
      {children}
    </span>
  );
}

export function Heading({ eyebrow, title, subtitle, center, light }: { eyebrow: string; title: ReactNode; subtitle?: ReactNode; center?: boolean; light?: boolean }) {
  return (
    <div className={cn("max-w-2xl", center && "mx-auto text-center")}>
      <Eyebrow light={light}>{eyebrow}</Eyebrow>
      <h2 className={cn("mt-5 font-display text-3xl leading-tight font-extrabold tracking-tight sm:text-[2.75rem]", light ? "text-white" : "text-ink")}>{title}</h2>
      {subtitle && <p className={cn("mt-4 text-lg", light ? "text-white/70" : "text-body")}>{subtitle}</p>}
    </div>
  );
}

export function Tick({ light }: { light?: boolean }) {
  return (
    <span className={cn("mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full", light ? "bg-coral-500 text-white" : "bg-brand-50 text-brand-600")}>
      <Icon name="check" className="size-3" strokeWidth={3} />
    </span>
  );
}
