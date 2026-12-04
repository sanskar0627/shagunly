import { IconBlessing, IconCheck, IconCoin, IconLock, IconMinus, IconPlus } from "@/components/icons";
import { cn } from "@/lib/cn";
import { ease, seg } from "./timeline";

const OCCASIONS = [
  ["Wedding", "विवाह"],
  ["Griha Pravesh", "गृह प्रवेश"],
  ["Naamkaran", "नामकरण"],
  ["Birthday", "जन्मदिन"],
];

export function CreateScene({ p }: { p: number }) {
  const picked = p > 0.045;
  const name = "Priya & Rahul";
  const typed = name.slice(0, Math.round(seg(p, 0.07, 0.13) * name.length));
  const date = "14 February, 7:00 pm";
  const typedDate = date.slice(0, Math.round(seg(p, 0.135, 0.165) * date.length));
  const pressed = p > 0.175 && p < 0.19;
  return (
    <div className="px-5 pt-14 text-kohl">
      <div className="flex gap-1">
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className={cn("h-1 flex-1 rounded-full transition-colors", i === 0 || (i === 1 && p > 0.12) ? "bg-maroon" : "bg-line")} />
        ))}
      </div>
      <p className="mt-5 text-[22px] leading-tight font-bold tracking-tight">What are you celebrating?</p>
      <div className="mt-4 grid grid-cols-2 gap-2">
        {OCCASIONS.map(([en, hi], i) => {
          const on = picked && i === 0;
          return (
            <span
              key={en}
              data-tap={i === 0 ? "create-wedding" : undefined}
              className={cn(
                "flex h-[70px] flex-col justify-end rounded-2xl p-3 transition-all duration-300",
                on ? "scale-[1.02] bg-maroon text-ivory shadow-lg shadow-maroon/25" : "bg-stone",
              )}
            >
              <span className="text-[13px] font-semibold">{en}</span>
              <span className={cn("font-hindi text-[12px]", on ? "text-gold-soft" : "text-ash")}>{hi}</span>
            </span>
          );
        })}
      </div>
      <p className="mt-5 text-[11px] font-medium text-ash">Names on the invite</p>
      <p data-tap="create-name" className={cn("mt-1 flex h-11 items-center rounded-xl px-3 text-[14px] font-medium ring-1 transition", p > 0.06 && p < 0.135 ? "ring-maroon" : "ring-line")}>
        {typed}
        {p > 0.06 && p < 0.135 ? <span className="ml-0.5 h-4 w-[1.5px] animate-pulse bg-maroon" /> : null}
      </p>
      <p className="mt-3 text-[11px] font-medium text-ash">Date and time</p>
      <p data-tap="create-date" className={cn("mt-1 flex h-11 items-center rounded-xl px-3 text-[14px] font-medium ring-1 transition", p > 0.13 && p < 0.17 ? "ring-maroon" : "ring-line")}>
        {typedDate}
      </p>
      <span
        data-tap="create-submit"
        className={cn(
          "mt-6 flex h-12 items-center justify-center rounded-xl bg-maroon text-[14px] font-semibold text-ivory transition-transform",
          pressed ? "scale-95" : "scale-100",
          p > 0.165 ? "opacity-100" : "opacity-40",
        )}
      >
        Create invite
      </span>
    </div>
  );
}

const REPLIES = [
  { at: 0.27, who: "Mausi", color: "#d0517e", text: "Badhai ho! RSVP kar diya 🎉" },
  { at: 0.31, who: "Bua", color: "#2b8a3e", text: "Kitna sundar card hai ❤️" },
  { at: 0.35, who: "Rohit", color: "#7048e8", text: "Aa rahe hain, 4 log 👍" },
];

