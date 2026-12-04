"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { IconBlessing, IconCheck, IconCoin, IconGift, IconMinus, IconPlus } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { Field, Input, Textarea } from "@/components/ui/field";
import { Sheet } from "@/components/ui/sheet";
import { cn } from "@/lib/cn";
import type { EventLanguage, Occasion } from "@/lib/db/schema";
import { GUEST_DICTS, type GuestLang } from "@/lib/i18n/guest";
import { formatINR } from "@/lib/money";
import { reserveWishlistItem, sendBlessing, submitRsvp, type GuestState } from "./actions";
import { ShagunSheet, type ShagunTarget } from "./shagun-sheet";

export type GuestEvent = {
  id: string;
  title: string;
  occasion: Occasion;
  language: EventLanguage;
  shagunEnabled: boolean;
  upiId: string | null;
  upiName: string;
  wishlistEnabled: boolean;
};

export type GuestWishlistItem = {
  id: string;
  title: string;
  pricePaise: number;
  mode: "fund" | "bring";
  reserved: boolean;
  fundedPaise: number;
};

type Panel = "bless" | "wishlist" | null;

export function GuestExperience({
  event,
  functions,
  wishlist,
  initialGuest,
  appUrl,
}: {
  event: GuestEvent;
  functions: { id: string; name: string }[];
  wishlist: GuestWishlistItem[];
  initialGuest: GuestState | null;
  appUrl: string;
}) {
  const [lang, setLang] = useState<GuestLang>(event.language === "hi" ? "hi" : "en");
  const t = GUEST_DICTS[lang];
  const condolence = event.occasion === "condolence";
  const [guest, setGuest] = useState(initialGuest);
  const [editing, setEditing] = useState(!initialGuest);
  const [panel, setPanel] = useState<Panel>(null);
  const [shagunTarget, setShagunTarget] = useState<ShagunTarget | null>(null);
  const [items, setItems] = useState(wishlist);

  const canGift = !condolence && event.shagunEnabled && Boolean(event.upiId);
  const canWishlist = !condolence && event.wishlistEnabled && items.length > 0;

  return (
    <div className="space-y-5">
      {event.language === "both" && (
        <div className="flex justify-end">
          <button
            onClick={() => setLang(lang === "en" ? "hi" : "en")}
            className="min-h-11 rounded-full border border-maroon/25 bg-white/80 px-4 text-sm font-semibold text-maroon"
          >
            {t.switchTo}
          </button>
        </div>
      )}

      {editing ? (
        <RsvpForm
          t={t}
          eventId={event.id}
          condolence={condolence}
          functions={functions}
          initial={guest}
          onDone={(g) => {
            setGuest(g);
            setEditing(false);
          }}
        />
      ) : guest ? (
        <section className="rounded-3xl border border-gold/50 bg-white/85 p-6 text-center shadow-sm">
          <span className="anim-pop mx-auto mb-3 flex size-12 items-center justify-center rounded-full bg-maroon text-gold">
            <IconCheck size={22} />
          </span>
          <p className="font-display text-2xl font-semibold text-maroon">
            {guest.rsvpStatus === "no" ? t.rsvpThanksNo : t.rsvpThanks}
          </p>
          <p className="mt-1 text-ash">
            {guest.name}
            {guest.rsvpStatus !== "no" ? ` · ${guest.headcount} ${guest.headcount === 1 ? t.person : t.people}` : ""}
          </p>
          <button onClick={() => setEditing(true)} className="mt-2 min-h-11 text-sm font-semibold text-maroon underline">
            {t.editRsvp}
          </button>
          <div className="foil-rule my-6" />
          {!condolence && <p className="font-hindi text-xl text-kohl/85">{GUEST_DICTS.hi.blessingFirst}</p>}
          {!condolence && lang === "en" && <p className="mt-1 text-sm text-ash italic">{t.blessingFirst}</p>}
          <div className="mt-5 grid gap-3">
            <Button variant={canGift ? "outline" : "primary"} onClick={() => setPanel("bless")}>
              <IconBlessing size={18} />
              {condolence ? t.condolenceTitle : t.bless}
            </Button>
            {canGift && (
              <Button variant="primary" onClick={() => setShagunTarget({ itemId: null })}>
                <IconCoin size={18} />
                {t.giveShagun}
              </Button>
            )}
            {canWishlist && (
              <Button variant="ghost" onClick={() => setPanel("wishlist")}>
                <IconGift size={18} />
                {t.seeWishlist}
              </Button>
            )}
          </div>
        </section>
      ) : null}


      <BlessingSheet
        key={guest?.id ?? "anon"}
        open={panel === "bless"}
        onClose={() => setPanel(null)}
        t={t}
        eventId={event.id}
        condolence={condolence}
        defaultName={guest?.name ?? ""}
      />

      {canWishlist && (
        <Sheet open={panel === "wishlist"} onClose={() => setPanel(null)} title={t.wishlistTitle} closeLabel={t.close}>
          <p className="mb-4 text-ash">{t.wishlistSub}</p>
          <ul className="space-y-3">
            {items.map((item) => (
              <WishlistRow
                key={item.id}
                item={item}
                t={t}
                canGift={canGift}
                eventId={event.id}
                onGift={(target) => {
                  setPanel(null);
                  setShagunTarget(target);
                }}
                onReserved={() => setItems(items.map((x) => (x.id === item.id ? { ...x, reserved: true } : x)))}
              />
            ))}
          </ul>
        </Sheet>
      )}

      {canGift && shagunTarget && (
        <ShagunSheet
          key={`${shagunTarget.itemId}-${shagunTarget.suggestedPaise}`}
          open
          onClose={() => setShagunTarget(null)}
          t={t}
          eventId={event.id}
          eventTitle={event.title}
          upiId={event.upiId!}
          upiName={event.upiName}
          target={shagunTarget}
        />
      )}

      <div className="pt-6 pb-4 text-center">
        <Link
          href={`${appUrl}/?ref=invite`}
          className="inline-flex min-h-12 items-center rounded-full border border-maroon/25 px-6 font-semibold text-maroon transition hover:bg-maroon hover:text-ivory"
        >
          {t.createYourOwn}
        </Link>
        <p className="mt-3 text-xs text-ash">{t.poweredBy}</p>
      </div>
    </div>
  );
}

