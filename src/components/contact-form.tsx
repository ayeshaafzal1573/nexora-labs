"use client";

import { useActionState } from "react";
import { sendEnquiry } from "@/actions/contact";
import { cn } from "@/components/ui";

const field = "w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3.5 text-white placeholder:text-white/30 focus:border-violet-400 focus:ring-4 focus:ring-violet-500/20 focus:outline-none";
const SERVICES = ["Mobile app", "Web platform", "AI solution", "UI/UX design", "MVP", "Not sure yet"];
const BUDGETS = ["< $10k", "$10k – $25k", "$25k – $50k", "$50k+"];

export function ContactForm() {
  const [state, action, pending] = useActionState(sendEnquiry, null);
  if (state?.ok) {
    return (
      <div className="rounded-3xl border border-emerald-400/30 bg-emerald-500/10 p-10 text-center">
        <div className="text-4xl">🎉</div>
        <p className="mt-4 font-display text-2xl font-bold">Message received</p>
        <p className="mt-2 text-white/60">{state.message}</p>
      </div>
    );
  }
  return (
    <form action={action} className="space-y-5">
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <div className="grid gap-5 sm:grid-cols-2">
        <input name="name" required placeholder="Your name" className={field} aria-label="Your name" />
        <input name="email" type="email" required placeholder="Work email" className={field} aria-label="Work email" />
      </div>
      <input name="company" placeholder="Company (optional)" className={field} aria-label="Company" />
      <fieldset>
        <legend className="mb-3 text-sm font-semibold text-white/70">What do you need?</legend>
        <div className="flex flex-wrap gap-2">
          {SERVICES.map((s, i) => (
            <label key={s} className="cursor-pointer">
              <input type="radio" name="service" value={s} defaultChecked={i === 0} className="peer sr-only" />
              <span className="block rounded-full border border-white/10 px-4 py-2 text-sm text-white/70 transition peer-checked:border-violet-400 peer-checked:bg-violet-500/20 peer-checked:text-white peer-focus-visible:ring-2">{s}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="mb-3 text-sm font-semibold text-white/70">Budget</legend>
        <div className="flex flex-wrap gap-2">
          {BUDGETS.map((b, i) => (
            <label key={b} className="cursor-pointer">
              <input type="radio" name="budget" value={b} defaultChecked={i === 1} className="peer sr-only" />
              <span className="block rounded-full border border-white/10 px-4 py-2 text-sm text-white/70 transition peer-checked:border-cyan-400 peer-checked:bg-cyan-500/20 peer-checked:text-white peer-focus-visible:ring-2">{b}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <textarea name="message" required minLength={20} rows={5} placeholder="Tell us about your project, goals and timeline…" className={field} aria-label="Project details" />
      {state && !state.ok && <p className="rounded-2xl bg-rose-500/15 px-4 py-3 text-sm text-rose-200">{state.message}</p>}
      <button disabled={pending} className={cn("h-14 w-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-500 font-semibold text-white shadow-lg shadow-violet-500/25 transition hover:opacity-90 disabled:opacity-60")}>
        {pending ? "Sending…" : "Send message →"}
      </button>
    </form>
  );
}
