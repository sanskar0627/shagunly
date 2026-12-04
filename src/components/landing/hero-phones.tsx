import { InviteCard } from "@/app/[slug]/invite-card";
import { IconCheck, IconCoin } from "@/components/icons";
import { DEMO_EVENT, DEMO_FUNCTIONS } from "@/lib/demo";
import { Phone } from "./phone";

const RECEIVED = [
  { name: "Sunita Sharma", via: "UPI", amount: "₹501" },
  { name: "Mausi ji, Indore", via: "Cash envelope", amount: "₹2,100" },
  { name: "Verma uncle", via: "UPI", amount: "₹1,100" },
  { name: "Neha and Arjun", via: "Mixer grinder", amount: "₹1,500" },
  { name: "Gupta family", via: "UPI", amount: "₹5,100" },
  { name: "Dadi ji", via: "Cash envelope", amount: "₹11,000" },
  { name: "Rohit, office", via: "UPI", amount: "₹1,100" },
];

const ZOOM = 252 / 360;

function GuestScreen() {
  return (
    <div className="px-[0px] pt-10 pb-10">
      <div className="px-[5px]" style={{ zoom: ZOOM }}>
        <InviteCard event={DEMO_EVENT} functions={DEMO_FUNCTIONS} />
      </div>
      <div className="mx-2.5 mt-3 rounded-2xl bg-white p-4 ring-1 ring-line">
        <p className="text-[15px] font-bold">Will you join us?</p>
        <div className="mt-3 grid grid-cols-3 gap-1.5 text-[11px] font-semibold">
          <span className="rounded-lg bg-maroon py-2 text-center text-ivory">Coming</span>
          <span className="rounded-lg py-2 text-center ring-1 ring-line">Maybe</span>
          <span className="rounded-lg py-2 text-center ring-1 ring-line">Can&apos;t come</span>
        </div>
        <p className="mt-3 text-[11px] text-ash">Your name</p>
        <p className="mt-1 rounded-lg px-2.5 py-2 text-[12px] ring-1 ring-line">Sunita Sharma</p>
        <p className="mt-2.5 text-[11px] text-ash">Which ceremonies?</p>
        <div className="mt-1.5 flex flex-wrap gap-1 text-[11px] font-semibold text-maroon">
          {["Haldi", "Sangeet", "Shaadi"].map((f) => (
            <span key={f} className="inline-flex items-center gap-1 rounded-full px-2 py-1 ring-1 ring-maroon/25">
              <IconCheck size={10} weight="bold" />
              {f}
            </span>
          ))}
        </div>
        <span className="mt-3 block rounded-lg bg-maroon py-2.5 text-center text-[12px] font-semibold text-ivory">Send RSVP</span>
      </div>
    </div>
  );
}

function HostScreen() {
  return (
    <div className="px-4 pt-10 pb-10 text-kohl">
      <div className="anim-notify sticky top-0 z-10 -mx-1 flex items-center gap-3 rounded-2xl bg-white/95 p-3 shadow-[0_12px_30px_-10px_rgba(42,11,18,0.35)] ring-1 ring-black/5 backdrop-blur">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-maroon text-gold">
          <IconCoin size={18} weight="bold" />
        </span>
        <span className="min-w-0 text-[13px] leading-tight">
          <span className="block font-semibold">Sunita Sharma sent ₹501</span>
          <span className="text-ash">Tap to confirm it reached you</span>
        </span>
      </div>
      <p className="mt-5 text-xs text-ash">Wedding, 14 February</p>
      <p className="text-2xl font-bold tracking-tight">Priya &amp; Rahul</p>
      <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 border-y border-line py-4">
        {[
          ["142", "Families coming"],
          ["386", "People"],
          ["₹1,84,500", "Shagun received"],
          ["97", "Blessings"],
        ].map(([v, l]) => (
          <div key={l}>
            <dd className="text-lg font-bold tabular-nums">{v}</dd>
            <dt className="text-[11px] text-ash">{l}</dt>
          </div>
        ))}
      </dl>
      <p className="mt-4 text-sm font-semibold">Received</p>
      <ul className="mt-1 divide-y divide-line">
        {RECEIVED.map((r) => (
          <li key={r.name} className="flex items-center justify-between py-2.5">
            <span className="min-w-0">
              <span className="block truncate text-[13px] font-semibold">{r.name}</span>
              <span className="text-[11px] text-ash">{r.via}</span>
            </span>
            <span className="text-[13px] font-bold tabular-nums">{r.amount}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function HeroPhones() {
  return (
    <div className="relative mx-auto h-[430px] w-full sm:h-[550px] lg:h-[610px]">
      <div className="absolute top-0 left-1/2 h-[610px] w-[520px] origin-top -translate-x-1/2 scale-[0.7] sm:scale-90 lg:scale-100">
        <div className="anim-rise-2 absolute top-0 right-0">
          <Phone label="Example host dashboard">
            <HostScreen />
          </Phone>
        </div>
        <div className="anim-rise-1 absolute top-12 left-0 z-10">
          <Phone label="Example guest invite">
            <GuestScreen />
          </Phone>
        </div>
      </div>
    </div>
  );
}
