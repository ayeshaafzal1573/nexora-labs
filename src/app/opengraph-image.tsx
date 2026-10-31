import { ImageResponse } from "next/og";
import { BRAND } from "@/config/brand";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = BRAND.seo.title;

/** Social share image generated from the brand config. */
export default function OgImage() {
  const { colors, copy } = BRAND;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: `linear-gradient(135deg, ${colors.dark} 0%, ${colors.primary} 130%)`, color: "white" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 36, fontWeight: 800 }}>
          <div style={{ width: 56, height: 56, borderRadius: 16, background: colors.primary, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 30 }}>{BRAND.logoMark}</div>
          {BRAND.name}
        </div>
        <div style={{ marginTop: 40, fontSize: 68, fontWeight: 800, lineHeight: 1.05, maxWidth: 950 }}>{`${copy.hero.title} ${copy.hero.highlight}`}</div>
        <div style={{ marginTop: 30, fontSize: 30, opacity: 0.8 }}>{BRAND.tagline}</div>
        <div style={{ marginTop: 40, display: "flex", background: colors.accent, borderRadius: 999, padding: "16px 32px", fontSize: 28, fontWeight: 700, alignSelf: "flex-start" }}>{`${copy.hero.primaryCta} →`}</div>
      </div>
    ),
    size,
  );
}
