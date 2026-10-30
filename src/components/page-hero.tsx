import { Eyebrow } from "@/components/ui";

export function PageHero({ eyebrow, title, subtitle }: { eyebrow: string; title: React.ReactNode; subtitle: string }) {
  return (
    <section className="relative overflow-hidden pt-40 pb-16">
      <div className="grid-bg absolute inset-0" />
      <div className="pointer-events-none absolute -top-40 left-1/2 size-[700px] -translate-x-1/2 rounded-full bg-violet-600/20 blur-[130px]" />
      <div className="relative mx-auto max-w-4xl px-4 text-center">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-6 font-display text-4xl font-bold tracking-tight sm:text-6xl">{title}</h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-white/60">{subtitle}</p>
      </div>
    </section>
  );
}