export function ShareScene({ p }: { p: number }) {
  const sent = ease(seg(p, 0.215, 0.245));
  const typingFor = REPLIES.find((r) => p > r.at - 0.03 && p < r.at);
  return (
    <div className="flex h-full flex-col bg-[#efe7de] pt-11 text-[#111b21]">
      <div className="flex items-center gap-2.5 bg-[#f0f2f5] px-3 py-2.5">
        <span className="flex size-9 items-center justify-center rounded-full bg-[#dfe5e7] text-[12px] font-bold text-[#54656f]">SP</span>
        <span className="leading-tight">
          <span className="block text-[14px] font-semibold">Sharma Parivar</span>
          <span className="text-[11px] text-[#667781]">{typingFor ? `${typingFor.who} is typing…` : "Mummy, Papa, Mausi, Bua, +38"}</span>
        </span>
      </div>
      <div className="flex flex-1 flex-col justify-end gap-2 px-2.5 pb-4">
        <div
          className="ml-auto w-[84%] rounded-xl rounded-tr-sm bg-[#d9fdd3] p-1.5 shadow-sm"
          style={{ opacity: sent, transform: `translateY(${(1 - sent) * 24}px) scale(${0.96 + sent * 0.04})` }}
        >
          <div className="overflow-hidden rounded-lg bg-white/70">
            <div className="flex h-[96px] flex-col items-center justify-center bg-maroon text-center">
              <span className="font-card text-[22px] font-bold text-ivory">Priya &amp; Rahul</span>
              <span className="text-[10px] text-gold-soft">Sunday, 14 February</span>
            </div>
            <div className="px-2 py-1.5">
              <p className="text-[11px] font-semibold">Wedding of Priya &amp; Rahul</p>
              <p className="text-[10px] text-[#667781]">shagunly.co</p>
            </div>
          </div>
          <p className="px-1 pt-1.5 text-[12px] leading-snug">
            🙏 Aap sapariwar saadar aamantrit hain.
            <span className="block text-[#027eb5]">shagunly.co/priya-rahul</span>
          </p>
          <p className="pr-1 text-right text-[9px] text-[#53bdeb]">10:42 ✓✓</p>
        </div>
        {REPLIES.map((r) => {
          const t = ease(seg(p, r.at, r.at + 0.02));
          if (t <= 0) return null;
          return (
            <div
              key={r.who}
              className="w-fit max-w-[78%] rounded-xl rounded-tl-sm bg-white px-2.5 py-1.5 shadow-sm"
              style={{ opacity: t, transform: `translateY(${(1 - t) * 14}px)` }}
            >
              <p className="text-[11px] font-semibold" style={{ color: r.color }}>
                {r.who}
              </p>
              <p className="text-[12.5px]">{r.text}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function RsvpScene({ p }: { p: number }) {
  const scroll = ease(seg(p, 0.41, 0.47));
  const coming = p > 0.49;
  const count = 1 + Math.round(seg(p, 0.505, 0.555) * 3);
  const done = p > 0.575;
  return (
    <div className="h-full overflow-hidden bg-stone pt-11">
      <div style={{ transform: `translateY(${-scroll * 190}px)` }}>
        <div className="mx-3 mt-2 rounded-[22px] bg-maroon p-1.5">
          <div className="rounded-[17px] border border-gold/60 bg-ivory px-4 py-6 text-center">
            <p className="font-card text-[14px] text-maroon/80 italic">The Sharma and Verma families</p>
            <p className="mt-1 font-card-hindi text-[13px] text-kohl/70">शुभ विवाह में सादर आमंत्रित</p>
            <p className="mt-3 font-card text-[34px] leading-none font-bold text-maroon">Priya &amp; Rahul</p>
            <div className="foil-rule mx-auto my-4 w-32" />
            <p className="font-card text-[17px] font-semibold">Sunday, 14 February</p>
            <p className="text-[11px] text-ash">Sagar Lawns, Bhopal</p>
          </div>
        </div>
        <div className="mx-3 mt-3 rounded-[20px] bg-white p-4">
          {done ? (
            <div className="py-6 text-center">
              <span className="anim-pop mx-auto flex size-12 items-center justify-center rounded-full bg-maroon text-gold">
                <IconCheck size={24} weight="bold" />
              </span>
              <p className="mt-3 text-[17px] font-bold">See you there, Sunita ji</p>
              <p className="text-[12px] text-ash">4 people, all functions</p>
            </div>
          ) : (
            <>
              <p className="text-[17px] font-bold">Will you join us?</p>
              <div className="mt-3 grid grid-cols-3 gap-1.5 text-[12px] font-semibold">
                <span data-tap="rsvp-coming" className={cn("rounded-xl py-2.5 text-center transition", coming ? "bg-maroon text-ivory" : "ring-1 ring-line")}>Coming</span>
                <span className="rounded-xl py-2.5 text-center ring-1 ring-line">Maybe</span>
                <span className="rounded-xl py-2.5 text-center ring-1 ring-line">Can&apos;t</span>
              </div>
              <p className="mt-4 text-[11px] text-ash">How many people?</p>
              <div className="mt-1.5 flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-xl ring-1 ring-line">
                  <IconMinus size={16} />
                </span>
                <span className="w-8 text-center text-[24px] font-bold tabular-nums">{coming ? count : 1}</span>
                <span data-tap="rsvp-plus" className="flex size-10 items-center justify-center rounded-xl ring-1 ring-line">
                  <IconPlus size={16} />
                </span>
              </div>
              <span data-tap="rsvp-send" className={cn("mt-4 flex h-11 items-center justify-center rounded-xl bg-maroon text-[13px] font-semibold text-ivory transition", p > 0.56 ? "scale-95" : "")}>
                Send RSVP
              </span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export function ShagunScene({ p }: { p: number }) {
  const picked = p > 0.625;
  const sheet = ease(seg(p, 0.675, 0.7));
  const pin = Math.round(seg(p, 0.705, 0.745) * 4);
  const paid = p > 0.755;
  return (
    <div className="relative h-full overflow-hidden bg-white pt-14 text-kohl">
      <div className="px-5">
        <span className="flex size-11 items-center justify-center rounded-full bg-maroon text-gold">
          <IconBlessing size={22} />
        </span>
        <p className="mt-4 font-hindi text-[17px] font-semibold">आपका आशीर्वाद ही सबसे बड़ा तोहफ़ा है।</p>
        <p className="mt-1 text-[12px] text-ash">Give shagun to the Sharma family</p>
        <div className="mt-5 grid grid-cols-3 gap-2 text-center text-[15px] font-bold tabular-nums">
          {["₹101", "₹501", "₹1,100", "₹2,100", "₹5,100", "Other"].map((a) => (
            <span
              key={a}
              data-tap={a === "₹501" ? "shagun-501" : undefined}
              className={cn(
                "rounded-xl py-3 transition-all duration-300",
                picked && a === "₹501" ? "scale-105 bg-maroon text-ivory shadow-lg shadow-maroon/25" : "bg-stone",
              )}
            >
              {a}
            </span>
          ))}
        </div>
        <span data-tap="shagun-pay" className={cn("mt-5 flex h-12 items-center justify-center rounded-xl bg-kohl text-[14px] font-semibold text-white transition", p > 0.66 && p < 0.675 ? "scale-95" : "")}>
          Pay ₹501 with UPI
        </span>
        <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-ash">
          <IconLock size={12} />
          Only the family sees amounts
        </p>
      </div>
      <div
        className="absolute inset-x-0 bottom-0 rounded-t-[26px] bg-[#1c1b22] px-5 pt-5 pb-10 text-white shadow-2xl"
        style={{ transform: `translateY(${(1 - sheet) * 100}%)` }}
      >
        {paid ? (
          <div className="py-8 text-center">
            <span className="anim-pop mx-auto flex size-14 items-center justify-center rounded-full bg-[#2fbf71]">
              <IconCheck size={28} weight="bold" />
            </span>
            <p className="mt-4 text-[20px] font-bold">₹501 sent</p>
            <p className="text-[12px] text-white/60">to Sharma family via UPI</p>
          </div>
        ) : (
          <>
            <p className="text-[12px] text-white/60">Paying</p>
            <p className="text-[17px] font-semibold">Sharma family</p>
            <p className="mt-1 text-[30px] font-bold tabular-nums">₹501.00</p>
            <p className="mt-5 text-center text-[12px] text-white/60">Enter UPI PIN</p>
            <div className="mt-3 flex justify-center gap-3">
              {[0, 1, 2, 3].map((i) => (
                <span key={i} className={cn("size-3.5 rounded-full transition", i < pin ? "bg-white" : "ring-1 ring-white/40")} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

const ENTRIES = [
  ["Mausi ji, Indore", "Cash", "₹2,100"],
  ["Verma uncle", "UPI", "₹1,100"],
  ["Gupta family", "UPI", "₹5,100"],
  ["Dadi ji", "Cash", "₹11,000"],
];

export function RegisterScene({ p }: { p: number }) {
  const arrive = ease(seg(p, 0.82, 0.86));
  const total = Math.round(84000 + seg(p, 0.83, 0.88) * 501);
  const thanked = p > 0.93;
  const toast = ease(seg(p, 0.935, 0.955));
  return (
    <div className="relative h-full overflow-hidden bg-white px-5 pt-14 text-kohl">
      <p className="text-[12px] text-ash">Shagun received</p>
      <p className="text-[34px] leading-tight font-bold tracking-tight tabular-nums">₹{total.toLocaleString("en-IN")}</p>
      <p className="text-[12px] text-ash">Priya &amp; Rahul, 14 February</p>
      <ul className="mt-5">
        <li
          className="flex items-center gap-2 overflow-hidden rounded-xl bg-gold-soft/60 px-3"
          style={{ height: `${arrive * 60}px`, opacity: arrive }}
        >
          <span className="flex size-8 items-center justify-center rounded-full bg-maroon text-gold">
            <IconCoin size={15} weight="bold" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[13px] font-semibold">Sunita Sharma</span>
            <span className="text-[11px] text-ash">UPI, just now</span>
          </span>
          <span className="text-[13px] font-bold tabular-nums">₹501</span>
          <span
            data-tap="register-thank"
            className={cn(
              "flex h-7 items-center gap-1 rounded-full px-2.5 text-[11px] font-semibold transition",
              thanked ? "bg-white text-ash" : "bg-[#25d366] text-white",
              p > 0.92 && p < 0.93 ? "scale-90" : "",
            )}
          >
            {thanked ? <IconCheck size={11} weight="bold" /> : null}
            {thanked ? "Thanked" : "Thank"}
          </span>
        </li>
        {ENTRIES.map(([n, v, a]) => (
          <li key={n} className="flex items-center gap-2 border-b border-line px-3 py-3">
            <span className="flex size-8 items-center justify-center rounded-full bg-stone text-[11px] font-bold text-ash">{n.charAt(0)}</span>
            <span className="min-w-0 flex-1">
              <span className="block text-[13px] font-semibold">{n}</span>
              <span className="text-[11px] text-ash">{v}</span>
            </span>
            <span className="text-[13px] font-bold tabular-nums">{a}</span>
          </li>
        ))}
      </ul>
      <div
        className="absolute inset-x-4 bottom-8 flex items-center gap-2.5 rounded-2xl bg-kohl px-4 py-3 text-[12px] text-white shadow-xl"
        style={{ opacity: toast, transform: `translateY(${(1 - toast) * 20}px)` }}
      >
        <span className="flex size-6 items-center justify-center rounded-full bg-[#25d366]">
          <IconCheck size={12} weight="bold" />
        </span>
        Thank-you sent to Sunita ji on WhatsApp
      </div>
    </div>
  );
}
