import { ESTIMATOR } from "@/lib/content";

export type EstimateInput = { platform: string; features: string[]; design: string; timeline: string };

/** Returns a low–high price range and a week estimate for the chosen options. */
export function calculateEstimate(input: EstimateInput) {
  const platform = ESTIMATOR.platforms.find((p) => p.id === input.platform) ?? ESTIMATOR.platforms[0]!;
  const features = ESTIMATOR.features.filter((f) => input.features.includes(f.id));
  const design = ESTIMATOR.design.find((d) => d.id === input.design) ?? ESTIMATOR.design[1]!;
  const timeline = ESTIMATOR.timeline.find((t) => t.id === input.timeline) ?? ESTIMATOR.timeline[1]!;
  const mid = (platform.base + features.reduce((s, f) => s + f.cost, 0)) * design.factor * timeline.factor;
  const round = (n: number) => Math.round(n / 500) * 500;
  const weeks = Math.max(4, Math.round((mid / 1500) * (timeline.id === "rush" ? 0.75 : 1)));
  return { low: round(mid * 0.85), high: round(mid * 1.2), weeks: [weeks, weeks + 3] as const, platform, features, design, timeline };
}

export const money = (n: number) => `$${n.toLocaleString("en-US")}`;
