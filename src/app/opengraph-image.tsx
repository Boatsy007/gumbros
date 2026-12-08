import { ImageResponse } from "next/og";

export const alt = "Gippsland Firewood: Don't stay frozen this winter.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#191919", color: "#f8f5f0", padding: 80 }}>
        <div style={{ display: "flex", fontSize: 30, fontWeight: 700, letterSpacing: 6, color: "#d94b08" }}>GIPPSLAND FIREWOOD</div>
        <div style={{ display: "flex", fontSize: 96, fontWeight: 800, lineHeight: 1, letterSpacing: -3, maxWidth: 900 }}>
          Don&apos;t stay frozen this winter.
        </div>
        <div style={{ display: "flex", fontSize: 32, color: "rgba(248,245,240,0.75)" }}>
          Premium red gum firewood, delivered across Gippsland.
        </div>
      </div>
    ),
    size,
  );
}
