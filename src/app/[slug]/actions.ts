"use server";

import { and, eq, isNull } from "drizzle-orm";
import { updateTag } from "next/cache";
import { z } from "zod";
import { readGuestSession, rememberGuest } from "@/lib/auth/session";
import { db, schema } from "@/lib/db";
import { eventTag } from "@/lib/events/queries";
import { normalizeIndianPhone } from "@/lib/phone";

export type GuestState = { id: string; name: string; rsvpStatus: "yes" | "no" | "maybe"; headcount: number; functionIds: string[] };
type Result<T> = { ok: true; data: T } | { ok: false; error: string };

async function liveEvent(eventId: string) {
  if (!/^[0-9a-f-]{36}$/.test(eventId)) return null;
  const event = await db.query.events.findFirst({ where: eq(schema.events.id, eventId) });
  return event && event.status !== "draft" ? event : null;
}

async function currentGuest(eventId: string) {
  const guestId = (await readGuestSession())[eventId];
  if (!guestId) return null;
  const guest = await db.query.guests.findFirst({
    where: and(eq(schema.guests.id, guestId), eq(schema.guests.eventId, eventId)),
  });
  return guest ?? null;
}

const rsvpInput = z.object({
  name: z.string().trim().min(1).max(80),
  phone: z.string(),
  headcount: z.number().int().min(1).max(50),
  rsvpStatus: z.enum(["yes", "no", "maybe"]),
  functionIds: z.array(z.string().uuid()).max(20),
});

export async function submitRsvp(eventId: string, raw: z.input<typeof rsvpInput>): Promise<Result<GuestState>> {
  const event = await liveEvent(eventId);
  if (!event) return { ok: false, error: "event" };
  const parsed = rsvpInput.safeParse(raw);
  if (!parsed.success) return { ok: false, error: "name" };
  const phone = normalizeIndianPhone(parsed.data.phone);
  if (!phone) return { ok: false, error: "phone" };
  const values = {
    eventId: event.id,
    name: parsed.data.name,
    phone,
    headcount: parsed.data.rsvpStatus === "no" ? 0 : parsed.data.headcount,
    rsvpStatus: parsed.data.rsvpStatus,
    functionIds: parsed.data.functionIds,
  };
  const [guest] = await db
    .insert(schema.guests)
    .values(values)
    .onConflictDoUpdate({
      target: [schema.guests.eventId, schema.guests.phone],
      set: { name: values.name, headcount: values.headcount, rsvpStatus: values.rsvpStatus, functionIds: values.functionIds },
    })
    .returning();
  await rememberGuest(event.id, guest.id);
  return {
    ok: true,
    data: { id: guest.id, name: guest.name, rsvpStatus: guest.rsvpStatus, headcount: guest.headcount, functionIds: guest.functionIds },
  };
}

const blessingInput = z.object({ name: z.string().trim().min(1).max(80), text: z.string().trim().min(1).max(1000) });

export async function sendBlessing(eventId: string, raw: z.input<typeof blessingInput>): Promise<Result<null>> {
  const event = await liveEvent(eventId);
  if (!event) return { ok: false, error: "event" };
  const parsed = blessingInput.safeParse(raw);
  if (!parsed.success) return { ok: false, error: "name" };
  const guest = await currentGuest(event.id);
  await db.insert(schema.blessings).values({
    eventId: event.id,
    guestId: guest?.id ?? null,
    name: parsed.data.name,
    text: parsed.data.text,
  });
  return { ok: true, data: null };
}

const claimInput = z.object({
  amountPaise: z.number().int().min(100).max(100_000_00),
  wishlistItemId: z.string().uuid().nullable(),
});

export async function claimShagun(eventId: string, raw: z.input<typeof claimInput>): Promise<Result<null>> {
  const event = await liveEvent(eventId);
  if (!event || !event.shagunEnabled || !event.upiId) return { ok: false, error: "event" };
  const parsed = claimInput.safeParse(raw);
  if (!parsed.success) return { ok: false, error: "amount" };
  const guest = await currentGuest(event.id);
  if (!guest) return { ok: false, error: "rsvp" };
  await db.insert(schema.contributions).values({
    eventId: event.id,
    guestId: guest.id,
    guestName: guest.name,
    wishlistItemId: parsed.data.wishlistItemId,
    amountPaise: parsed.data.amountPaise,
    method: "upi",
    status: "claimed",
  });
  return { ok: true, data: null };
}

export async function reserveWishlistItem(eventId: string, itemId: string): Promise<Result<null>> {
  const event = await liveEvent(eventId);
  if (!event || !event.wishlistEnabled) return { ok: false, error: "event" };
  const guest = await currentGuest(event.id);
  if (!guest) return { ok: false, error: "rsvp" };
  const [row] = await db
    .update(schema.wishlistItems)
    .set({ reservedByGuestId: guest.id })
    .where(
      and(
        eq(schema.wishlistItems.id, itemId),
        eq(schema.wishlistItems.eventId, event.id),
        isNull(schema.wishlistItems.reservedByGuestId),
      ),
    )
    .returning({ id: schema.wishlistItems.id });
  if (!row) return { ok: false, error: "reserved" };
  updateTag(eventTag(event.slug));
  return { ok: true, data: null };
}
