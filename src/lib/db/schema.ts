import { sql } from "drizzle-orm";
import {
  boolean,
  index,
  integer,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core";

export const OCCASIONS = [
  "wedding",
  "anuprashan",
  "naamkaran",
  "mundan",
  "griha_pravesh",
  "birthday",
  "condolence",
] as const;
export type Occasion = (typeof OCCASIONS)[number];

export const LANGUAGES = ["en", "hi", "both"] as const;
export type EventLanguage = (typeof LANGUAGES)[number];

const id = () => uuid("id").primaryKey().defaultRandom();
const createdAt = () =>
  timestamp("created_at", { withTimezone: true }).notNull().defaultNow();

export const users = pgTable("users", {
  id: id(),
  phone: text("phone").notNull().unique(),
  name: text("name"),
  createdAt: createdAt(),
});

export const events = pgTable(
  "events",
  {
    id: id(),
    hostId: uuid("host_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    slug: text("slug").notNull(),
    occasion: text("occasion", { enum: OCCASIONS }).notNull(),
    title: text("title").notNull(),
    hostNames: text("host_names").notNull(),
    message: text("message"),
    startsAt: timestamp("starts_at", { withTimezone: true }).notNull(),
    venue: text("venue"),
    mapUrl: text("map_url"),
    coverUrl: text("cover_url"),
    theme: text("theme").notNull().default("classic"),
    language: text("language", { enum: LANGUAGES }).notNull().default("both"),
    upiId: text("upi_id"),
    upiName: text("upi_name"),
    shagunEnabled: boolean("shagun_enabled").notNull().default(true),
    wishlistEnabled: boolean("wishlist_enabled").notNull().default(false),
    status: text("status", { enum: ["draft", "live", "ended"] })
      .notNull()
      .default("live"),
    createdAt: createdAt(),
  },
  (t) => [uniqueIndex("events_slug_idx").on(t.slug), index("events_host_idx").on(t.hostId)],
);

export const eventFunctions = pgTable(
  "event_functions",
  {
    id: id(),
    eventId: uuid("event_id")
      .notNull()
      .references(() => events.id, { onDelete: "cascade" }),
    name: text("name").notNull(),
    startsAt: timestamp("starts_at", { withTimezone: true }),
    venue: text("venue"),
    sort: integer("sort").notNull().default(0),
  },
  (t) => [index("event_functions_event_idx").on(t.eventId)],
);

export const guests = pgTable(
  "guests",
  {
    id: id(),
    eventId: uuid("event_id")
      .notNull()
      .references(() => events.id, { onDelete: "cascade" }),
    name: text("name").notNull(),
    phone: text("phone").notNull(),
    headcount: integer("headcount").notNull().default(1),
    functionIds: uuid("function_ids")
      .array()
      .notNull()
      .default(sql`'{}'::uuid[]`),
    rsvpStatus: text("rsvp_status", { enum: ["yes", "no", "maybe"] })
      .notNull()
      .default("yes"),
    createdAt: createdAt(),
  },
  (t) => [
    index("guests_event_idx").on(t.eventId),
    uniqueIndex("guests_event_phone_idx").on(t.eventId, t.phone),
  ],
);

export const wishlistItems = pgTable(
  "wishlist_items",
  {
    id: id(),
    eventId: uuid("event_id")
      .notNull()
      .references(() => events.id, { onDelete: "cascade" }),
    title: text("title").notNull(),
    imageUrl: text("image_url"),
    pricePaise: integer("price_paise").notNull(),
    mode: text("mode", { enum: ["fund", "bring"] }).notNull().default("fund"),
    reservedByGuestId: uuid("reserved_by_guest_id").references(() => guests.id, {
      onDelete: "set null",
    }),
    sort: integer("sort").notNull().default(0),
  },
  (t) => [index("wishlist_items_event_idx").on(t.eventId)],
);

export const contributions = pgTable(
  "contributions",
  {
    id: id(),
    eventId: uuid("event_id")
      .notNull()
      .references(() => events.id, { onDelete: "cascade" }),
    guestId: uuid("guest_id").references(() => guests.id, { onDelete: "set null" }),
    guestName: text("guest_name").notNull(),
    wishlistItemId: uuid("wishlist_item_id").references(() => wishlistItems.id, {
      onDelete: "set null",
    }),
    amountPaise: integer("amount_paise").notNull(),
    method: text("method", { enum: ["upi", "cash"] }).notNull(),
    status: text("status", { enum: ["claimed", "confirmed", "rejected"] })
      .notNull()
      .default("claimed"),
    note: text("note"),
    createdAt: createdAt(),
  },
  (t) => [index("contributions_event_status_idx").on(t.eventId, t.status)],
);

export const blessings = pgTable(
  "blessings",
  {
    id: id(),
    eventId: uuid("event_id")
      .notNull()
      .references(() => events.id, { onDelete: "cascade" }),
    guestId: uuid("guest_id").references(() => guests.id, { onDelete: "set null" }),
    name: text("name").notNull(),
    text: text("text"),
    audioUrl: text("audio_url"),
    createdAt: createdAt(),
  },
  (t) => [index("blessings_event_idx").on(t.eventId)],
);

export const ledgerEntries = pgTable(
  "ledger_entries",
  {
    id: id(),
    ownerUserId: uuid("owner_user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    personName: text("person_name").notNull(),
    personPhone: text("person_phone"),
    eventId: uuid("event_id").references(() => events.id, { onDelete: "set null" }),
    direction: text("direction", { enum: ["received", "given"] }).notNull(),
    amountPaise: integer("amount_paise").notNull(),
    note: text("note"),
    date: timestamp("date", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("ledger_owner_idx").on(t.ownerUserId)],
);

export type User = typeof users.$inferSelect;
export type Event = typeof events.$inferSelect;
export type EventFunction = typeof eventFunctions.$inferSelect;
export type Guest = typeof guests.$inferSelect;
export type WishlistItem = typeof wishlistItems.$inferSelect;
export type Contribution = typeof contributions.$inferSelect;
export type Blessing = typeof blessings.$inferSelect;
