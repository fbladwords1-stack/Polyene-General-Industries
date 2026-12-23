import { ImageResponse } from "next/og";

export const alt = "Polyene: HDPE blow moulding in Chennai since 1958";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Default Open Graph image. Replace with brand artwork when available. */
export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "linear-gradient(160deg, #0b5377 0%, #053f5c 55%, #032233 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 40, fontWeight: 600, letterSpacing: -1 }}>Polyene</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 600, lineHeight: 1.02, letterSpacing: -3, textTransform: "uppercase" }}>
            HDPE blow moulding
          </div>
          <div style={{ fontSize: 84, fontWeight: 600, lineHeight: 1.02, letterSpacing: -3, textTransform: "uppercase" }}>
            since 1958
          </div>
          <div style={{ marginTop: 28, fontSize: 30, opacity: 0.85 }}>Chennai, India</div>
        </div>
      </div>
    ),
    size,
  );
}
