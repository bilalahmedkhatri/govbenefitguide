import { ImageResponse } from "next/og";
import { OG_IMAGE_SIZE, SITE_DESCRIPTION } from "@/lib/site";

const TEAL = "#0f4c5c";
const TERRACOTTA = "#9a3412";
const SURFACE = "#f7f8f7";

function clamp(value: string | null, fallback: string, max: number) {
  const text = (value ?? "").trim() || fallback;
  return text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const title = clamp(searchParams.get("title"), "Government benefits and public support", 95);
  const subtitle = clamp(searchParams.get("subtitle"), SITE_DESCRIPTION, 150);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: SURFACE,
          padding: "64px 72px",
          position: "relative",
          overflow: "hidden",
          fontFamily: "geist",
        }}
      >
        <div
          style={{
            position: "absolute",
            width: 520,
            height: 520,
            borderRadius: 999,
            background: "rgba(15, 76, 92, 0.06)",
            top: -180,
            right: -140,
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 300,
            height: 300,
            borderRadius: 999,
            background: "rgba(154, 52, 18, 0.05)",
            bottom: -140,
            left: -100,
          }}
        />

        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 22, height: 22, borderRadius: 5, background: TEAL }} />
          <div style={{ fontSize: 28, color: TEAL, letterSpacing: -0.4 }}>
            Gov Benefit Guide
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            marginTop: "auto",
            maxWidth: 980,
          }}
        >
          <div
            style={{
              fontSize: title.length > 58 ? 56 : 68,
              lineHeight: 1.12,
              letterSpacing: -1.6,
              color: TEAL,
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontSize: 28,
              lineHeight: 1.4,
              marginTop: 24,
              color: "#4a5560",
            }}
          >
            {subtitle}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: `2px solid ${TEAL}`,
            marginTop: 44,
            paddingTop: 20,
          }}
        >
          <div style={{ fontSize: 23, color: TEAL }}>
            Independent directory · Official government sources
          </div>
          <div style={{ fontSize: 22, color: TERRACOTTA }}>US · CA · UK · AU</div>
        </div>
      </div>
    ),
    { width: OG_IMAGE_SIZE.width, height: OG_IMAGE_SIZE.height },
  );
}
