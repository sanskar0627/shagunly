import { InviteCard } from "@/app/[slug]/invite-card";
import { IconCoin } from "@/components/icons";
import { DEMO_EVENT, DEMO_FUNCTIONS } from "@/lib/demo";
import { Phone } from "./phone";

const RECEIVED = [
  { name: "Sunita Sharma", via: "UPI", amount: "₹501" },
  { name: "Mausi ji, Indore", via: "Cash envelope", amount: "₹2,100" },
  { name: "Verma uncle", via: "UPI", amount: "₹1,100" },
  { name: "Neha and Arjun", via: "Mixer grinder", amount: "₹1,500" },
];

function GuestScreen() {
  return (
    <div className="h-full bg-stone px-[7px] pt-11">
      <div className="w-[360px] origin-top-left scale-[0.66]">
        <InviteCard event={DEMO_EVENT} functions={DEMO_FUNCTIONS} />
      </div>
    </div>
  );
}

function HostScreen() {
  return (
    <div className="h-full bg-stone px-4 pt-12 text-kohl">
      <div className="anim-notify absolute inset-x-3 top-10 z-20 flex items-center gap-3 rounded-2xl bg-white/95 p-3 shadow-[0_12px_30px_-10px_rgba(42,11,18,0.35)] ring-1 ring-black/5">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-maroon text-gold">
          <IconCoin size={18} weight="bold" />
        </span>
        <span className="min-w-0 text-[13px] leading-tight">
          <span className="block font-semibold">Sunita Sharma sent ₹501</span>
          <span className="text-ash">Tap to confirm it reached you</span>
        </span>
      </div>
      <p className="mt-[88px] text-xs text-ash">Wedding, 14 February</p>
      <p className="text-2xl font-bold tracking-tight">Priya &amp; Rahul</p>
      <div className="mt-4 grid grid-cols-2 gap-2">
        {[
          ["142", "Families coming"],
          ["386", "People"],
          ["₹1,84,500", "Shagun received"],
          ["97", "Blessings"],
        ].map(([v, l]) => (
          <div key={l} className="rounded-xl bg-white p-3 ring-1 ring-line">
            <p className="text-lg font-bold tabular-nums">{v}</p>
            <p className="text-[11px] text-ash">{l}</p>
          </div>
        ))}
      </div>
      <p className="mt-5 text-sm font-semibold">Received</p>
      <ul className="mt-2 divide-y divide-line rounded-xl bg-white ring-1 ring-line">
        {RECEIVED.map((r) => (
          <li key={r.name} className="flex items-center justify-between px-3 py-2.5">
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
    <div className="relative mx-auto h-[420px] w-full sm:h-[540px] lg:h-[600px]" aria-hidden>
      <div className="absolute top-0 left-1/2 h-[600px] w-[520px] origin-top -translate-x-1/2 scale-[0.7] sm:scale-90 lg:scale-100">
        <div className="anim-rise-2 absolute top-0 right-0">
          <Phone>
            <HostScreen />
          </Phone>
        </div>
        <div className="anim-rise-1 absolute top-10 left-0 z-10">
          <Phone>
            <GuestScreen />
          </Phone>
        </div>
      </div>
    </div>
  );
}
