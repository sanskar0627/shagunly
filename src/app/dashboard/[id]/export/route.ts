import { getCurrentUser } from "@/lib/auth/current-user";
import { formatEventDate } from "@/lib/dates";
import { getEventDashboard, getHostEvent } from "@/lib/events/queries";

function csvCell(value: string | number | null | undefined) {
  const text = value === null || value === undefined ? "" : String(value);
  const safe = /^[=+\-@]/.test(text) ? `'${text}` : text;
  return `"${safe.replace(/"/g, '""')}"`;
}

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser();
  if (!user) return new Response("Unauthorized", { status: 401 });
  const { id } = await params;
  const event = await getHostEvent(id, user.id);
  if (!event) return new Response("Not found", { status: 404 });
  const data = await getEventDashboard(event.id);
  const guests = new Map(data.guests.map((g) => [g.id, g]));
  const items = new Map(data.wishlist.map((w) => [w.id, w.title]));

  const rows = [
    ["Name", "Phone", "Amount (INR)", "Method", "Status", "For", "Note", "Date"],
    ...data.contributions
      .filter((c) => c.status !== "rejected")
      .map((c) => [
        c.guestName,
        c.guestId ? guests.get(c.guestId)?.phone ?? "" : "",
        (c.amountPaise / 100).toFixed(2),
        c.method.toUpperCase(),
        c.status,
        c.wishlistItemId ? items.get(c.wishlistItemId) ?? "" : "Shagun",
        c.note ?? "",
        formatEventDate(c.createdAt),
      ]),
  ];
  const csv = "﻿" + rows.map((r) => r.map(csvCell).join(",")).join("\r\n");
  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${event.slug}-shagun-register.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
