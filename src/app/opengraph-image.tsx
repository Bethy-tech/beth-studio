import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site";

export const alt = `${siteConfig.name} — ${siteConfig.role}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#FAF8F5",
          padding: "72px",
          color: "#141311",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 24,
          }}
        >
          <span>Beth. Studio</span>
          <span style={{ color: "#C85A32", fontSize: 18 }}>
            San Francisco &amp; Remote
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div style={{ fontSize: 68, lineHeight: 1.08, maxWidth: "960px" }}>
            Designing calm, tactile digital products &amp; brand worlds.
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 26,
              color: "#5C574F",
              maxWidth: "820px",
            }}
          >
            {`${siteConfig.founder} — ${siteConfig.role}`}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "32px",
            fontSize: 18,
            color: "#5C574F",
            borderTop: "1px solid #E4DFD6",
            paddingTop: "24px",
          }}
        >
          <span>Brand Identity</span>
          <span>&bull;</span>
          <span>Product Design</span>
          <span>&bull;</span>
          <span>Next.js &amp; TypeScript Engineering</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
