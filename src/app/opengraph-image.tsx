import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

export const alt = `${siteConfig.name} — ${siteConfig.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "90px",
          background: "#0a0a0f",
          backgroundImage:
            "radial-gradient(circle at 22% 18%, rgba(108,99,255,0.30), transparent 45%), radial-gradient(circle at 82% 85%, rgba(168,85,247,0.22), transparent 45%)",
        }}
      >
        {/* Availability pill */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            marginBottom: "34px",
          }}
        >
          <div
            style={{
              width: "16px",
              height: "16px",
              borderRadius: "9999px",
              background: "#22c55e",
            }}
          />
          <div style={{ fontSize: "26px", color: "#a0a0b5" }}>
            Available for work
          </div>
        </div>

        <div style={{ fontSize: "34px", color: "#6c63ff", marginBottom: "6px" }}>
          Hi, I&apos;m
        </div>
        <div
          style={{
            fontSize: "74px",
            fontWeight: 800,
            color: "#f0f0f5",
            lineHeight: 1.08,
            maxWidth: "1000px",
          }}
        >
          {siteConfig.name}
        </div>
        <div
          style={{
            fontSize: "44px",
            fontWeight: 700,
            color: "#a855f7",
            marginTop: "22px",
          }}
        >
          {siteConfig.role}
        </div>
        <div
          style={{
            fontSize: "27px",
            color: "#a0a0b5",
            marginTop: "26px",
            maxWidth: "920px",
            lineHeight: 1.4,
          }}
        >
          Building scalable, enterprise-grade web applications with React.js &
          Next.js.
        </div>

        {/* Trusted-by */}
        <div
          style={{
            display: "flex",
            gap: "18px",
            marginTop: "50px",
            fontSize: "22px",
            color: "#6b6b80",
          }}
        >
          <div>BRI</div>
          <div>·</div>
          <div>UOB</div>
          <div>·</div>
          <div>Prudential</div>
          <div>·</div>
          <div>XL Axiata</div>
          <div>·</div>
          <div>Bank Indonesia</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
