import "server-only";
import { and, asc, desc, eq, sql } from "drizzle-orm";
import { cacheLife, cacheTag } from "next/cache";
import { db, schema } from "@/lib/db";

export const eventTag = (slug: string) => `event:${slug}`;
export const eventDataTag = (eventId: string) => `event-data:${eventId}`;

export async function getPublicEvent(slug: string) {
  "use cache";
  cacheTag(eventTag(slug));
  cacheLife("hours");
  const event = await db.query.events.findFirst({ where: eq(schema.events.slug, slug) });
  if (!event || event.status === "draft") return null;
  const [functions, wishlist] = await Promise.all([
    db.query.eventFunctions.findMany({
      where: eq(schema.eventFunctions.eventId, event.id),
      orderBy: [asc(schema.eventFunctions.sort)],
    }),
    event.wishlistEnabled
      ? db.query.wishlistItems.findMany({
          where: eq(schema.wishlistItems.eventId, event.id),
          orderBy: [asc(schema.wishlistItems.sort)],
        })
      : Promise.resolve([]),
  ]);
  return { event, functions, wishlist };
}

export async function getWishlistProgress(eventId: string) {
  "use cache";
  cacheTag(eventDataTag(eventId));
  cacheLife("minutes");
  const rows = await db
    .select({
      itemId: schema.contributions.wishlistItemId,
      total: sql<number>`coalesce(sum(${schema.contributions.amountPaise}), 0)::int`,
    })
    .from(schema.contributions)
    .where(and(eq(schema.contributions.eventId, eventId), eq(schema.contributions.status, "confirmed")))
    .groupBy(schema.contributions.wishlistItemId);
  return Object.fromEntries(rows.filter((r) => r.itemId).map((r) => [r.itemId as string, r.total]));
}

export async function getHostEvents(userId: string) {
  return db.query.events.findMany({
    where: eq(schema.events.hostId, userId),
    orderBy: [desc(schema.events.startsAt)],
  });
}

export async function getHostEvent(eventId: string, userId: string) {
  if (!/^[0-9a-f-]{36}$/.test(eventId)) return null;
  const event = await db.query.events.findFirst({
    where: and(eq(schema.events.id, eventId), eq(schema.events.hostId, userId)),
  });
  return event ?? null;
}

export async function getEventDashboard(eventId: string) {
  const [guests, contributions, blessings, wishlist, functions] = await Promise.all([
    db.query.guests.findMany({
      where: eq(schema.guests.eventId, eventId),
      orderBy: [desc(schema.guests.createdAt)],
    }),
    db.query.contributions.findMany({
      where: eq(schema.contributions.eventId, eventId),
      orderBy: [desc(schema.contributions.createdAt)],
    }),
    db.query.blessings.findMany({
      where: eq(schema.blessings.eventId, eventId),
      orderBy: [desc(schema.blessings.createdAt)],
    }),
    db.query.wishlistItems.findMany({
      where: eq(schema.wishlistItems.eventId, eventId),
      orderBy: [asc(schema.wishlistItems.sort)],
    }),
    db.query.eventFunctions.findMany({
      where: eq(schema.eventFunctions.eventId, eventId),
      orderBy: [asc(schema.eventFunctions.sort)],
    }),
  ]);
  return { guests, contributions, blessings, wishlist, functions };
}
