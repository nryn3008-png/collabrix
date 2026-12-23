import { ImageResponse } from "next/og";
import { geistFonts } from "@/lib/ogFont";

export const alt = "Aman Soni — Product Designer & Developer · AI-native";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const fonts = await geistFonts([500, 600, 700]);
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 80,
        background: "#eaf3fa",
        color: "#0f1c2e",
        fontFamily: "Geist",
        fontWeight: 500,
      }}
    >
      <div
        style={{
          display: "flex",
          alignSelf: "flex-start",
          padding: "12px 20px",
          borderRadius: 12,
          fontSize: 28,
          color: "#0f1c2e",
          background: "#e9b134",
          letterSpacing: 2,
        }}
      >
        PRODUCT DESIGNER &amp; DEVELOPER · AI-NATIVE
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            display: "flex",
            fontSize: 88,
            fontWeight: 600,
            letterSpacing: -3,
            lineHeight: 1.05,
          }}
        >
          I design products and build them too.
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            marginTop: 40,
            fontSize: 36,
            color: "#43536a",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 56,
              height: 56,
              marginRight: 20,
              borderRadius: 12,
              background: "#0f1c2e",
              fontSize: 34,
              fontWeight: 700,
              letterSpacing: -2,
              lineHeight: 1,
            }}
          >
            <div style={{ display: "flex", color: "#ffffff" }}>A</div>
            <div style={{ display: "flex", color: "#e9b134" }}>S</div>
          </div>
          Aman Soni
        </div>
      </div>
    </div>,
    { ...size, fonts },
  );
}
