"use client";

import { useActionState, useState } from "react";
import { useSearchParams } from "next/navigation";
import { submitQuote } from "@/actions/quote";
import { SERVICES } from "@/lib/content";
import { calculateEstimate, money } from "@/lib/estimate";
import { Icon } from "@/components/icons";
import { cn } from "@/components/ui";

const field = "w-full rounded-2xl border border-line bg-white px-4 py-3.5 text-ink placeholder:text-body/50 transition focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15 focus:outline-none";
const BUDGETS = ["Under $5k", "$5k – $15k", "$15k – $30k", "$30k – $60k", "$60k+"];
const TIMELINES = ["ASAP", "1–3 months", "3–6 months", "Just exploring"];

function Pills({ name, options, value, onChange }: { name: string; options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => (
        <label key={o} className="cursor-pointer">
          <input type="radio" name={name} value={o} checked={value === o} onChange={() => onChange(o)} className="peer sr-only" />
          <span className="block rounded-full border border-line bg-white px-4 py-2.5 text-sm font-semibold text-ink transition peer-checked:border-brand-500 peer-checked:bg-brand-500 peer-checked:text-white peer-focus-visible:ring-4 peer-focus-visible:ring-brand-500/20">{o}</span>
        </label>
      ))}
    </div>
  );
}

