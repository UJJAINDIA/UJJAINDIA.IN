export const dynamic = "force-static";
import { ImageResponse } from "next/og";

export const alt = "UJJAINDIA – Engineering Tomorrow. Building Digital Excellence.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#fff", padding: 80, position: "relative", fontFamily: "sans-serif" }}>
        <div style={{ position: "absolute", right: -60, top: 60, width: 520, height: 520, borderRadius: 9999, border: "3px solid #e7e9ee", display: "flex" }} />
        <div style={{ position: "absolute", right: 120, top: 60, width: 160, height: 520, borderRadius: 9999, border: "8px solid #d7151f", display: "flex" }} />
        <div style={{ position: "absolute", right: 140, top: 250, width: 120, height: 120, borderRadius: 9999, background: "#d7151f", display: "flex" }} />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 700 }}>
          <div style={{ fontSize: 40, fontWeight: 700, color: "#16181d", letterSpacing: 2 }}>UJJAINDIA</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 68, fontWeight: 700, color: "#16181d", lineHeight: 1.05 }}>Engineering Tomorrow.</div>
            <div style={{ fontSize: 68, fontWeight: 700, color: "#d7151f", lineHeight: 1.05 }}>Building Digital Excellence.</div>
          </div>
          <div style={{ fontSize: 28, color: "#4b505c" }}>Software, cloud, AI and digital transformation</div>
        </div>
      </div>
    ),
    size,
  );
}
