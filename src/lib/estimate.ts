import { BRAND } from "@/config/brand";
import { ESTIMATOR } from "@/config/content";

export type EstimateInput = { platform: string; features: string[]; design: string; timeline: string };

/** Returns a low–high price range and a week estimate for the chosen options. */
export function calculateEstimate(input: EstimateInput) {
  const platform = ESTIMATOR.platforms.find((p) => p.id === input.platform) ?? ESTIMATOR.platforms[0]!;
  const features = ESTIMATOR.features.filter((f) => input.features.includes(f.id));
  const design = ESTIMATOR.design.find((d) => d.id === input.design) ?? ESTIMATOR.design[1]!;
  const timeline = ESTIMATOR.timeline.find((t) => t.id === input.timeline) ?? ESTIMATOR.timeline[1]!;
  const usd = (platform.base + features.reduce((s, f) => s + f.cost, 0)) * design.factor * timeline.factor;
  const mid = usd * BRAND.currency.rate;
  // Round to a "nice" step relative to the size of the number (500 USD ≈ 140,000 PKR).
  const step = 500 * BRAND.currency.rate;
  const round = (n: number) => Math.round(n / step) * step;
  const weeks = Math.max(4, Math.round((usd / 1500) * (timeline.id === "rush" ? 0.75 : 1)));
  return { low: round(mid * 0.85), high: round(mid * 1.2), weeks: [weeks, weeks + 3] as const, platform, features, design, timeline };
}

/** Formats an amount in the brand currency; large numbers are shortened (e.g. Rs 2.2M). */
export function money(n: number) {
  const { symbol, locale } = BRAND.currency;
  const compact = n >= 1_000_000;
  return `${symbol}${new Intl.NumberFormat(locale, compact ? { notation: "compact", maximumFractionDigits: 1 } : { maximumFractionDigits: 0 }).format(n)}`;
}
