import type { Event, EventFunction } from "@/lib/db/schema";

const at = (iso: string) => new Date(iso);

export const DEMO_EVENT: Event = {
  id: "00000000-0000-0000-0000-000000000000",
  hostId: "00000000-0000-0000-0000-000000000000",
  slug: "priya-rahul",
  occasion: "wedding",
  title: "Priya & Rahul",
  hostNames: "The Sharma and Verma families",
  message: "Your presence and blessings will make our day complete.",
  startsAt: at("2027-02-14T19:00:00+05:30"),
  venue: "Sagar Lawns, Hoshangabad Road, Bhopal",
  mapUrl: "https://maps.google.com/?q=Bhopal",
  coverUrl: null,
  theme: "classic",
  language: "both",
  upiId: null,
  upiName: null,
  shagunEnabled: true,
  wishlistEnabled: true,
  status: "live",
  createdAt: at("2026-12-01T10:00:00+05:30"),
};

export const DEMO_FUNCTIONS: EventFunction[] = [
  { id: "f1", eventId: DEMO_EVENT.id, name: "Haldi", startsAt: at("2027-02-13T10:00:00+05:30"), venue: null, sort: 0 },
  { id: "f2", eventId: DEMO_EVENT.id, name: "Sangeet", startsAt: at("2027-02-13T19:30:00+05:30"), venue: null, sort: 1 },
  { id: "f3", eventId: DEMO_EVENT.id, name: "Shaadi", startsAt: at("2027-02-14T19:00:00+05:30"), venue: null, sort: 2 },
];
