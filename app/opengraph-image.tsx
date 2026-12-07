import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "GitHub-RoundUp — your year on GitHub, rounded up";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#f3efe4",
          color: "#111111",
          display: "flex",
          flexDirection: "column",
          height: "100%",
          justifyContent: "space-between",
          padding: "72px",
          width: "100%",
        }}
      >
        <div style={{ display: "flex", fontSize: 32, fontWeight: 800 }}>
          GitHub-Round<span style={{ background: "#c6ff3a", padding: "0 8px" }}>Up</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ color: "#3f8f0f", fontSize: 28, fontWeight: 700, letterSpacing: 4, textTransform: "uppercase" }}>
            GitHub year in review
          </div>
          <div style={{ fontSize: 76, fontWeight: 800, letterSpacing: -4, lineHeight: 1.05 }}>
            Your year on GitHub, rounded up.
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 24, fontWeight: 600 }}>
          Turn public GitHub activity into an interactive story.
        </div>
      </div>
    ),
    { ...size },
  );
}
