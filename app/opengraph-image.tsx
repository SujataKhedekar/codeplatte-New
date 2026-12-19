import { ImageResponse } from "next/og";

export const alt = "Code Palette — 360° Creative Digital Marketing Agency";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const inks = ["#ff4f1f", "#9b8af0", "#d6ec4c", "#2f56ff"];

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#f3efe7", color: "#0e0d0c", padding: 64 }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, letterSpacing: 2, textTransform: "uppercase" }}>
          <span>Code Palette</span>
          <span>Mumbai · Est. 2020</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 104, fontWeight: 800, lineHeight: 0.9, letterSpacing: -4, textTransform: "uppercase" }}>
          <span>We make brands</span>
          <span style={{ color: "#ff4f1f" }}>impossible</span>
          <span>to ignore.</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ display: "flex", gap: 8 }}>
            {inks.map((c) => (
              <div key={c} style={{ flex: 1, height: 18, borderRadius: 9, background: c }} />
            ))}
          </div>
          <span style={{ fontSize: 26 }}>360° Creative Digital Marketing Agency — Brand · Web · Growth</span>
        </div>
      </div>
    ),
    size,
  );
}
