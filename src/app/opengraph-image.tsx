import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

export const runtime = "edge";
export const alt = `${siteConfig.name} — ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "linear-gradient(135deg, #faf7f2 0%, #f3e7e0 55%, #efe3d0 100%)",
          fontFamily: "serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 18,
              background: "linear-gradient(135deg,#e0785a,#8a4a86,#c69a54)",
            }}
          />
          <div
            style={{
              fontSize: 30,
              fontWeight: 600,
              color: "#14110f",
              letterSpacing: -0.5,
            }}
          >
            The Curated Corner
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              fontSize: 76,
              fontWeight: 700,
              color: "#14110f",
              lineHeight: 1.05,
              letterSpacing: -2,
              maxWidth: 900,
            }}
          >
            Handpicked finds for a beautifully curated life
          </div>
          <div style={{ fontSize: 30, color: "#6b5f57", maxWidth: 820 }}>
            Fashion, beauty & lifestyle edits — tested by real editors, refreshed weekly.
          </div>
        </div>

        <div style={{ display: "flex", gap: 40, fontSize: 24, color: "#8a4a86", fontWeight: 600 }}>
          <span>250K+ readers</span>
          <span>4,800 products tested</span>
          <span>4.9/5 rating</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
