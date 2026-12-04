import { IconBlessing, IconCheck, IconCoin } from "@/components/icons";
import { cn } from "@/lib/cn";

const OCCASIONS = [
  ["Wedding", "विवाह"],
  ["Griha Pravesh", "गृह प्रवेश"],
  ["Naamkaran", "नामकरण"],
  ["Annaprashan", "अन्नप्राशन"],
  ["Mundan", "मुंडन"],
  ["Birthday", "जन्मदिन"],
];

export function CreateScreen() {
  return (
    <div className="px-4 pt-3 text-kohl">
      <p className="text-[11px] text-ash">Step 1 of 4</p>
      <div className="mt-1.5 flex gap-1">
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className={cn("h-1 flex-1 rounded-full", i === 0 ? "bg-maroon" : "bg-line")} />
        ))}
      </div>
      <p className="mt-4 text-xl font-bold tracking-tight">What are you celebrating?</p>
      <div className="mt-4 grid grid-cols-2 gap-2">
        {OCCASIONS.map(([en, hi], i) => (
          <span
            key={en}
            className={cn(
              "flex h-[72px] flex-col justify-end rounded-2xl p-3",
              i === 0 ? "bg-maroon text-ivory" : "bg-stone text-kohl",
            )}
          >
            <span className="text-[13px] font-semibold">{en}</span>
            <span className={cn("font-hindi text-[12px]", i === 0 ? "text-gold-soft" : "text-ash")}>{hi}</span>
          </span>
        ))}
      </div>
      <p className="mt-4 text-[11px] text-ash">Names</p>
      <p className="mt-1 rounded-xl bg-stone px-3 py-2.5 text-[13px] font-medium">Priya &amp; Rahul</p>
      <p className="mt-3 text-[11px] text-ash">Date</p>
      <p className="mt-1 rounded-xl bg-stone px-3 py-2.5 text-[13px] font-medium">Sunday, 14 February, 7:00 pm</p>
    </div>
  );
}

export function ShareScreen() {
  return (
    <div className="min-h-full bg-[#efe7de] text-[#111b21]">
      <div className="flex items-center gap-2.5 bg-[#f0f2f5] px-3 py-2.5">
        <span className="flex size-8 items-center justify-center rounded-full bg-[#dfe5e7] text-[12px] font-bold text-[#54656f]">SP</span>
        <span className="leading-tight">
          <span className="block text-[13px] font-semibold">Sharma Parivar</span>
          <span className="text-[10px] text-[#667781]">Mummy, Papa, Mausi, Bua, +38</span>
        </span>
      </div>
      <div className="space-y-2 px-2.5 py-3">
        <div className="ml-auto w-[86%] rounded-xl rounded-tr-sm bg-[#d9fdd3] p-1.5 shadow-sm">
          <div className="overflow-hidden rounded-lg bg-white/70">
            <div className="flex h-[92px] flex-col items-center justify-center bg-maroon text-center">
              <span className="font-card text-[20px] font-bold text-ivory">Priya &amp; Rahul</span>
              <span className="mt-0.5 text-[10px] text-gold-soft">Sunday, 14 February</span>
            </div>
            <div className="px-2 py-1.5">
              <p className="text-[11px] font-semibold">Wedding: Priya &amp; Rahul</p>
              <p className="text-[10px] text-[#667781]">shagunly.co</p>
            </div>
          </div>
          <p className="px-1 pt-1.5 text-[11.5px] leading-snug">
            🙏 Aap sapariwar saadar aamantrit hain. Please RSVP here:
            <span className="block text-[#027eb5]">shagunly.co/priya-rahul</span>
          </p>
          <p className="pr-1 text-right text-[9px] text-[#667781]">10:42 ✓✓</p>
        </div>
        <div className="w-[70%] rounded-xl rounded-tl-sm bg-white p-2 shadow-sm">
          <p className="text-[10px] font-semibold text-[#d0517e]">Mausi</p>
          <p className="text-[11.5px]">Badhai ho! RSVP kar diya 🎉</p>
          <p className="text-right text-[9px] text-[#667781]">10:45</p>
        </div>
        <div className="w-[64%] rounded-xl rounded-tl-sm bg-white p-2 shadow-sm">
          <p className="text-[10px] font-semibold text-[#2b8a3e]">Bua</p>
          <p className="text-[11.5px]">Kitna sundar card hai ❤️</p>
          <p className="text-right text-[9px] text-[#667781]">10:47</p>
        </div>
        <div className="w-[72%] rounded-xl rounded-tl-sm bg-white p-2 shadow-sm">
          <p className="text-[10px] font-semibold text-[#7048e8]">Rohit</p>
          <p className="text-[11.5px]">Aa rahe hain, 4 log 👍</p>
          <p className="text-right text-[9px] text-[#667781]">10:51</p>
        </div>
      </div>
    </div>
  );
}

