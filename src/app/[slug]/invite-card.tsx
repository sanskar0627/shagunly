import { IconMapPin } from "@/components/icons";
import type { Event, EventFunction } from "@/lib/db/schema";
import { formatEventDate, formatEventTime } from "@/lib/dates";
import { OCCASION_CONFIG } from "@/lib/occasions";

function Ornament({ muted }: { muted: boolean }) {
  return (
    <svg viewBox="0 0 120 40" className="mx-auto h-8 w-28" aria-hidden>
      <path d="M2 20h40M78 20h40" stroke="currentColor" strokeWidth="1" className="text-gold" />
      <circle cx="60" cy="20" r="11" fill="none" stroke="currentColor" strokeWidth="1.2" className="text-gold" />
      {muted ? (
        <circle cx="60" cy="20" r="3" className="fill-gold" />
      ) : (
        <path d="M60 10c2.6 3.4 5 5.6 5 9a5 5 0 0 1-10 0c0-3.4 2.4-5.6 5-9Z" className="fill-gold" />
      )}
      <circle cx="44" cy="20" r="1.6" className="fill-gold" />
      <circle cx="76" cy="20" r="1.6" className="fill-gold" />
    </svg>
  );
}

export function InviteCard({ event, functions }: { event: Event; functions: EventFunction[] }) {
  const config = OCCASION_CONFIG[event.occasion];
  const showHi = event.language !== "en";
  const showEn = event.language !== "hi";
  const muted = config.theme === "condolence";
  const lang = event.language === "hi" ? "hi" : "en";

  return (
    <article className="relative overflow-hidden rounded-[28px] bg-maroon p-2.5 shadow-xl">
      <div className="rounded-[22px] border border-gold/70 bg-ivory px-6 pt-8 pb-9 text-center">
        <Ornament muted={muted} />
        <p className="mt-3 flex items-center justify-center gap-3 font-display text-lg text-maroon/80 italic">
          {showEn ? <span>{config.label.en}</span> : null}
          {showEn && showHi ? <span className="h-3 w-px bg-gold" aria-hidden /> : null}
          {showHi ? <span className="font-hindi not-italic">{config.label.hi}</span> : null}
        </p>
        <p className="mt-5 font-display text-2xl font-semibold text-kohl">{event.hostNames}</p>
        {showHi && <p className="mt-2 font-hindi text-lg leading-relaxed text-kohl/80">{config.invite.hi}</p>}
        {showEn && <p className="mt-1.5 text-[15px] leading-relaxed text-kohl/70 italic">{config.invite.en}</p>}
        <h1 className="mt-5 font-display text-[2.6rem] leading-[1.05] font-bold text-maroon">{event.title}</h1>
        <div className="foil-rule my-7" />
        <p className="font-display text-2xl font-semibold text-kohl">{formatEventDate(event.startsAt, lang)}</p>
        <p className="mt-1 text-kohl/70">{formatEventTime(event.startsAt, lang)}</p>
        {event.venue && <p className="mt-4 text-lg leading-snug text-kohl">{event.venue}</p>}
        {event.mapUrl && (
          <a
            href={event.mapUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full border border-maroon/30 px-5 text-sm font-semibold text-maroon transition hover:bg-maroon hover:text-ivory"
          >
            <IconMapPin size={16} />
            {lang === "hi" ? "नक्शे में देखें" : "Open in Maps"}
          </a>
        )}
        {functions.length > 0 && (
          <ul className="mt-7 space-y-3 text-left">
            {functions.map((f) => (
              <li key={f.id} className="flex items-baseline justify-between gap-3 border-b border-gold/30 pb-3 last:border-0">
                <span className="font-display text-xl font-semibold text-maroon">{f.name}</span>
                <span className="text-right text-sm text-kohl/70">
                  {f.startsAt ? `${formatEventDate(f.startsAt, lang).split(",").slice(0, 2).join(",")}, ${formatEventTime(f.startsAt, lang)}` : ""}
                  {f.venue ? <span className="block">{f.venue}</span> : null}
                </span>
              </li>
            ))}
          </ul>
        )}
        {event.message && <p className="mt-7 font-display text-xl leading-snug text-kohl/80 italic">&ldquo;{event.message}&rdquo;</p>}
      </div>
    </article>
  );
}
