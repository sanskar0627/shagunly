"use client";

import Image from "next/image";
import { useEffect, useMemo, useState, useSyncExternalStore, useTransition } from "react";
import QRCode from "qrcode";
import { IconCheck, IconCopy, IconLock } from "@/components/icons";
import { Button, buttonClass } from "@/components/ui/button";
import { Input } from "@/components/ui/field";
import { Sheet } from "@/components/ui/sheet";
import { cn } from "@/lib/cn";
import type { GuestDict } from "@/lib/i18n/guest";
import { formatINR, SHAGUN_AMOUNTS, toPaise } from "@/lib/money";
import { buildUpiLink } from "@/lib/upi";
import { claimShagun } from "./actions";

const noopSubscribe = () => () => {};

export type ShagunTarget = { itemId: string | null; itemTitle?: string; suggestedPaise?: number };

export function ShagunSheet({
  open,
  onClose,
  t,
  eventId,
  eventTitle,
  upiId,
  upiName,
  target,
}: {
  open: boolean;
  onClose: () => void;
  t: GuestDict;
  eventId: string;
  eventTitle: string;
  upiId: string;
  upiName: string;
  target: ShagunTarget;
}) {
  const [amount, setAmount] = useState<number | null>(target.suggestedPaise ?? toPaise(501));
  const [custom, setCustom] = useState("");
  const [opened, setOpened] = useState(false);
  const [done, setDone] = useState(false);
  const [copied, setCopied] = useState(false);
  const [qr, setQr] = useState<string>();
  const [error, setError] = useState<string>();
  const [pending, startTransition] = useTransition();
  const isMobile = useSyncExternalStore(
    noopSubscribe,
    () => /Android|iPhone|iPad|iPod/i.test(navigator.userAgent),
    () => true,
  );

  const amountPaise = custom ? toPaise(Number(custom) || 0) : amount ?? 0;
  const link = useMemo(
    () =>
      buildUpiLink({
        upiId,
        payeeName: upiName,
        amountPaise: Math.max(amountPaise, 100),
        note: target.itemTitle ? `${target.itemTitle} · ${eventTitle}` : `Shagun · ${eventTitle}`,
      }),
    [upiId, upiName, amountPaise, eventTitle, target.itemTitle],
  );

  useEffect(() => {
    if (!open || isMobile || amountPaise < 100) return;
    QRCode.toDataURL(link, { margin: 1, width: 220, color: { dark: "#2A0B12", light: "#FFFFFF" } }).then(setQr);
  }, [open, isMobile, link, amountPaise]);

  function confirmSent() {
    setError(undefined);
    if (amountPaise < 100) return setError(t.invalidAmount);
    startTransition(async () => {
      const result = await claimShagun(eventId, { amountPaise, wishlistItemId: target.itemId });
      if (result.ok) setDone(true);
      else setError(t.error);
    });
  }

  async function copy() {
    await navigator.clipboard.writeText(upiId).catch(() => undefined);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <Sheet open={open} onClose={onClose} title={t.shagunTitle} closeLabel={t.close}>
      {done ? (
        <div className="py-6 text-center">
          <span className="anim-pop mx-auto flex size-14 items-center justify-center rounded-full bg-maroon text-gold">
            <IconCheck size={26} />
          </span>
          <p className="mt-4 font-display text-2xl font-semibold text-maroon">{t.shagunThanks}</p>
          <Button variant="outline" className="mt-6 w-full" onClick={onClose}>
            {t.close}
          </Button>
        </div>
      ) : (
        <div className="space-y-5">
          {target.itemTitle && (
            <p className="rounded-xl bg-gold-soft/60 px-4 py-3 font-semibold">
              {t.shagunFor}: {target.itemTitle}
            </p>
          )}
          <p className="text-ash">{t.shagunSub}</p>
          <div className="grid grid-cols-3 gap-2">
            {SHAGUN_AMOUNTS.map((rupees) => {
              const paise = toPaise(rupees);
              const active = !custom && amount === paise;
              return (
                <button
                  key={rupees}
                  type="button"
                  onClick={() => {
                    setCustom("");
                    setAmount(paise);
                  }}
                  className={cn(
                    "min-h-14 rounded-xl border text-lg font-semibold",
                    active ? "border-maroon bg-maroon text-ivory" : "border-gold/60 bg-white text-kohl",
                  )}
                >
                  {formatINR(paise)}
                </button>
              );
            })}
            <Input
              inputMode="numeric"
              placeholder={t.customAmount}
              value={custom}
              onChange={(e) => setCustom(e.target.value.replace(/\D/g, "").slice(0, 7))}
              className={cn("min-h-14 text-center text-base", custom && "border-maroon")}
            />
          </div>

          {isMobile ? (
            <a
              href={amountPaise >= 100 ? link : undefined}
              onClick={() => setOpened(true)}
              className={buttonClass("primary", cn("w-full text-lg", amountPaise < 100 && "pointer-events-none opacity-50"))}
            >
              {t.payWithUpi} · {amountPaise >= 100 ? formatINR(amountPaise) : ""}
            </a>
          ) : (
            <div className="rounded-2xl border border-gold/40 bg-white p-4 text-center">
              <p className="text-sm text-ash">{t.scanQr}</p>
              {qr && <Image src={qr} alt="UPI QR code" width={208} height={208} unoptimized className="mx-auto mt-3" />}
            </div>
          )}

          <div className="flex items-center justify-between rounded-xl border border-maroon/15 bg-white px-4 py-3">
            <span className="truncate text-sm font-medium tracking-wide">{upiId}</span>
            <button onClick={copy} className="flex min-h-11 shrink-0 items-center gap-1.5 pl-3 text-sm font-semibold text-maroon">
              {copied ? <IconCheck size={16} /> : <IconCopy size={16} />}
              {copied ? t.copied : t.copyUpi}
            </button>
          </div>

          <div className={cn("space-y-2 rounded-2xl p-4", opened || !isMobile ? "bg-gold-soft/50" : "bg-transparent")}>
            <p className="text-sm font-semibold text-kohl/80">{t.didYouSend}</p>
            <Button variant={opened || !isMobile ? "primary" : "outline"} className="w-full" onClick={confirmSent} disabled={pending}>
              {pending ? t.sending : t.iSent}
            </Button>
            {error && <p className="text-sm text-maroon">{error}</p>}
          </div>
          <p className="flex items-center justify-center gap-1.5 text-center text-xs text-ash"><IconLock size={13} /> {t.amountPrivate}</p>
        </div>
      )}
    </Sheet>
  );
}
