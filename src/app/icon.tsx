import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#141311",
          color: "#FAF8F5",
          borderRadius: "8px",
          fontSize: 20,
          fontFamily: "Georgia, serif",
        }}
      >
        B
        <span style={{ color: "#C85A32" }}>.</span>
      </div>
    ),
    { ...size }
  );
}
