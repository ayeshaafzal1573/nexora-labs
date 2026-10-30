import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Nexora Labs — App, Web & AI Development";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "linear-gradient(135deg, #0a1633 0%, #1d36b8 100%)", color: "white" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 36, fontWeight: 800 }}>
          <div style={{ width: 56, height: 56, borderRadius: 16, background: "#3d63ff", display: "flex" }} />
          Nexora Labs
        </div>
        <div style={{ marginTop: 40, fontSize: 72, fontWeight: 800, lineHeight: 1.05, maxWidth: 900 }}>We build apps that grow your business</div>
        <div style={{ marginTop: 30, fontSize: 30, color: "#c2d3ff" }}>Mobile · Web · AI · Fixed quotes · 100% code ownership</div>
        <div style={{ marginTop: 40, display: "flex", background: "#ff6a2c", borderRadius: 999, padding: "16px 32px", fontSize: 28, fontWeight: 700, alignSelf: "flex-start" }}>Get a free quote →</div>
      </div>
    ),
    size,
  );
}
