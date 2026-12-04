import { ImageResponse } from "next/og";
import { formatEventDate } from "@/lib/dates";
import { getPublicEvent } from "@/lib/events/queries";
import { OCCASION_CONFIG } from "@/lib/occasions";

export const alt = "Shagunly invite";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const data = await getPublicEvent(slug);
  const event = data?.event;
  const config = event ? OCCASION_CONFIG[event.occasion] : null;
  const muted = config?.theme === "condolence";
  const frame = muted ? "#4A4845" : "#5E0F22";
  const accent = muted ? "#A8A39B" : "#E0B15A";

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: frame, padding: 28 }}>
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            background: "#FCF4E4",
            border: `3px solid ${accent}`,
            borderRadius: 28,
            padding: 48,
            textAlign: "center",
          }}
        >
          <div style={{ display: "flex", fontSize: 30, letterSpacing: 8, color: frame, textTransform: "uppercase" }}>
            {config?.label.en ?? "Shagunly"}
          </div>
          <div style={{ display: "flex", marginTop: 28, fontSize: 92, fontWeight: 700, color: frame, lineHeight: 1.05 }}>
            {event?.title ?? "You are invited"}
          </div>
          <div style={{ display: "flex", width: 420, height: 3, background: accent, marginTop: 36, marginBottom: 36 }} />
          <div style={{ display: "flex", fontSize: 38, color: "#2A0B12" }}>
            {event ? formatEventDate(event.startsAt) : ""}
          </div>
          {event?.venue ? (
            <div style={{ display: "flex", marginTop: 12, fontSize: 30, color: "#6B6560" }}>{event.venue.slice(0, 60)}</div>
          ) : null}
          <div style={{ display: "flex", marginTop: 40, fontSize: 26, color: frame }}>Tap to RSVP · shagunly</div>
        </div>
      </div>
    ),
    size,
  );
}
