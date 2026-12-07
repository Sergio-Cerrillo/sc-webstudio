import { ImageResponse } from "next/og";
export const alt = "SC WebStudio — Diseño web en Mallorca";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        background: "#000",
        color: "#fff",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        padding: 70,
      }}
    >
      <div
        style={{ fontSize: 30, display: "flex", alignItems: "center", gap: 18 }}
      >
        <span style={{ width: 10, height: 10, background: "#e14747" }} />
        SC WebStudio
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: 88,
          letterSpacing: -4,
          lineHeight: 1.05,
        }}
      >
        Imagine It.
        <br />
        Experience It.
        <br />
        Digitalize It.
      </div>
      <div style={{ fontSize: 24, color: "#aaa" }}>Diseño web · Mallorca</div>
    </div>,
    size,
  );
}