function RsvpForm({
  t,
  eventId,
  condolence,
  functions,
  initial,
  onDone,
}: {
  t: (typeof GUEST_DICTS)["en"];
  eventId: string;
  condolence: boolean;
  functions: { id: string; name: string }[];
  initial: GuestState | null;
  onDone: (guest: GuestState) => void;
}) {
  const [name, setName] = useState(initial?.name ?? "");
  const [phone, setPhone] = useState("");
  const [headcount, setHeadcount] = useState(Math.max(initial?.headcount ?? 1, 1));
  const [status, setStatus] = useState<GuestState["rsvpStatus"]>(initial?.rsvpStatus ?? "yes");
  const [picked, setPicked] = useState<string[]>(initial?.functionIds.length ? initial.functionIds : functions.map((f) => f.id));
  const [error, setError] = useState<{ field: string; message: string }>();
  const [pending, startTransition] = useTransition();

  function submit() {
    setError(undefined);
    if (!name.trim()) return setError({ field: "name", message: t.invalidName });
    if (phone.replace(/\D/g, "").length < 10) return setError({ field: "phone", message: t.invalidPhone });
    startTransition(async () => {
      const result = await submitRsvp(eventId, {
        name,
        phone,
        headcount,
        rsvpStatus: status,
        functionIds: status === "no" ? [] : picked,
      });
      if (result.ok) onDone(result.data);
      else if (result.error === "phone") setError({ field: "phone", message: t.invalidPhone });
      else if (result.error === "name") setError({ field: "name", message: t.invalidName });
      else setError({ field: "form", message: t.error });
    });
  }

  return (
    <section className="rounded-3xl border border-gold/50 bg-white/85 p-6 shadow-sm">
      <h2 className="font-display text-3xl font-semibold text-maroon">{condolence ? t.rsvpCondolence : t.rsvpTitle}</h2>
      {!condolence && <p className="mt-1 text-ash">{t.rsvpSub}</p>}
      <div className="mt-5 space-y-4">
        <div className="grid grid-cols-3 gap-2">
          {(
            [
              ["yes", t.attending],
              ["maybe", t.maybe],
              ["no", t.notAttending],
            ] as const
          ).map(([value, label]) => (
            <button
              key={value}
              type="button"
              onClick={() => setStatus(value)}
              className={cn(
                "min-h-12 rounded-xl border px-1 text-sm font-semibold",
                status === value ? "border-maroon bg-maroon text-ivory" : "border-maroon/20 bg-white text-kohl",
              )}
            >
              {label}
            </button>
          ))}
        </div>
        <Field label={t.yourName} error={error?.field === "name" ? error.message : undefined}>
          <Input value={name} onChange={(e) => setName(e.target.value)} placeholder={t.yourNamePlaceholder} autoComplete="name" />
        </Field>
        <Field
          label={t.phone}
          hint={t.consent}
          error={error?.field === "phone" ? error.message : undefined}
        >
          <Input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder={t.phonePlaceholder}
            inputMode="numeric"
            autoComplete="tel-national"
          />
        </Field>
        {status !== "no" && (
          <Field label={t.howMany}>
            <div className="flex items-center gap-3">
              <Button variant="outline" className="w-14 text-2xl" onClick={() => setHeadcount(Math.max(1, headcount - 1))} aria-label="−">
                <IconMinus size={20} />
              </Button>
              <span className="min-w-12 text-center text-3xl font-bold text-maroon tabular-nums">{headcount}</span>
              <Button variant="outline" className="w-14 text-2xl" onClick={() => setHeadcount(Math.min(50, headcount + 1))} aria-label="+">
                <IconPlus size={20} />
              </Button>
            </div>
          </Field>
        )}
        {status !== "no" && functions.length > 1 && (
          <Field label={t.whichFunctions}>
            <div className="flex flex-wrap gap-2">
              {functions.map((f) => {
                const on = picked.includes(f.id);
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setPicked(on ? picked.filter((x) => x !== f.id) : [...picked, f.id])}
                    className={cn(
                      "min-h-11 rounded-full border px-4 text-sm font-semibold",
                      on ? "border-maroon bg-maroon/10 text-maroon" : "border-maroon/20 bg-white text-ash",
                    )}
                  >
                    {on ? <IconCheck size={14} className="-ml-1 mr-1 inline" /> : null}
                    {f.name}
                  </button>
                );
              })}
            </div>
          </Field>
        )}
        {error?.field === "form" && <p className="text-sm text-maroon">{error.message}</p>}
        <Button className="w-full text-lg" onClick={submit} disabled={pending}>
          {pending ? t.sending : t.sendRsvp}
        </Button>
      </div>
    </section>
  );
}

