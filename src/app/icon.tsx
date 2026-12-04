import { ImageResponse } from "next/og";
import { SHA_PATH, shaTransform } from "@/lib/brand-mark";

export const size = { width: 512, height: 512 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex" }}>
        <svg width="512" height="512" viewBox="0 0 64 64">
          <rect width="64" height="64" rx="14" fill="#5E0F22" />
          <path d={SHA_PATH} transform={shaTransform(64, 40)} fill="#E0B15A" />
        </svg>
      </div>
    ),
    size,
  );
}
