import { ImageResponse } from "next/og"
import { hero } from "@/content/landing"

export const alt = "BuiltByAngelo — Your coding agent should know the code you ship today."
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f6f4ee",
          color: "#16150f",
          padding: "72px 80px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 30, fontWeight: 600 }}>
          <div style={{ width: 18, height: 18, borderRadius: 4, background: "#1d46c4" }} />
          BuiltByAngelo
        </div>
        <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.04, letterSpacing: -2.5, maxWidth: 1000 }}>
          {hero.headline}
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#57544b" }}>
          Claude Code and Cursor setup · TypeScript / Next.js
        </div>
      </div>
    ),
    size,
  )
}