function BlessingSheet({
  open,
  onClose,
  t,
  eventId,
  condolence,
  defaultName,
}: {
  open: boolean;
  onClose: () => void;
  t: (typeof GUEST_DICTS)["en"];
  eventId: string;
  condolence: boolean;
  defaultName: string;
}) {
  const [name, setName] = useState(defaultName);
  const [text, setText] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string>();
  const [pending, startTransition] = useTransition();

  function submit() {
    setError(undefined);
    if (!name.trim()) return setError(t.invalidName);
    if (!text.trim()) return;
    startTransition(async () => {
      const result = await sendBlessing(eventId, { name, text });
      if (result.ok) setSent(true);
      else setError(t.error);
    });
  }

  return (
    <Sheet open={open} onClose={onClose} title={condolence ? t.condolenceTitle : t.blessingTitle} closeLabel={t.close}>
      {sent ? (
        <div className="py-6 text-center">
          <span className="anim-pop mx-auto flex size-14 items-center justify-center rounded-full bg-maroon text-gold">
            <IconBlessing size={26} />
          </span>
          <p className="mt-4 font-display text-2xl font-semibold text-maroon">{condolence ? t.condolenceThanks : t.blessingThanks}</p>
          <Button variant="outline" className="mt-6 w-full" onClick={onClose}>
            {t.close}
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          <Field label={t.yourName}>
            <Input value={name} onChange={(e) => setName(e.target.value)} placeholder={t.yourNamePlaceholder} />
          </Field>
          <Textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={condolence ? t.condolencePlaceholder : t.blessingPlaceholder}
            maxLength={1000}
            autoFocus
          />
          {error && <p className="text-sm text-maroon">{error}</p>}
          <Button className="w-full" onClick={submit} disabled={pending || !text.trim()}>
            {pending ? t.sending : condolence ? t.condolenceTitle : t.sendBlessing}
          </Button>
        </div>
      )}
    </Sheet>
  );
}

