import { InviteCard } from "@/app/[slug]/invite-card";
import { IconBlessing, IconCoin, IconGift } from "@/components/icons";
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
    <div className="bg-stone pt-1">
      <div className="px-[5px]" style={{ zoom: ZOOM }}>
        <InviteCard event={DEMO_EVENT} functions={DEMO_FUNCTIONS} />
      </div>
      <div className="px-3 pt-4">
        <p className="text-center text-[12px] text-ash">आपका आशीर्वाद ही सबसे बड़ा तोहफ़ा है।</p>
        <div className="mt-3 grid grid-cols-3 gap-1.5 text-[11px] font-semibold">
          <span className="flex flex-col items-center gap-1 rounded-xl bg-white py-3 ring-1 ring-line">
            <IconBlessing size={16} className="text-maroon" />
            Bless
          </span>
          <span className="flex flex-col items-center gap-1 rounded-xl bg-white py-3 ring-1 ring-line">
            <IconCoin size={16} className="text-maroon" />
            Shagun
          </span>
          <span className="flex flex-col items-center gap-1 rounded-xl bg-white py-3 ring-1 ring-line">
            <IconGift size={16} className="text-maroon" />
            Wishlist
          </span>
        </div>
      </div>
    </div>
  );
}

function GuestBar() {
  return (
    <div className="border-t border-line bg-white/95 px-3 pt-2.5 pb-5 backdrop-blur">
      <span className="flex h-10 items-center justify-center rounded-xl bg-maroon text-[13px] font-semibold text-ivory">
        RSVP for 3 ceremonies
      </span>
    </div>
  );
}

function HostScreen() {
  return (
    <div className="px-4 text-kohl">
      <div className="anim-notify mt-1 flex items-center gap-3 rounded-2xl bg-stone p-3 ring-1 ring-line">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-maroon text-gold">
          <IconCoin size={18} weight="bold" />
        </span>
        <span className="min-w-0 flex-1 text-[12px] leading-snug">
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

function HostTabs() {
  const tabs = ["Shagun", "Guests", "Blessings", "Wishlist"];
  return (
    <div className="flex justify-around border-t border-line bg-white/95 px-2 pt-2.5 pb-6 text-[10px] font-semibold backdrop-blur">
      {tabs.map((t, i) => (
        <span key={t} className={i === 0 ? "flex flex-col items-center gap-1 text-maroon" : "flex flex-col items-center gap-1 text-ash"}>
          <span className={i === 0 ? "size-1.5 rounded-full bg-maroon" : "size-1.5 rounded-full bg-transparent"} />
          {t}
        </span>
      ))}
    </div>
  );
}

export function HeroPhones() {
  return (
    <div className="relative mx-auto h-[430px] w-full sm:h-[550px] lg:h-[610px]">
      <div className="absolute top-0 left-1/2 h-[610px] w-[520px] origin-top -translate-x-1/2 scale-[0.7] sm:scale-90 lg:scale-100">
        <div className="anim-rise-2 absolute top-0 right-0">
          <Phone label="Example host dashboard" bottomBar={<HostTabs />}>
            <HostScreen />
          </Phone>
        </div>
        <div className="anim-rise-1 absolute top-12 left-0 z-10">
          <Phone label="Example guest invite" bottomBar={<GuestBar />} screenClassName="bg-stone">
            <GuestScreen />
          </Phone>
        </div>
      </div>
    </div>
  );
}

