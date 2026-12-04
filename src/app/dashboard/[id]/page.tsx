import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { IconArrowLeft } from "@/components/icons";
import { requireUser } from "@/lib/auth/current-user";
import { formatEventDate, formatEventTime } from "@/lib/dates";
import { getEventDashboard, getHostEvent } from "@/lib/events/queries";
import { formatINR } from "@/lib/money";
import { OCCASION_CONFIG } from "@/lib/occasions";
import { EventDashboard } from "./event-dashboard";
import { ShareCard } from "./share-card";

export const metadata: Metadata = { title: "Invite dashboard" };
export const instant = false;

type Props = { params: Promise<{ id: string }>; searchParams: Promise<{ created?: string }> };

export default async function EventDashboardPage({ params, searchParams }: Props) {
  const [{ id }, { created }] = await Promise.all([params, searchParams]);
  const user = await requireUser();
  const event = await getHostEvent(id, user.id);
  if (!event) notFound();
  const data = await getEventDashboard(event.id);
  const config = OCCASION_CONFIG[event.occasion];
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
  const inviteUrl = `${appUrl}/${event.slug}`;
  const functionNames = new Map(data.functions.map((f) => [f.id, f.name]));
  const itemTitles = new Map(data.wishlist.map((w) => [w.id, w.title]));
  const guestById = new Map(data.guests.map((g) => [g.id, g]));

  const coming = data.guests.filter((g) => g.rsvpStatus === "yes");
  const confirmedTotal = data.contributions
    .filter((c) => c.status === "confirmed")
    .reduce((sum, c) => sum + c.amountPaise, 0);
  const fundedByItem = new Map<string, number>();
  for (const c of data.contributions) {
    if (c.status === "confirmed" && c.wishlistItemId) {
      fundedByItem.set(c.wishlistItemId, (fundedByItem.get(c.wishlistItemId) ?? 0) + c.amountPaise);
    }
  }

  const shareMessage = [
    `🙏 ${event.hostNames} invite you to the ${config.label.en} of ${event.title}.`,
    `📅 ${formatEventDate(event.startsAt)}, ${formatEventTime(event.startsAt)}`,
    event.venue ? `📍 ${event.venue}` : null,
    "",
    `आप सपरिवार सादर आमंत्रित हैं। कृपया यहाँ जवाब दें:`,
    inviteUrl,
  ]
    .filter((line) => line !== null)
    .join("\n");

  const stats = [
    { label: "Families coming", value: String(coming.length) },
    { label: "People", value: String(coming.reduce((s, g) => s + g.headcount, 0)) },
    ...(config.gifts ? [{ label: "Shagun received", value: formatINR(confirmedTotal) }] : []),
    { label: "Blessings", value: String(data.blessings.length) },
  ];

  return (
    <main className="paper min-h-dvh">
      <div className="mx-auto max-w-xl px-5 pt-6 pb-16">
        <Link href="/dashboard" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-maroon">
          <IconArrowLeft size={18} />
          My invites
        </Link>
        {created && (
          <p className="anim-unfold mt-4 rounded-2xl border border-gold/60 bg-gold-soft/60 p-4 font-semibold">
            Your invite is ready. Share it with family on WhatsApp.
          </p>
        )}
        <div className="mt-4 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-sm text-ash">
              {config.label.en}, {formatEventDate(event.startsAt)}
            </p>
            <h1 className="truncate font-display text-4xl font-semibold text-maroon">{event.title}</h1>
          </div>
          <Link
            href={`/${event.slug}`}
            target="_blank"
            className="shrink-0 rounded-full border border-maroon/30 px-4 py-2 text-sm font-semibold text-maroon"
          >
            Preview
          </Link>
        </div>

        <div className="mt-5">
          <ShareCard url={inviteUrl} message={shareMessage} />
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3">
          {stats.map((s) => (
            <div key={s.label} className="rounded-2xl border border-gold/40 bg-white/80 p-4">
              <p className="text-3xl font-bold text-maroon tabular-nums">{s.value}</p>
              <p className="text-sm text-ash">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-8">
          <EventDashboard
            eventId={event.id}
            eventTitle={event.title}
            hostNames={event.hostNames}
            inviteUrl={inviteUrl}
            giftsAllowed={config.gifts}
            guests={data.guests.map((g) => ({
              id: g.id,
              name: g.name,
              phone: g.phone,
              headcount: g.headcount,
              rsvpStatus: g.rsvpStatus,
              functions: g.functionIds.map((fid) => functionNames.get(fid)).filter((n): n is string => Boolean(n)),
              createdAt: g.createdAt.toISOString(),
            }))}
            contributions={data.contributions.map((c) => ({
              id: c.id,
              guestName: c.guestName,
              guestPhone: c.guestId ? guestById.get(c.guestId)?.phone ?? null : null,
              amountPaise: c.amountPaise,
              method: c.method,
              status: c.status,
              itemTitle: c.wishlistItemId ? itemTitles.get(c.wishlistItemId) ?? null : null,
              note: c.note,
              createdAt: c.createdAt.toISOString(),
            }))}
            blessings={data.blessings.map((b) => ({
              id: b.id,
              name: b.name,
              text: b.text,
              createdAt: b.createdAt.toISOString(),
            }))}
            wishlist={data.wishlist.map((w) => ({
              id: w.id,
              title: w.title,
              pricePaise: w.pricePaise,
              mode: w.mode,
              reservedBy: w.reservedByGuestId ? guestById.get(w.reservedByGuestId)?.name ?? "A guest" : null,
              fundedPaise: fundedByItem.get(w.id) ?? 0,
            }))}
          />
        </div>
      </div>
    </main>
  );
}
