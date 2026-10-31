import { ImageResponse } from "next/og";
import { BRAND } from "@/config/brand";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** Favicon generated from the brand colours and logo mark. */
export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 16, background: `linear-gradient(135deg, ${BRAND.colors.primary}, ${BRAND.colors.dark})`, color: "white", fontSize: 36, fontWeight: 800 }}>
        {BRAND.logoMark}
      </div>
    ),
    size,
  );
}
