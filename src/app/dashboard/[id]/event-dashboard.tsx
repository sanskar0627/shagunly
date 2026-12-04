"use client";

import { useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/field";
import { cn } from "@/lib/cn";
import { formatINR } from "@/lib/money";
import { addCashShagun, addWishlistItem, removeWishlistItem, setContributionStatus } from "../actions";

type GuestRow = {
  id: string;
  name: string;
  phone: string;
  headcount: number;
  rsvpStatus: "yes" | "no" | "maybe";
  functions: string[];
  createdAt: string;
};
type ContributionRow = {
  id: string;
  guestName: string;
  guestPhone: string | null;
  amountPaise: number;
  method: "upi" | "cash";
  status: "claimed" | "confirmed" | "rejected";
  itemTitle: string | null;
  note: string | null;
  createdAt: string;
};
type BlessingRow = { id: string; name: string; text: string | null; createdAt: string };
type WishlistRow = { id: string; title: string; pricePaise: number; mode: "fund" | "bring"; reservedBy: string | null; fundedPaise: number };

const TABS = ["Shagun", "Guests", "Blessings", "Wishlist"] as const;
type Tab = (typeof TABS)[number];

export function EventDashboard({
  eventId,
  eventTitle,
  hostNames,
  inviteUrl,
  giftsAllowed,
  guests,
  contributions,
  blessings,
  wishlist,
}: {
  eventId: string;
  eventTitle: string;
  hostNames: string;
  inviteUrl: string;
  giftsAllowed: boolean;
  guests: GuestRow[];
  contributions: ContributionRow[];
  blessings: BlessingRow[];
  wishlist: WishlistRow[];
}) {
  const pendingCount = contributions.filter((c) => c.status === "claimed").length;
  const [tab, setTab] = useState<Tab>(giftsAllowed ? "Shagun" : "Guests");
  const tabs = giftsAllowed ? TABS : (["Guests", "Blessings"] as const);

  return (
    <div>
      <div className="sticky top-0 z-10 -mx-5 flex gap-1 overflow-x-auto border-b border-gold/30 bg-ivory/95 px-5 backdrop-blur">
        {tabs.map((name) => (
          <button
            key={name}
            onClick={() => setTab(name)}
            className={cn(
              "min-h-12 shrink-0 border-b-2 px-3 font-semibold",
              tab === name ? "border-maroon text-maroon" : "border-transparent text-ash",
            )}
          >
            {name}
            {name === "Shagun" && pendingCount > 0 && (
              <span className="ml-1.5 rounded-full bg-gold px-2 py-0.5 text-xs text-kohl">{pendingCount}</span>
            )}
            {name === "Guests" && <span className="ml-1.5 text-xs">{guests.length}</span>}
            {name === "Blessings" && <span className="ml-1.5 text-xs">{blessings.length}</span>}
          </button>
        ))}
      </div>
      <div className="pt-5">
        {tab === "Shagun" && <ShagunTab eventId={eventId} rows={contributions} eventTitle={eventTitle} hostNames={hostNames} />}
        {tab === "Guests" && <GuestsTab rows={guests} eventTitle={eventTitle} hostNames={hostNames} inviteUrl={inviteUrl} />}
        {tab === "Blessings" && <BlessingsTab rows={blessings} />}
        {tab === "Wishlist" && <WishlistTab eventId={eventId} rows={wishlist} />}
      </div>
    </div>
  );
}

function thankYouLink(phone: string | null, name: string, eventTitle: string, hostNames: string) {
  const text = `Dear ${name}, thank you so much for your blessings and shagun for ${eventTitle}. It means a lot to our family. 🙏\n\nआपके आशीर्वाद और शगुन के लिए हृदय से धन्यवाद।\n\n${hostNames}`;
  return phone ? `https://wa.me/91${phone}?text=${encodeURIComponent(text)}` : `https://wa.me/?text=${encodeURIComponent(text)}`;
}

function ShagunTab({
  eventId,
  rows,
  eventTitle,
  hostNames,
}: {
  eventId: string;
  rows: ContributionRow[];
  eventTitle: string;
  hostNames: string;
}) {
  const [pending, startTransition] = useTransition();
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState<string>();
  const claimed = rows.filter((r) => r.status === "claimed");
  const confirmed = rows.filter((r) => r.status === "confirmed");
  const rejected = rows.filter((r) => r.status === "rejected");

  function act(id: string, status: "confirmed" | "rejected" | "claimed") {
    startTransition(() => setContributionStatus(eventId, id, status));
  }

  function addCash() {
    setError(undefined);
    startTransition(async () => {
      const result = await addCashShagun(eventId, { name, amount, note });
      if (result && "error" in result) setError(result.error);
      else {
        setName("");
        setAmount("");
        setNote("");
      }
    });
  }

  return (
    <div className="space-y-8">
      <section>
        <h3 className="font-display text-2xl font-semibold text-maroon">To confirm</h3>
        <p className="text-sm text-ash">Guests tapped &ldquo;I have sent&rdquo;. Check your bank or UPI app, then confirm.</p>
        <ul className="mt-3 space-y-2">
          {claimed.length === 0 && <li className="text-sm text-ash">Nothing waiting.</li>}
          {claimed.map((r) => (
            <li key={r.id} className="rounded-2xl border border-gold/50 bg-white p-4">
              <div className="flex items-baseline justify-between">
                <span className="font-semibold">{r.guestName}</span>
                <span className="font-display text-2xl font-semibold text-maroon">{formatINR(r.amountPaise)}</span>
              </div>
              {r.itemTitle && <p className="text-sm text-ash">For {r.itemTitle}</p>}
              <div className="mt-3 grid grid-cols-2 gap-2">
                <Button className="min-h-11 text-sm" disabled={pending} onClick={() => act(r.id, "confirmed")}>
                  Received ✓
                </Button>
                <Button variant="outline" className="min-h-11 text-sm" disabled={pending} onClick={() => act(r.id, "rejected")}>
                  Not received
                </Button>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-2xl border border-gold/40 bg-white/70 p-4">
        <h3 className="font-display text-2xl font-semibold text-maroon">Add cash or envelope</h3>
        <div className="mt-3 space-y-3">
          <Field label="Name">
            <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Mausi ji, Indore" />
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Amount (₹)">
              <Input value={amount} onChange={(e) => setAmount(e.target.value.replace(/[^\d.]/g, ""))} inputMode="decimal" placeholder="1100" />
            </Field>
            <Field label="Note">
              <Input value={note} onChange={(e) => setNote(e.target.value)} placeholder="Envelope" />
            </Field>
          </div>
          {error && <p className="text-sm text-maroon">{error}</p>}
          <Button className="w-full" onClick={addCash} disabled={pending || !name || !amount}>
            Save entry
          </Button>
        </div>
      </section>

      <section>
        <div className="flex items-baseline justify-between">
          <h3 className="font-display text-2xl font-semibold text-maroon">Received</h3>
          <span className="font-semibold">{formatINR(confirmed.reduce((s, r) => s + r.amountPaise, 0))}</span>
        </div>
        <ul className="mt-3 divide-y divide-gold/30 rounded-2xl border border-gold/40 bg-white">
          {confirmed.length === 0 && <li className="p-4 text-sm text-ash">Confirmed shagun shows here.</li>}
          {confirmed.map((r) => (
            <li key={r.id} className="flex items-center gap-3 p-4">
              <span className="min-w-0 flex-1">
                <span className="block truncate font-semibold">{r.guestName}</span>
                <span className="text-xs text-ash">
                  {r.method === "cash" ? "Cash" : "UPI"}
                  {r.itemTitle ? ` · ${r.itemTitle}` : ""}
                  {r.note ? ` · ${r.note}` : ""}
                </span>
              </span>
              <span className="font-semibold">{formatINR(r.amountPaise)}</span>
              <a
                href={thankYouLink(r.guestPhone, r.guestName, eventTitle, hostNames)}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-gold-soft px-3 py-2 text-xs font-semibold text-kohl"
              >
                Thank 🙏
              </a>
            </li>
          ))}
        </ul>
      </section>

      {rejected.length > 0 && (
        <section>
          <h3 className="font-display text-xl font-semibold text-ash">Marked not received</h3>
          <ul className="mt-2 space-y-1 text-sm text-ash">
            {rejected.map((r) => (
              <li key={r.id} className="flex justify-between">
                <span>
                  {r.guestName} · {formatINR(r.amountPaise)}
                </span>
                <button className="font-semibold text-maroon" onClick={() => act(r.id, "claimed")}>
                  Undo
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
      <a href={`/dashboard/${eventId}/export`} className="block text-center text-sm font-semibold text-maroon underline">
        Download lena-dena register (CSV)
      </a>
    </div>
  );
}

function GuestsTab({
  rows,
  eventTitle,
  hostNames,
  inviteUrl,
}: {
  rows: GuestRow[];
  eventTitle: string;
  hostNames: string;
  inviteUrl: string;
}) {
  const coming = rows.filter((r) => r.rsvpStatus === "yes");
  const people = coming.reduce((s, r) => s + r.headcount, 0);
  const reminder = (name: string) =>
    `Namaste ${name} ji 🙏 A gentle reminder for ${eventTitle}. All details here: ${inviteUrl}\n\n${hostNames}`;
  return (
    <div>
      <p className="mb-3 text-ash">
        <strong className="text-kohl">{coming.length}</strong> families coming · <strong className="text-kohl">{people}</strong> people
      </p>
      <ul className="divide-y divide-gold/30 rounded-2xl border border-gold/40 bg-white">
        {rows.length === 0 && <li className="p-4 text-sm text-ash">RSVPs show here as guests reply.</li>}
        {rows.map((r) => (
          <li key={r.id} className="p-4">
            <div className="flex items-center justify-between gap-3">
              <span className="min-w-0">
                <span className="block truncate font-semibold">{r.name}</span>
                <a href={`tel:+91${r.phone}`} className="text-sm text-ash">
                  +91 {r.phone}
                </a>
              </span>
              <span
                className={cn(
                  "shrink-0 rounded-full px-3 py-1 text-xs font-semibold",
                  r.rsvpStatus === "yes" && "bg-maroon text-ivory",
                  r.rsvpStatus === "maybe" && "bg-gold-soft text-kohl",
                  r.rsvpStatus === "no" && "bg-mist text-ash",
                )}
              >
                {r.rsvpStatus === "yes" ? `Coming · ${r.headcount}` : r.rsvpStatus === "maybe" ? "Maybe" : "Not coming"}
              </span>
            </div>
            {r.functions.length > 0 && <p className="mt-1 text-xs text-ash">{r.functions.join(" · ")}</p>}
            {r.rsvpStatus !== "no" && (
              <a
                href={`https://wa.me/91${r.phone}?text=${encodeURIComponent(reminder(r.name))}`}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-block text-sm font-semibold text-maroon"
              >
                Send reminder on WhatsApp
              </a>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

function BlessingsTab({ rows }: { rows: BlessingRow[] }) {
  return (
    <ul className="space-y-3">
      {rows.length === 0 && <li className="text-sm text-ash">Blessings from guests show here.</li>}
      {rows.map((r) => (
        <li key={r.id} className="rounded-2xl border border-gold/40 bg-white p-5">
          <p className="font-display text-xl leading-snug text-kohl italic">&ldquo;{r.text}&rdquo;</p>
          <p className="mt-2 text-sm font-semibold text-maroon">{r.name}</p>
        </li>
      ))}
    </ul>
  );
}

function WishlistTab({ eventId, rows }: { eventId: string; rows: WishlistRow[] }) {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [mode, setMode] = useState<"fund" | "bring">("fund");
  const [error, setError] = useState<string>();
  const [pending, startTransition] = useTransition();

  function add() {
    setError(undefined);
    startTransition(async () => {
      const result = await addWishlistItem(eventId, { title, price, mode });
      if (result && "error" in result) setError(result.error);
      else {
        setTitle("");
        setPrice("");
      }
    });
  }

  return (
    <div className="space-y-6">
      <ul className="space-y-2">
        {rows.length === 0 && <li className="text-sm text-ash">Add things the family needs: a mixer, a dinner set, a honeymoon fund.</li>}
        {rows.map((r) => {
          const pct = Math.min(100, Math.round((r.fundedPaise / r.pricePaise) * 100));
          return (
            <li key={r.id} className="rounded-2xl border border-gold/40 bg-white p-4">
              <div className="flex items-baseline justify-between gap-3">
                <span className="font-semibold">{r.title}</span>
                <span className="font-semibold text-maroon">{formatINR(r.pricePaise)}</span>
              </div>
              <p className="mt-1 text-sm text-ash">
                {r.reservedBy ? `${r.reservedBy} will bring it` : r.mode === "fund" ? `${formatINR(r.fundedPaise)} received (${pct}%)` : "Guests can bring this"}
              </p>
              <button
                className="mt-2 text-sm font-semibold text-ash"
                disabled={pending}
                onClick={() => startTransition(() => removeWishlistItem(eventId, r.id))}
              >
                Remove
              </button>
            </li>
          );
        })}
      </ul>
      <section className="rounded-2xl border border-gold/40 bg-white/70 p-4">
        <h3 className="font-display text-2xl font-semibold text-maroon">Add an item</h3>
        <div className="mt-3 space-y-3">
          <Field label="Item">
            <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Mixer grinder" />
          </Field>
          <Field label="Price (₹)">
            <Input value={price} onChange={(e) => setPrice(e.target.value.replace(/[^\d.]/g, ""))} inputMode="decimal" placeholder="4500" />
          </Field>
          <div className="grid grid-cols-2 gap-2">
            {(
              [
                ["fund", "Money or chip in"],
                ["bring", "Guest brings it"],
              ] as const
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                onClick={() => setMode(value)}
                className={cn(
                  "min-h-12 rounded-xl border text-sm font-semibold",
                  mode === value ? "border-maroon bg-maroon text-ivory" : "border-maroon/20 bg-white",
                )}
              >
                {label}
              </button>
            ))}
          </div>
          {error && <p className="text-sm text-maroon">{error}</p>}
          <Button className="w-full" onClick={add} disabled={pending || !title || !price}>
            Add to wishlist
          </Button>
        </div>
      </section>
    </div>
  );
}
