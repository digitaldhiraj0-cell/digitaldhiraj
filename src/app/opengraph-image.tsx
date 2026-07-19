import { ImageResponse } from "next/og";
import { brand } from "@/constants/site";

export const alt =
  "Digital Dhiraj - research-led growth systems for ambitious digital brands";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background:
            "radial-gradient(circle at 18% 20%, #bfdbfe 0, transparent 34%), radial-gradient(circle at 78% 72%, #dbeafe 0, transparent 30%), #ffffff",
          color: "#020617",
          padding: 72,
          position: "relative",
          overflow: "hidden",
          fontFamily: "Arial",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: 16,
                background: "#2563eb",
                color: "#ffffff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 24,
                fontWeight: 700,
              }}
            >
              DD
            </div>
            <div style={{ fontSize: 30, fontWeight: 700 }}>{brand.name}</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
            <div
              style={{
                display: "flex",
                width: 760,
                fontSize: 76,
                lineHeight: 0.95,
                fontWeight: 800,
                letterSpacing: -2,
              }}
            >
              Customer psychology into cleaner growth.
            </div>
            <div
              style={{
                display: "flex",
                width: 760,
                fontSize: 28,
                lineHeight: 1.35,
                color: "#334155",
              }}
            >
              Research, CRO, AI systems, and Next.js execution for premium
              digital brands.
            </div>
          </div>
          <div
            style={{
              display: "flex",
              gap: 14,
              color: "#1d4ed8",
              fontSize: 24,
              fontWeight: 700,
            }}
          >
            Strategy / Conversion / Build
          </div>
        </div>
      </div>
    ),
    size,
  );
}
