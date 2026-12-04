"use client";

import { useEffect, useRef, useState } from "react";
import { IconArrowRight, IconBlessing, IconCheck, IconCoin, IconLock } from "@/components/icons";
import { cn } from "@/lib/cn";

const AMOUNTS = [101, 501, 1100, 2100];
const BASE = [
  { name: "Mausi ji, Indore", via: "Cash", amount: 2100 },
  { name: "Verma uncle", via: "UPI", amount: 1100 },
  { name: "Gupta family", via: "UPI", amount: 5100 },
];

type Stage = "pick" | "pin" | "done";

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

function MiniPhone({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <div className="w-[264px] shrink-0 rounded-[44px] bg-[#1b1416] p-[9px] shadow-[0_40px_80px_-30px_rgba(42,11,18,0.45)]">
      <div className="relative h-[520px] overflow-hidden rounded-[36px] bg-white" aria-label={label} role="group">
        <div className="absolute top-2.5 left-1/2 z-30 h-[22px] w-[80px] -translate-x-1/2 rounded-full bg-[#1b1416]" />
        {children}
        <div className="absolute bottom-1.5 left-1/2 z-30 h-1 w-24 -translate-x-1/2 rounded-full bg-kohl/80" />
      </div>
    </div>
  );
}

export function TryShagun() {
  const [amount, setAmount] = useState(501);
  const [stage, setStage] = useState<Stage>("pick");
  const [pin, setPin] = useState(0);
  const [entries, setEntries] = useState<{ name: string; via: string; amount: number; fresh?: boolean }[]>(BASE);
  const [flying, setFlying] = useState(false);
  const timers = useRef<number[]>([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  function later(fn: () => void, ms: number) {
    timers.current.push(window.setTimeout(fn, ms));
  }

  function pay() {
    if (stage !== "pick") return;
    setStage("pin");
    setPin(0);
    [1, 2, 3, 4].forEach((n) => later(() => setPin(n), 250 + n * 220));
    later(() => {
      setStage("done");
      setFlying(true);
    }, 1450);
    later(() => {
      setEntries((e) => [{ name: "You", via: "UPI, just now", amount, fresh: true }, ...e.map((x) => ({ ...x, fresh: false }))]);
      setFlying(false);
    }, 2150);
  }

  function reset() {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setStage("pick");
    setPin(0);
    setEntries(BASE);
    setFlying(false);
  }

  const total = entries.reduce((s, e) => s + e.amount, 0);

  return (
    <div className="flex flex-col items-center gap-10 lg:flex-row lg:justify-center lg:gap-6">
      <MiniPhone label="Guest phone">
        <div className="px-5 pt-14 text-kohl">
          <span className="flex size-11 items-center justify-center rounded-full bg-maroon text-gold">
            <IconBlessing size={22} />
          </span>
          <p className="mt-4 font-hindi text-[16px] leading-snug font-semibold">आपका आशीर्वाद ही सबसे बड़ा तोहफ़ा है।</p>
          <p className="mt-1 text-[12px] text-ash">Priya &amp; Rahul&apos;s wedding</p>
          <div className="mt-5 grid grid-cols-2 gap-2">
            {AMOUNTS.map((a) => (
              <button
                key={a}
                type="button"
                onClick={() => stage === "pick" && setAmount(a)}
                className={cn(
                  "rounded-xl py-3 text-[16px] font-bold tabular-nums transition-all duration-200 active:scale-95",
                  amount === a ? "bg-maroon text-ivory shadow-lg shadow-maroon/25" : "bg-stone text-kohl hover:bg-line",
                )}
              >
                {inr(a)}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={pay}
            className="mt-4 flex h-12 w-full items-center justify-center rounded-xl bg-kohl text-[14px] font-semibold text-white transition active:scale-[0.97]"
          >
            Pay {inr(amount)} with UPI
          </button>
          <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-ash">
            <IconLock size={12} />
            Goes straight to the family&apos;s UPI
          </p>
        </div>
        <div
          className="absolute inset-x-0 bottom-0 z-20 rounded-t-[26px] bg-[#1c1b22] px-5 pt-5 pb-10 text-white transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ transform: stage === "pick" ? "translateY(100%)" : "translateY(0)" }}
        >
          {stage === "done" ? (
            <div className="py-6 text-center">
              <span className="anim-pop mx-auto flex size-14 items-center justify-center rounded-full bg-[#2fbf71]">
                <IconCheck size={28} weight="bold" />
              </span>
              <p className="mt-4 text-[20px] font-bold">{inr(amount)} sent</p>
              <button type="button" onClick={reset} className="mt-4 text-[13px] font-semibold text-white/70 underline underline-offset-4 hover:text-white">
                Try again
              </button>
            </div>
          ) : (
            <>
              <p className="text-[12px] text-white/60">Paying Sharma family</p>
              <p className="mt-1 text-[30px] font-bold tabular-nums">{inr(amount)}.00</p>
              <p className="mt-5 text-center text-[12px] text-white/60">Enter UPI PIN</p>
              <div className="mt-3 flex justify-center gap-3">
                {[0, 1, 2, 3].map((i) => (
                  <span key={i} className={cn("size-3.5 rounded-full transition", i < pin ? "scale-110 bg-white" : "ring-1 ring-white/40")} />
                ))}
              </div>
            </>
          )}
        </div>
      </MiniPhone>

      <div className="relative flex h-16 w-16 items-center justify-center lg:h-auto lg:w-28">
        <span className="absolute h-full w-px bg-line lg:h-px lg:w-full" />
        <span className="relative flex size-10 items-center justify-center rounded-full bg-white text-maroon shadow-sm ring-1 ring-line">
          <IconArrowRight size={18} className="rotate-90 lg:rotate-0" />
        </span>
        <span
          className={cn(
            "absolute flex size-9 items-center justify-center rounded-full bg-gradient-to-b from-[#f3d68f] to-[#c8963f] text-maroon shadow-lg transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
            flying ? "translate-y-6 opacity-100 lg:translate-x-12 lg:translate-y-0" : "-translate-y-6 opacity-0 lg:-translate-x-12 lg:translate-y-0",
          )}
        >
          <IconCoin size={16} weight="bold" />
        </span>
      </div>

      <MiniPhone label="Family phone">
        <div className="px-5 pt-14 text-kohl">
          <p className="text-[12px] text-ash">Shagun received</p>
          <p className="text-[32px] leading-tight font-bold tracking-tight tabular-nums">{inr(total)}</p>
          <p className="flex items-center gap-1 text-[11px] text-ash">
            <IconLock size={11} />
            Only the family sees amounts
          </p>
          <ul className="mt-5">
            {entries.map((e) => (
              <li
                key={`${e.name}-${e.amount}`}
                className={cn(
                  "flex items-center gap-2.5 rounded-xl px-2.5 py-2.5 transition-colors duration-1000",
                  e.fresh ? "anim-unfold bg-gold-soft/70" : "bg-transparent",
                )}
              >
                <span className={cn("flex size-8 items-center justify-center rounded-full text-[11px] font-bold", e.fresh ? "bg-maroon text-gold" : "bg-stone text-ash")}>
                  {e.fresh ? <IconCoin size={14} weight="bold" /> : e.name.charAt(0)}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[13px] font-semibold">{e.name}</span>
                  <span className="text-[11px] text-ash">{e.via}</span>
                </span>
                <span className="text-[13px] font-bold tabular-nums">{inr(e.amount)}</span>
              </li>
            ))}
          </ul>
        </div>
      </MiniPhone>
    </div>
  );
}