export function RsvpScreen() {
  return (
    <div className="px-4 pt-3 text-kohl">
      <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-maroon text-gold">
        <IconCheck size={22} weight="bold" />
      </span>
      <p className="mt-3 text-center text-lg font-bold">Thank you, Sunita ji</p>
      <p className="text-center text-[12px] text-ash">4 people, Haldi, Sangeet and Shaadi</p>
      <div className="my-5 h-px bg-line" />
      <p className="text-[13px] font-semibold">Your blessings</p>
      <p className="mt-2 rounded-2xl bg-stone p-3 text-[13px] leading-relaxed">
        Priya beta, sada khush raho. Rahul ji ka parivar bahut accha hai. Dher saara pyaar.
      </p>
      <span className="mt-3 flex h-10 items-center justify-center gap-1.5 rounded-xl bg-maroon text-[13px] font-semibold text-ivory">
        <IconBlessing size={16} />
        Send blessings
      </span>
      <p className="mt-5 text-[13px] font-semibold">Give shagun</p>
      <div className="mt-2 grid grid-cols-3 gap-1.5 text-center text-[13px] font-semibold tabular-nums">
        <span className="rounded-xl bg-stone py-2.5">₹101</span>
        <span className="rounded-xl bg-maroon py-2.5 text-ivory">₹501</span>
        <span className="rounded-xl bg-stone py-2.5">₹1,100</span>
      </div>
    </div>
  );
}

const ROWS = [
  ["Sunita Sharma", "UPI", "₹501", true],
  ["Mausi ji, Indore", "Cash", "₹2,100", false],
  ["Verma uncle", "UPI", "₹1,100", false],
  ["Gupta family", "UPI", "₹5,100", false],
] as const;

export function ThankScreen() {
  return (
    <div className="px-4 pt-3 text-kohl">
      <p className="text-[11px] text-ash">Shagun register</p>
      <p className="text-2xl font-bold tracking-tight tabular-nums">₹8,801</p>
      <p className="text-[11px] text-ash">4 entries confirmed</p>
      <ul className="mt-4 divide-y divide-line">
        {ROWS.map(([name, via, amount, thanked]) => (
          <li key={name} className="flex items-center gap-2 py-3">
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[13px] font-semibold">{name}</span>
              <span className="text-[11px] text-ash">{via}</span>
            </span>
            <span className="text-[13px] font-bold tabular-nums">{amount}</span>
            <span
              className={cn(
                "flex h-7 items-center gap-1 rounded-full px-2.5 text-[11px] font-semibold",
                thanked ? "bg-stone text-ash" : "bg-[#25d366]/15 text-[#128c4a]",
              )}
            >
              {thanked ? <IconCheck size={12} weight="bold" /> : null}
              {thanked ? "Thanked" : "Thank"}
            </span>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex items-center gap-2 rounded-2xl bg-kohl p-3 text-[12px] text-white">
        <IconCoin size={16} className="text-gold" />
        Thank-you sent to Sunita Sharma on WhatsApp
      </div>
    </div>
  );
}
