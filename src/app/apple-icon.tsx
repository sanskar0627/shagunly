import { ImageResponse } from "next/og";
import { SHA_PATH, shaTransform } from "@/lib/brand-mark";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#5E0F22" }}>
        <svg width="180" height="180" viewBox="0 0 64 64">
          <rect width="64" height="64" fill="#5E0F22" />
          <path d={SHA_PATH} transform={shaTransform(64, 38)} fill="#E0B15A" />
        </svg>
      </div>
    ),
    size,
  );
}
