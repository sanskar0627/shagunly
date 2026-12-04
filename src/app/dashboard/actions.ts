"use server";

import { and, eq } from "drizzle-orm";
import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth/current-user";
import { db, schema } from "@/lib/db";
import { eventDataTag, eventTag, getHostEvent } from "@/lib/events/queries";
import { createEventInput, type CreateEventInput } from "@/lib/events/validation";
import { OCCASION_CONFIG } from "@/lib/occasions";
import { isReservedSlug, randomSuffix, slugify } from "@/lib/slug";
import { toPaise } from "@/lib/money";
import { z } from "zod";

export type ActionResult = { error: string; field?: string } | { ok: true } | undefined;

async function uniqueSlug(base: string) {
  const root = slugify(base) || "invite";
  const candidates = [root, `${root}-${randomSuffix(3)}`, `${root}-${randomSuffix(5)}`];
  for (const candidate of candidates) {
    if (isReservedSlug(candidate)) continue;
    const taken = await db.query.events.findFirst({
      where: eq(schema.events.slug, candidate),
      columns: { id: true },
    });
    if (!taken) return candidate;
  }
  return `${root}-${randomSuffix(8)}`;
}

export async function createEvent(raw: CreateEventInput): Promise<ActionResult> {
  const user = await requireUser();
  const parsed = createEventInput.safeParse(raw);
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    return { error: issue.message, field: String(issue.path[0] ?? "") };
  }
  const input = parsed.data;
  const config = OCCASION_CONFIG[input.occasion];
  const slug = await uniqueSlug(input.title);
  const eventId = await db.transaction(async (tx) => {
    const [event] = await tx
      .insert(schema.events)
      .values({
        hostId: user.id,
        slug,
        occasion: input.occasion,
        title: input.title,
        hostNames: input.hostNames,
        message: input.message,
        startsAt: input.startsAt,
        venue: input.venue,
        mapUrl: input.mapUrl,
        theme: config.theme,
        language: input.language,
        upiId: config.gifts && input.shagunEnabled ? input.upiId : null,
        upiName: input.upiName ?? input.hostNames,
        shagunEnabled: config.gifts && input.shagunEnabled,
        wishlistEnabled: config.wishlist && input.wishlistEnabled,
      })
      .returning({ id: schema.events.id });
    if (input.functions.length) {
      await tx.insert(schema.eventFunctions).values(
        input.functions.map((f, i) => ({
          eventId: event.id,
          name: f.name,
          startsAt: f.startsAt,
          venue: f.venue,
          sort: i,
        })),
      );
    }
    return event.id;
  });
  redirect(`/dashboard/${eventId}?created=1`);
}

async function ownedEvent(eventId: string) {
  const user = await requireUser();
  const event = await getHostEvent(eventId, user.id);
  if (!event) throw new Error("Not found");
  return event;
}

function refresh(event: { id: string; slug: string }) {
  updateTag(eventTag(event.slug));
  updateTag(eventDataTag(event.id));
}

export async function setContributionStatus(
  eventId: string,
  contributionId: string,
  status: "confirmed" | "rejected" | "claimed",
) {
  const event = await ownedEvent(eventId);
  const [row] = await db
    .update(schema.contributions)
    .set({ status })
    .where(and(eq(schema.contributions.id, contributionId), eq(schema.contributions.eventId, event.id)))
    .returning();
  if (row && status === "confirmed") {
    await db.insert(schema.ledgerEntries).values({
      ownerUserId: event.hostId,
      personName: row.guestName,
      eventId: event.id,
      direction: "received",
      amountPaise: row.amountPaise,
      note: row.method === "cash" ? "Cash" : "UPI",
    });
  }
  refresh(event);
}

const cashInput = z.object({
  name: z.string().trim().min(1).max(80),
  amount: z.coerce.number().positive().max(10_000_000),
  note: z.string().trim().max(200).optional(),
});

export async function addCashShagun(eventId: string, raw: { name: string; amount: string; note?: string }): Promise<ActionResult> {
  const event = await ownedEvent(eventId);
  const parsed = cashInput.safeParse(raw);
  if (!parsed.success) return { error: "Add a name and an amount" };
  const amountPaise = toPaise(parsed.data.amount);
  await db.insert(schema.contributions).values({
    eventId: event.id,
    guestName: parsed.data.name,
    amountPaise,
    method: "cash",
    status: "confirmed",
    note: parsed.data.note || null,
  });
  await db.insert(schema.ledgerEntries).values({
    ownerUserId: event.hostId,
    personName: parsed.data.name,
    eventId: event.id,
    direction: "received",
    amountPaise,
    note: parsed.data.note || "Cash",
  });
  refresh(event);
  return { ok: true };
}

const wishlistInput = z.object({
  title: z.string().trim().min(1).max(80),
  price: z.coerce.number().positive().max(10_000_000),
  mode: z.enum(["fund", "bring"]),
});

export async function addWishlistItem(
  eventId: string,
  raw: { title: string; price: string; mode: "fund" | "bring" },
): Promise<ActionResult> {
  const event = await ownedEvent(eventId);
  const parsed = wishlistInput.safeParse(raw);
  if (!parsed.success) return { error: "Add a name and a price" };
  const count = await db.$count(schema.wishlistItems, eq(schema.wishlistItems.eventId, event.id));
  await db.insert(schema.wishlistItems).values({
    eventId: event.id,
    title: parsed.data.title,
    pricePaise: toPaise(parsed.data.price),
    mode: parsed.data.mode,
    sort: count,
  });
  if (!event.wishlistEnabled) {
    await db.update(schema.events).set({ wishlistEnabled: true }).where(eq(schema.events.id, event.id));
  }
  refresh(event);
  return { ok: true };
}

export async function removeWishlistItem(eventId: string, itemId: string) {
  const event = await ownedEvent(eventId);
  await db
    .delete(schema.wishlistItems)
    .where(and(eq(schema.wishlistItems.id, itemId), eq(schema.wishlistItems.eventId, event.id)));
  refresh(event);
}