/** Two-step lead form. Arriving from the estimator pre-fills the estimate and service. */
export function QuoteForm() {
  const params = useSearchParams();
  const fromEstimator = params.get("platform");
  const estimate = fromEstimator
    ? calculateEstimate({ platform: fromEstimator, features: (params.get("features") ?? "").split(",").filter(Boolean), design: params.get("design") ?? "custom", timeline: params.get("timeline") ?? "standard" })
    : null;
  const estimateText = estimate ? `${estimate.platform.label}, ${estimate.features.map((f) => f.label).join(", ") || "core features"} — ${money(estimate.low)}–${money(estimate.high)}` : "";
  // Map the estimator's platform choice onto one of the service names so it isn't listed twice.
  const PLATFORM_SERVICE: Record<string, string> = { web: "web-development", mobile: "mobile-app-development", both: "mobile-app-development", ai: "ai-development", store: "ecommerce-development" };
  const initialService = params.get("service") ?? (fromEstimator ? (SERVICES.find((s) => s.slug === PLATFORM_SERVICE[fromEstimator])?.title ?? "") : "");

  const [step, setStep] = useState(0);
  const [service, setService] = useState(initialService || SERVICES[0]!.title);
  const [budget, setBudget] = useState(BUDGETS[1]!);
  const [timeline, setTimeline] = useState(TIMELINES[1]!);
  const [details, setDetails] = useState("");
  const [state, action, pending] = useActionState(submitQuote, null);

  if (state?.ok) {
    return (
      <div className="py-10 text-center">
        <span className="mx-auto flex size-20 items-center justify-center rounded-full bg-brand-50 text-brand-600"><Icon name="check" className="size-10" strokeWidth={2.5} /></span>
        <h3 className="mt-6 font-display text-3xl font-extrabold text-ink">Request received!</h3>
        <p className="mx-auto mt-3 max-w-sm text-body">{state.message}</p>
        <ol className="mx-auto mt-8 max-w-sm space-y-3 text-start text-sm">
          {["We review your project details", "You get an email to book your free call", "Fixed-price proposal within 3 days"].map((x, i) => (
            <li key={x} className="flex items-center gap-3"><span className="flex size-7 items-center justify-center rounded-full bg-navy-900 text-xs font-bold text-white">{i + 1}</span>{x}</li>
          ))}
        </ol>
      </div>
    );
  }

  const services = [...new Set([initialService, ...SERVICES.map((s) => s.title), "Not sure yet"].filter(Boolean))];

  return (
    <form action={action}>
      <div className="mb-8 flex items-center gap-3">
        {["Your project", "Your details"].map((label, i) => (
          <div key={label} className="flex flex-1 items-center gap-3">
            <span className={cn("flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-bold transition", i <= step ? "bg-brand-500 text-white" : "bg-soft text-body")}>{i < step ? <Icon name="check" className="size-4" strokeWidth={3} /> : i + 1}</span>
            <span className={cn("text-sm font-semibold", i <= step ? "text-ink" : "text-body")}>{label}</span>
            {i === 0 && <span className={cn("h-0.5 flex-1 rounded-full", step > 0 ? "bg-brand-500" : "bg-line")} />}
          </div>
        ))}
      </div>

      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <input type="hidden" name="estimate" value={estimateText} />

      <div className={cn("space-y-7", step !== 0 && "hidden")}>
        {estimate && (
          <div className="flex items-center justify-between gap-4 rounded-2xl bg-brand-50 px-5 py-4">
            <div>
              <div className="text-xs font-bold tracking-wider text-brand-600 uppercase">Your estimate</div>
              <div className="font-display text-xl font-extrabold text-ink">{money(estimate.low)} – {money(estimate.high)}</div>
            </div>
            <span className="text-sm text-body">{estimate.weeks[0]}–{estimate.weeks[1]} weeks</span>
          </div>
        )}
        <div><div className="mb-3 text-sm font-bold text-ink">What do you need?</div><Pills name="service" options={services} value={service} onChange={setService} /></div>
        <div><div className="mb-3 text-sm font-bold text-ink">Estimated budget</div><Pills name="budget" options={BUDGETS} value={budget} onChange={setBudget} /></div>
        <div><div className="mb-3 text-sm font-bold text-ink">When do you want to start?</div><Pills name="timeline" options={TIMELINES} value={timeline} onChange={setTimeline} /></div>
        <label className="block">
          <span className="mb-3 block text-sm font-bold text-ink">Tell us about your project</span>
          <textarea name="details" value={details} onChange={(e) => setDetails(e.target.value)} rows={5} placeholder="What problem does it solve? Who are the users? Any apps you like?" className={field} />
        </label>
        <button
          type="button"
          onClick={() => setStep(1)}
          disabled={details.trim().length < 20}
          className="flex h-14 w-full items-center justify-center gap-2 rounded-full bg-navy-900 font-semibold text-white transition hover:bg-navy-800 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Continue <Icon name="arrow" className="size-4" />
        </button>
        {details.trim().length > 0 && details.trim().length < 20 && <p className="-mt-4 text-center text-xs text-body">A few more words, please ({20 - details.trim().length} to go)</p>}
      </div>

      <div className={cn("space-y-4", step !== 1 && "hidden")}>
        <div className="grid gap-4 sm:grid-cols-2">
          <input name="name" required={step === 1} placeholder="Full name *" className={field} aria-label="Full name" autoComplete="name" />
          <input name="email" type="email" required={step === 1} placeholder="Work email *" className={field} aria-label="Email" autoComplete="email" />
          <input name="phone" placeholder="Phone / WhatsApp" className={field} aria-label="Phone or WhatsApp" autoComplete="tel" />
          <input name="company" placeholder="Company (optional)" className={field} aria-label="Company" autoComplete="organization" />
        </div>
        {state && !state.ok && <p className="rounded-2xl bg-coral-50 px-4 py-3 text-sm font-medium text-coral-600">{state.message}</p>}
        <div className="flex gap-3 pt-2">
          <button type="button" onClick={() => setStep(0)} className="h-14 rounded-full border border-line px-6 font-semibold text-ink hover:border-navy-900">Back</button>
          <button disabled={pending} className="flex h-14 flex-1 items-center justify-center gap-2 rounded-full bg-coral-500 font-semibold text-white shadow-cta transition hover:bg-coral-600 disabled:opacity-60">
            {pending ? "Sending…" : <>Get my free quote <Icon name="arrow" className="size-4" /></>}
          </button>
        </div>
        <p className="flex items-center justify-center gap-2 pt-1 text-xs text-body"><Icon name="shield" className="size-4 text-brand-600" /> Your details are confidential. We&apos;re happy to sign an NDA.</p>
      </div>
    </form>
  );
}