function WishlistRow({
  item,
  t,
  canGift,
  eventId,
  onGift,
  onReserved,
}: {
  item: GuestWishlistItem;
  t: (typeof GUEST_DICTS)["en"];
  canGift: boolean;
  eventId: string;
  onGift: (target: ShagunTarget) => void;
  onReserved: () => void;
}) {
  const [pending, startTransition] = useTransition();
  const remaining = Math.max(item.pricePaise - item.fundedPaise, 0);
  const pct = Math.min(100, Math.round((item.fundedPaise / item.pricePaise) * 100));
  const fullyFunded = remaining === 0;

  function reserve() {
    startTransition(async () => {
      const result = await reserveWishlistItem(eventId, item.id);
      if (result.ok || result.error === "reserved") onReserved();
    });
  }

  return (
    <li className="rounded-2xl border border-gold/40 bg-white p-4">
      <div className="flex items-baseline justify-between gap-3">
        <span className="font-semibold">{item.title}</span>
        <span className="font-bold text-maroon tabular-nums">{formatINR(item.pricePaise)}</span>
      </div>
      {item.mode === "fund" && item.fundedPaise > 0 && (
        <div className="mt-2">
          <div className="h-2 overflow-hidden rounded-full bg-maroon/10">
            <div className="h-full bg-gold" style={{ width: `${pct}%` }} />
          </div>
          <p className="mt-1 text-xs text-ash">{pct}%</p>
        </div>
      )}
      {item.reserved ? (
        <p className="mt-3 flex items-center gap-1.5 text-sm font-semibold text-ash"><IconCheck size={16} /> {t.reserved}</p>
      ) : fullyFunded ? (
        <p className="mt-3 flex items-center gap-1.5 text-sm font-semibold text-ash"><IconCheck size={16} /> {t.funded}</p>
      ) : (
        <div className="mt-3 flex flex-wrap gap-2">
          {canGift && item.mode === "fund" && (
            <>
              <Button
                className="min-h-11 px-4 text-sm"
                onClick={() => onGift({ itemId: item.id, itemTitle: item.title, suggestedPaise: remaining })}
              >
                {t.giftAll}
              </Button>
              <Button
                variant="outline"
                className="min-h-11 px-4 text-sm"
                onClick={() => onGift({ itemId: item.id, itemTitle: item.title, suggestedPaise: Math.min(remaining, 110100) })}
              >
                {t.chipIn}
              </Button>
            </>
          )}
          <Button variant="ghost" className="min-h-11 px-4 text-sm" onClick={reserve} disabled={pending}>
            {t.bringIt}
          </Button>
        </div>
      )}
    </li>
  );
}
