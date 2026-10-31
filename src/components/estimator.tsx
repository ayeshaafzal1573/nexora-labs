"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ESTIMATOR } from "@/config/content";
import { calculateEstimate, money } from "@/lib/estimate";
import { Icon } from "@/components/icons";
import { cn } from "@/components/ui";

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="mb-4 flex items-center gap-3">
        <span className="flex size-8 items-center justify-center rounded-full bg-navy-900 text-sm font-bold text-white">{n}</span>
        <h3 className="font-display text-lg font-bold text-ink">{title}</h3>
      </div>
      {children}
    </div>
  );
}

const chip = (active: boolean) =>
  cn(
    "rounded-2xl border px-4 py-3 text-start text-sm font-semibold transition",
    active ? "border-brand-500 bg-brand-50 text-brand-700 ring-2 ring-brand-500/20" : "border-line bg-white text-ink hover:border-brand-200",
  );

/** Interactive price calculator: updates live and hands the result to the quote form. */
export function Estimator({ compact }: { compact?: boolean }) {
  const [platform, setPlatform] = useState("web");
  const [features, setFeatures] = useState<string[]>(["auth", "admin"]);
  const [design, setDesign] = useState("custom");
  const [timeline, setTimeline] = useState("standard");
  const est = useMemo(() => calculateEstimate({ platform, features, design, timeline }), [platform, features, design, timeline]);
  const toggle = (id: string) => setFeatures((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]));
  const query = new URLSearchParams({ platform, features: features.join(","), design, timeline }).toString();

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
      <div className="space-y-9 rounded-[2rem] border border-line bg-white p-6 shadow-card sm:p-9">
        <Step n={1} title="What are you building?">
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {ESTIMATOR.platforms.map((p) => (
              <button key={p.id} type="button" onClick={() => setPlatform(p.id)} className={chip(platform === p.id)} aria-pressed={platform === p.id}>{p.label}</button>
            ))}
          </div>
        </Step>
        <Step n={2} title="Which features do you need?">
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {ESTIMATOR.features.map((f) => {
              const on = features.includes(f.id);
              return (
                <button key={f.id} type="button" onClick={() => toggle(f.id)} className={cn(chip(on), "flex items-center gap-2.5")} aria-pressed={on}>
                  <span className={cn("flex size-5 shrink-0 items-center justify-center rounded-md border", on ? "border-brand-500 bg-brand-500 text-white" : "border-line")}>{on && <Icon name="check" className="size-3" strokeWidth={3} />}</span>
                  {f.label}
                </button>
              );
            })}
          </div>
        </Step>
        {!compact && (
          <div className="grid gap-9 sm:grid-cols-2">
            <Step n={3} title="Design level">
              <div className="grid gap-2.5">
                {ESTIMATOR.design.map((d) => <button key={d.id} type="button" onClick={() => setDesign(d.id)} className={chip(design === d.id)} aria-pressed={design === d.id}>{d.label}</button>)}
              </div>
            </Step>
            <Step n={4} title="Timeline">
              <div className="grid gap-2.5">
                {ESTIMATOR.timeline.map((t) => <button key={t.id} type="button" onClick={() => setTimeline(t.id)} className={chip(timeline === t.id)} aria-pressed={timeline === t.id}>{t.label}</button>)}
              </div>
            </Step>
          </div>
        )}
      </div>

      <aside className="lg:sticky lg:top-28 lg:self-start">
        <div className="relative overflow-hidden rounded-[2rem] bg-navy-900 p-8 text-white shadow-lift">
          <div className="pointer-events-none absolute -top-20 -right-20 size-56 rounded-full bg-brand-500/40 blur-3xl" />
          <div className="relative">
            <div className="text-sm font-semibold text-brand-200">Estimated investment</div>
            <div className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl" aria-live="polite">
              <span className="whitespace-nowrap">{money(est.low)}</span> <span className="text-white/40">–</span> <span className="whitespace-nowrap">{money(est.high)}</span>
            </div>
            <div className="mt-2 flex items-center gap-2 text-sm text-white/70"><Icon name="clock" className="size-4" /> {est.weeks[0]}–{est.weeks[1]} weeks</div>
            <ul className="mt-6 space-y-2 border-t border-white/10 pt-6 text-sm text-white/80">
              <li className="flex justify-between"><span>Platform</span><span className="font-semibold text-white">{est.platform.label}</span></li>
              <li className="flex justify-between"><span>Features</span><span className="font-semibold text-white">{est.features.length}</span></li>
              <li className="flex justify-between"><span>Design</span><span className="font-semibold text-white">{est.design.label}</span></li>
              <li className="flex justify-between"><span>Timeline</span><span className="font-semibold text-white">{est.timeline.label}</span></li>
            </ul>
            <Link href={`/contact?${query}`} className="mt-7 flex h-14 items-center justify-center gap-2 rounded-full bg-coral-500 font-semibold text-white shadow-cta transition hover:bg-coral-600">
              Get exact fixed quote <Icon name="arrow" className="size-4" />
            </Link>
            <p className="mt-4 text-center text-xs text-white/50">Indicative range. Your fixed quote follows a free 30-min call.</p>
          </div>
        </div>
      </aside>
    </div>
  );
}
