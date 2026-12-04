"use client";

import { useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Field, Input, Textarea } from "@/components/ui/field";
import { cn } from "@/lib/cn";
import type { EventLanguage, Occasion } from "@/lib/db/schema";
import { OCCASION_CONFIG, OCCASION_LIST } from "@/lib/occasions";
import { isValidUpiId } from "@/lib/upi";
import { createEvent } from "../actions";

type FunctionDraft = { name: string; startsAt: string; venue: string };

const NAME_LABELS: Record<Occasion, { title: string; titlePlaceholder: string; host: string; hostPlaceholder: string }> = {
  wedding: { title: "Couple's names", titlePlaceholder: "Priya & Rahul", host: "Invited by", hostPlaceholder: "Sharma & Verma families" },
  anuprashan: { title: "Baby's name", titlePlaceholder: "Baby Aarav", host: "Parents", hostPlaceholder: "Anjali & Vikas Gupta" },
  naamkaran: { title: "Baby's name", titlePlaceholder: "Daughter of Anjali & Vikas", host: "Parents", hostPlaceholder: "Anjali & Vikas Gupta" },
  mundan: { title: "Child's name", titlePlaceholder: "Aarav", host: "Parents", hostPlaceholder: "Anjali & Vikas Gupta" },
  griha_pravesh: { title: "Home name or address", titlePlaceholder: "Shubh Niwas, Arera Colony", host: "Invited by", hostPlaceholder: "The Mishra family" },
  birthday: { title: "Birthday of", titlePlaceholder: "Dadi's 75th", host: "Invited by", hostPlaceholder: "The Joshi family" },
  condolence: { title: "In loving memory of", titlePlaceholder: "Shri Ramesh Chandra Tiwari", host: "Grieving family", hostPlaceholder: "The Tiwari family" },
};

const STEPS = ["Ceremony", "Details", "Programme", "Gifts"] as const;

