import type { Metadata } from "next";
import Link from "next/link";
import { InviteCard } from "@/app/[slug]/invite-card";
import { IconArrowLeft, IconBlessing, IconCoin, IconGift } from "@/components/icons";
import { buttonClass } from "@/components/ui/button";
import type { Event, EventFunction } from "@/lib/db/schema";

export const metadata: Metadata = { title: "Sample invite" };

const at = (iso: string) => new Date(iso);

const EVENT: Event = {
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

const FUNCTIONS: EventFunction[] = [
  { id: "f1", eventId: EVENT.id, name: "Haldi", startsAt: at("2027-02-13T10:00:00+05:30"), venue: null, sort: 0 },
  { id: "f2", eventId: EVENT.id, name: "Sangeet", startsAt: at("2027-02-13T19:30:00+05:30"), venue: null, sort: 1 },
  { id: "f3", eventId: EVENT.id, name: "Shaadi", startsAt: at("2027-02-14T19:00:00+05:30"), venue: null, sort: 2 },
];

const NEXT = [
  { Icon: IconBlessing, title: "RSVP and bless", body: "Name, number, how many people and which functions. Then a blessing in their own words." },
  { Icon: IconCoin, title: "Shagun, gently", body: "After RSVP they see ₹101, ₹501 or ₹1,100. Their UPI app opens and pays you directly." },
  { Icon: IconGift, title: "Wishlist", body: "They can gift an item, chip in with others, or say they will bring it." },
];

export default function DemoPage() {
  return (
    <main className="paper min-h-dvh">
      <div className="mx-auto max-w-5xl px-5 py-6 sm:px-6">
        <Link href="/" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-maroon">
          <IconArrowLeft size={18} />
          Shagunly
        </Link>
        <div className="mt-4 grid gap-10 lg:grid-cols-[minmax(0,26rem)_1fr] lg:items-start lg:gap-16">
          <div className="anim-unfold mx-auto w-full max-w-md">
            <InviteCard event={EVENT} functions={FUNCTIONS} />
          </div>
          <div className="lg:sticky lg:top-10">
            <h1 className="font-display text-4xl leading-tight font-semibold text-maroon sm:text-5xl">
              This is what your guests open.
            </h1>
            <p className="mt-3 text-lg text-kohl/70">
              One tap from WhatsApp, no app, no login. Below the invite, each guest can do three things.
            </p>
            <ul className="mt-8 space-y-6">
              {NEXT.map(({ Icon, title, body }) => (
                <li key={title} className="flex gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-maroon text-gold">
                    <Icon size={20} />
                  </span>
                  <span>
                    <span className="block font-display text-2xl font-semibold text-kohl">{title}</span>
                    <span className="mt-1 block leading-relaxed text-kohl/70">{body}</span>
                  </span>
                </li>
              ))}
            </ul>
            <Link href="/login?next=/dashboard/new" className={buttonClass("primary", "mt-10 w-full text-lg sm:w-auto sm:px-10")}>
              Make one for your family
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
