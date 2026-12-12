export const dynamic = "force-static";
import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "UJJAINDIA Technology – Engineering Tomorrow. Building Digital Excellence.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage() {
  const logo = await readFile(join(process.cwd(), "public/brand/logo.png"));
  const src = `data:image/png;base64,${logo.toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", background: "#fff", position: "relative", fontFamily: "sans-serif" }}>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 18, background: "#d7151f", display: "flex" }} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} width={808} height={176} alt="" />
        <div style={{ marginTop: 48, fontSize: 40, color: "#16181d", fontWeight: 700 }}>Engineering Tomorrow. Building Digital Excellence.</div>
        <div style={{ marginTop: 16, fontSize: 28, color: "#4b505c" }}>Software, cloud, AI and digital transformation</div>
      </div>
    ),
    size,
  );
}