export function CreateEventForm() {
  const [step, setStep] = useState(0);
  const [occasion, setOccasion] = useState<Occasion>("wedding");
  const [title, setTitle] = useState("");
  const [hostNames, setHostNames] = useState("");
  const [message, setMessage] = useState("");
  const [startsAt, setStartsAt] = useState("");
  const [venue, setVenue] = useState("");
  const [mapUrl, setMapUrl] = useState("");
  const [language, setLanguage] = useState<EventLanguage>("both");
  const [functions, setFunctions] = useState<FunctionDraft[]>([]);
  const [shagunEnabled, setShagunEnabled] = useState(true);
  const [upiId, setUpiId] = useState("");
  const [upiName, setUpiName] = useState("");
  const [wishlistEnabled, setWishlistEnabled] = useState(false);
  const [error, setError] = useState<{ message: string; field?: string }>();
  const [pending, startTransition] = useTransition();

  const config = OCCASION_CONFIG[occasion];
  const labels = NAME_LABELS[occasion];

  function pickOccasion(next: Occasion) {
    setOccasion(next);
    setFunctions(OCCASION_CONFIG[next].defaultFunctions.slice(0, 2).map((name) => ({ name, startsAt: "", venue: "" })));
    setStep(1);
  }

  function validateStep() {
    setError(undefined);
    if (step === 1) {
      if (title.trim().length < 2) return setError({ message: "Add the names for the invite", field: "title" }), false;
      if (hostNames.trim().length < 2) return setError({ message: "Add who is inviting", field: "hostNames" }), false;
      if (!startsAt) return setError({ message: "Pick a date and time", field: "startsAt" }), false;
    }
    if (step === 3 && config.gifts && shagunEnabled && !isValidUpiId(upiId)) {
      return setError({ message: "Enter a valid UPI ID like name@okhdfcbank", field: "upiId" }), false;
    }
    return true;
  }

  function next() {
    if (!validateStep()) return;
    if (step === 2 && !config.gifts) return submit();
    if (step < STEPS.length - 1) setStep(step + 1);
    else submit();
  }

  function submit() {
    startTransition(async () => {
      const result = await createEvent({
        occasion,
        title,
        hostNames,
        message,
        startsAt,
        venue,
        mapUrl,
        language,
        functions: functions.filter((f) => f.name.trim()),
        shagunEnabled: config.gifts && shagunEnabled,
        upiId,
        upiName,
        wishlistEnabled: config.wishlist && wishlistEnabled,
      });
      if (result && "error" in result) setError({ message: result.error, field: result.field });
    });
  }

  const fieldError = (name: string) => (error?.field === name ? error.message : undefined);

  return (
    <div className="space-y-6">
      <ol className="flex gap-1.5" aria-label="Progress">
        {STEPS.map((label, i) => (
          <li key={label} className="flex-1">
            <div className={cn("h-1.5 rounded-full", i <= step ? "bg-maroon" : "bg-maroon/15")} />
            <span className={cn("mt-1.5 block text-xs", i === step ? "font-semibold text-maroon" : "text-ash")}>{label}</span>
          </li>
        ))}
      </ol>

      {step === 0 && (
        <div className="grid grid-cols-2 gap-3">
          {OCCASION_LIST.map((o) => (
            <button
              key={o.key}
              type="button"
              onClick={() => pickOccasion(o.key)}
              className={cn(
                "flex min-h-24 flex-col items-start justify-end rounded-2xl border bg-white p-4 text-left transition hover:border-maroon/60 active:scale-[0.98]",
                occasion === o.key ? "border-maroon ring-2 ring-gold/50" : "border-gold/40",
                o.key === "condolence" && "bg-mist/40",
              )}
            >
              <span>
                <span className="block font-display text-xl font-semibold text-maroon">{o.label.en}</span>
                <span className="font-hindi text-kohl/70">{o.label.hi}</span>
              </span>
            </button>
          ))}
        </div>
      )}

      {step === 1 && (
        <div className="space-y-4">
          <Field label={labels.title} error={fieldError("title")}>
            <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder={labels.titlePlaceholder} autoFocus />
          </Field>
          <Field label={labels.host} error={fieldError("hostNames")}>
            <Input value={hostNames} onChange={(e) => setHostNames(e.target.value)} placeholder={labels.hostPlaceholder} />
          </Field>
          <Field label="Main date and time" error={fieldError("startsAt")}>
            <Input type="datetime-local" value={startsAt} onChange={(e) => setStartsAt(e.target.value)} />
          </Field>
          <Field label="Venue" hint="Hall, house or temple name with area">
            <Input value={venue} onChange={(e) => setVenue(e.target.value)} placeholder="Sagar Lawns, Hoshangabad Road, Bhopal" />
          </Field>
          <Field label="Google Maps link (optional)" error={fieldError("mapUrl")}>
            <Input value={mapUrl} onChange={(e) => setMapUrl(e.target.value)} placeholder="https://maps.app.goo.gl/…" inputMode="url" />
          </Field>
          <Field label="A personal line (optional)">
            <Textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Your presence will make the day complete." />
          </Field>
          <div>
            <span className="mb-1.5 block text-sm font-semibold text-kohl/80">Invite language</span>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  ["both", "Both"],
                  ["hi", "हिंदी"],
                  ["en", "English"],
                ] as const
              ).map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setLanguage(value)}
                  className={cn(
                    "min-h-12 rounded-xl border font-semibold",
                    language === value ? "border-maroon bg-maroon text-ivory" : "border-maroon/20 bg-white text-kohl",
                  )}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4">
          <p className="text-ash">Add each ceremony guests can attend. Leave the time empty if it is the same as the main event.</p>
          {functions.map((f, i) => (
            <div key={i} className="space-y-3 rounded-2xl border border-gold/40 bg-white p-4">
              <div className="flex gap-2">
                <Input
                  value={f.name}
                  onChange={(e) => setFunctions(functions.map((x, j) => (j === i ? { ...x, name: e.target.value } : x)))}
                  placeholder="Haldi"
                />
                <Button
                  variant="ghost"
                  className="px-3"
                  onClick={() => setFunctions(functions.filter((_, j) => j !== i))}
                  aria-label="Remove"
                >
                  ✕
                </Button>
              </div>
              <Input
                type="datetime-local"
                value={f.startsAt}
                onChange={(e) => setFunctions(functions.map((x, j) => (j === i ? { ...x, startsAt: e.target.value } : x)))}
              />
              <Input
                value={f.venue}
                onChange={(e) => setFunctions(functions.map((x, j) => (j === i ? { ...x, venue: e.target.value } : x)))}
                placeholder="Venue, if different"
              />
            </div>
          ))}
          <div className="flex flex-wrap gap-2">
            {config.defaultFunctions
              .filter((name) => !functions.some((f) => f.name === name))
              .map((name) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => setFunctions([...functions, { name, startsAt: "", venue: "" }])}
                  className="rounded-full border border-maroon/30 bg-white px-3 py-2 text-sm font-semibold text-maroon"
                >
                  + {name}
                </button>
              ))}
            <button
              type="button"
              onClick={() => setFunctions([...functions, { name: "", startsAt: "", venue: "" }])}
              className="rounded-full border border-dashed border-maroon/40 px-3 py-2 text-sm font-semibold text-maroon"
            >
              + Other
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-5">
          <label className="flex items-start gap-3 rounded-2xl border border-gold/40 bg-white p-4">
            <input
              type="checkbox"
              className="mt-1 size-5 accent-maroon"
              checked={shagunEnabled}
              onChange={(e) => setShagunEnabled(e.target.checked)}
            />
            <span>
              <span className="block font-semibold">Accept shagun by UPI</span>
              <span className="text-sm text-ash">
                Guests see a gentle &ldquo;give shagun&rdquo; option after they RSVP. Money goes straight to your UPI.
              </span>
            </span>
          </label>
          {shagunEnabled && (
            <>
              <Field label="Your UPI ID" error={fieldError("upiId")} hint="Find it in GPay, PhonePe or Paytm under your profile">
                <Input
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value.trim())}
                  placeholder="yourname@okhdfcbank"
                  autoCapitalize="none"
                  autoCorrect="off"
                />
              </Field>
              <Field label="Name shown on UPI (optional)">
                <Input value={upiName} onChange={(e) => setUpiName(e.target.value)} placeholder={hostNames || "Sharma family"} />
              </Field>
              {upiId && isValidUpiId(upiId) && (
                <p className="rounded-xl bg-gold-soft/60 p-3 text-sm">
                  Guests will pay <strong>{upiId}</strong>. Please double check it is correct.
                </p>
              )}
            </>
          )}
          {config.wishlist && (
            <label className="flex items-start gap-3 rounded-2xl border border-gold/40 bg-white p-4">
              <input
                type="checkbox"
                className="mt-1 size-5 accent-maroon"
                checked={wishlistEnabled}
                onChange={(e) => setWishlistEnabled(e.target.checked)}
              />
              <span>
                <span className="block font-semibold">Add a wishlist</span>
                <span className="text-sm text-ash">Guests can gift an item, chip in, or say they will bring it. Add items after creating.</span>
              </span>
            </label>
          )}
        </div>
      )}

      {error && !error.field && <p className="text-sm text-maroon">{error.message}</p>}

      {step > 0 && (
        <div className="sticky bottom-0 -mx-5 flex gap-3 border-t border-gold/30 bg-ivory/95 px-5 py-4 backdrop-blur">
          <Button variant="outline" onClick={() => setStep(step - 1)} disabled={pending}>
            Back
          </Button>
          <Button className="flex-1" onClick={next} disabled={pending}>
            {pending ? "Creating…" : step === STEPS.length - 1 || (step === 2 && !config.gifts) ? "Create invite" : "Next"}
          </Button>
        </div>
      )}
    </div>
  );
}
