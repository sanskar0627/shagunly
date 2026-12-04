import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { and, eq } from "drizzle-orm";
import { readGuestSession } from "@/lib/auth/session";
import { db, schema } from "@/lib/db";
import { formatEventDate } from "@/lib/dates";
import { getPublicEvent, getWishlistProgress } from "@/lib/events/queries";
import { OCCASION_CONFIG } from "@/lib/occasions";
import { cn } from "@/lib/cn";
import { GuestExperience } from "./guest-experience";
import { InviteCard } from "./invite-card";

export const instant = false;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const data = await getPublicEvent(slug);
  if (!data) return { title: "Invite not found" };
  const { event } = data;
  const config = OCCASION_CONFIG[event.occasion];
  const title = `${config.label.en}: ${event.title}`;
  const description = `${event.hostNames} invite you. ${formatEventDate(event.startsAt)}${event.venue ? ` · ${event.venue}` : ""}`;
  return {
    title,
    description,
    openGraph: { title, description, type: "website", siteName: "Shagunly" },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function InvitePage({ params }: Props) {
  const { slug } = await params;
  const data = await getPublicEvent(slug);
  if (!data) notFound();
  const { event, functions } = data;
  const config = OCCASION_CONFIG[event.occasion];

  return (
    <main className={cn("paper min-h-dvh", config.theme === "condolence" && "theme-condolence")}>
      <div className="mx-auto max-w-md px-4 pt-6 pb-8">
        <div className="anim-unfold">
          <InviteCard event={event} functions={functions} />
        </div>
        <div className="mt-6">
          <Suspense fallback={<div className="h-64 animate-pulse rounded-3xl bg-white/60" />}>
            <GuestSection slug={slug} />
          </Suspense>
        </div>
      </div>
    </main>
  );
}

async function GuestSection({ slug }: { slug: string }) {
  const data = await getPublicEvent(slug);
  if (!data) return null;
  const { event, functions, wishlist } = data;
  const guestId = (await readGuestSession())[event.id];
  const [guest, progress] = await Promise.all([
    guestId
      ? db.query.guests.findFirst({ where: and(eq(schema.guests.id, guestId), eq(schema.guests.eventId, event.id)) })
      : Promise.resolve(undefined),
    event.wishlistEnabled ? getWishlistProgress(event.id) : Promise.resolve({} as Record<string, number>),
  ]);

  return (
    <GuestExperience
      event={{
        id: event.id,
        title: event.title,
        occasion: event.occasion,
        language: event.language,
        shagunEnabled: event.shagunEnabled,
        upiId: event.upiId,
        upiName: event.upiName ?? event.hostNames,
        wishlistEnabled: event.wishlistEnabled,
      }}
      functions={functions.map((f) => ({ id: f.id, name: f.name }))}
      wishlist={wishlist.map((item) => ({
        id: item.id,
        title: item.title,
        pricePaise: item.pricePaise,
        mode: item.mode,
        reserved: Boolean(item.reservedByGuestId),
        fundedPaise: progress[item.id] ?? 0,
      }))}
      initialGuest={
        guest
          ? {
              id: guest.id,
              name: guest.name,
              rsvpStatus: guest.rsvpStatus,
              headcount: guest.headcount,
              functionIds: guest.functionIds,
            }
          : null
      }
      appUrl={process.env.NEXT_PUBLIC_APP_URL ?? ""}
    />
  );
}
