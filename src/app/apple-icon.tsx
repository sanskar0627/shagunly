import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#5E0F22" }}>
        <div
          style={{
            width: 120,
            height: 120,
            borderRadius: 999,
            background: "#E0B15A",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: "4px solid #F2DCAE",
          }}
        >
          <svg width="60" height="70" viewBox="0 0 24 28">
            <path d="M12 0c3 4 6 6.5 6 10.5a6 6 0 0 1-12 0C6 6.5 9 4 12 0Z" fill="#5E0F22" />
            <rect x="10.5" y="18" width="3" height="10" rx="1.5" fill="#5E0F22" />
          </svg>
        </div>
      </div>
    ),
    size,
  );
}
