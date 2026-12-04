"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { IconBlessing, IconCheck, IconCoin, IconLock } from "@/components/icons";
import { cn } from "@/lib/cn";

const AMOUNTS = [501, 1100, 2100, 5100];
const GUESTS = [
  { name: "Sunita Sharma", amount: 501 },
  { name: "Verma uncle", amount: 1100 },
  { name: "Neha and Arjun", amount: 2100 },
  { name: "Dadi ji", amount: 5100 },
];
const BASE = [
  { id: "b1", name: "Mausi ji, Indore", via: "Cash", amount: 2100 },
  { id: "b2", name: "Gupta family", via: "UPI", amount: 1100 },
];

type Stage = "pick" | "pin" | "done";
type Entry = { id: string; name: string; via: string; amount: number; fresh?: boolean };

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

function MiniPhone({ children, label, screenRef }: { children: React.ReactNode; label: string; screenRef?: React.Ref<HTMLDivElement> }) {
  return (
    <div className="w-[268px] shrink-0 rounded-[46px] bg-[#1b1416] p-[9px] shadow-[0_50px_100px_-40px_rgba(42,11,18,0.5)]">
      <div ref={screenRef} className="relative h-[540px] overflow-hidden rounded-[38px] bg-white" aria-label={label} role="group">
        <div className="absolute top-2.5 left-1/2 z-30 h-[22px] w-[82px] -translate-x-1/2 rounded-full bg-[#1b1416]" />
        <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex h-10 items-center justify-between px-6 pt-0.5 text-[11px] font-semibold text-kohl">
          <span>9:41</span>
          <span className="h-2 w-3.5 rounded-[3px] bg-kohl/80" />
        </div>
        {children}
        <div className="absolute bottom-1.5 left-1/2 z-30 h-1 w-24 -translate-x-1/2 rounded-full bg-kohl/80" />
      </div>
    </div>
  );
}

export function TryShagun() {
  const root = useRef<HTMLDivElement>(null);
  const guestScreen = useRef<HTMLDivElement>(null);
  const [amount, setAmount] = useState(501);
  const [stage, setStage] = useState<Stage>("pick");
  const [pin, setPin] = useState(0);
  const [entries, setEntries] = useState<Entry[]>(BASE);
  const [flying, setFlying] = useState(false);
  const [tapTarget, setTapTarget] = useState<string | null>(null);
  const [pressing, setPressing] = useState(false);
  const [finger, setFinger] = useState<{ x: number; y: number } | null>(null);
  const [visible, setVisible] = useState(false);
  const [takeovers, setTakeovers] = useState(0);
  const timers = useRef<number[]>([]);
  const cycle = useRef(0);
  const payer = useRef("You");
  const nextId = useRef(0);

  const clearTimers = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  }, []);

  const later = useCallback((fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  }, []);

  const runPayment = useCallback(
    (value: number, name: string) => {
      payer.current = name;
      setStage("pin");
      setPin(0);
      [1, 2, 3, 4].forEach((n) => later(() => setPin(n), 220 + n * 200));
      later(() => {
        setStage("done");
        setFlying(true);
      }, 1250);
      later(() => {
        setFlying(false);
        setEntries((e) =>
          [{ id: `e${nextId.current++}`, name, via: "UPI, just now", amount: value, fresh: true }, ...e.map((x) => ({ ...x, fresh: false }))].slice(0, 5),
        );
      }, 1900);
    },
    [later],
  );

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.45 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const wait = takeovers > 0 ? 7000 : 0;
    let active = true;

    const play = () => {
      if (!active) return;
      const guest = GUESTS[cycle.current % GUESTS.length];
      cycle.current += 1;
      setStage("pick");
      setPin(0);
      later(() => setTapTarget(`amount-${guest.amount}`), 500);
      later(() => setPressing(true), 1000);
      later(() => {
        setPressing(false);
        setAmount(guest.amount);
      }, 1180);
      later(() => setTapTarget("pay"), 1600);
      later(() => setPressing(true), 2100);
      later(() => {
        setPressing(false);
        setTapTarget(null);
        runPayment(guest.amount, guest.name);
      }, 2280);
      later(play, 6400);
    };

    const start = window.setTimeout(play, wait + 400);
    return () => {
      active = false;
      clearTimeout(start);
      clearTimers();
      setTapTarget(null);
      setPressing(false);
    };
  }, [visible, takeovers, later, runPayment, clearTimers]);

  useLayoutEffect(() => {
    const screen = guestScreen.current;
    const target = tapTarget && screen ? screen.querySelector<HTMLElement>(`[data-tap="${tapTarget}"]`) : null;
    if (!screen || !target) {
      setFinger(null);
      return;
    }
    const r = screen.getBoundingClientRect();
    const t = target.getBoundingClientRect();
    setFinger({ x: t.left + t.width / 2 - r.left, y: t.top + t.height / 2 - r.top });
  }, [tapTarget, stage]);

  function takeOver() {
    clearTimers();
    setTapTarget(null);
    setPressing(false);
    setTakeovers((n) => n + 1);
  }

  function choose(value: number) {
    takeOver();
    setStage("pick");
    setAmount(value);
  }

  function pay() {
    if (stage === "pin") return;
    takeOver();
    runPayment(amount, "You");
  }

  const total = entries.reduce((s, e) => s + e.amount, 0);

  return (
    <div ref={root} className="flex flex-col items-center gap-8 lg:flex-row lg:justify-center lg:gap-0">
      <MiniPhone label="Guest phone" screenRef={guestScreen}>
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
                data-tap={`amount-${a}`}
                onClick={() => choose(a)}
                className={cn(
                  "rounded-xl py-3 text-[16px] font-bold tabular-nums transition-all duration-300 active:scale-95",
                  amount === a ? "bg-maroon text-ivory shadow-lg shadow-maroon/25" : "bg-stone text-kohl hover:bg-line",
                )}
              >
                {inr(a)}
              </button>
            ))}
          </div>
          <button
            type="button"
            data-tap="pay"
            onClick={pay}
            className={cn(
              "mt-4 flex h-12 w-full items-center justify-center rounded-xl bg-kohl text-[14px] font-semibold text-white transition active:scale-[0.97]",
              pressing && tapTarget === "pay" && "scale-[0.97]",
            )}
          >
            Pay {inr(amount)} with UPI
          </button>
          <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-ash">
            <IconLock size={12} />
            Straight to the family&apos;s UPI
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
              <p className="text-[12px] text-white/55">to Sharma family via UPI</p>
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
        {finger ? (
          <span aria-hidden className="pointer-events-none absolute z-40 size-10 -translate-x-1/2 -translate-y-1/2 transition-all duration-500 ease-out" style={{ left: finger.x, top: finger.y }}>
            <span className={cn("absolute inset-0 rounded-full bg-kohl/25 ring-2 ring-white/80 transition-transform duration-150", pressing ? "scale-75" : "scale-100")} />
            {pressing ? <span className="absolute inset-0 animate-ping rounded-full bg-maroon/30" /> : null}
          </span>
        ) : null}
      </MiniPhone>

      <div className="relative h-20 w-px lg:h-px lg:w-40" aria-hidden>
        <svg className="absolute inset-0 hidden h-full w-full overflow-visible lg:block" viewBox="0 0 160 2" preserveAspectRatio="none">
          <line x1="0" y1="1" x2="160" y2="1" stroke="#E9E4DF" strokeWidth="2" strokeDasharray="4 6" />
        </svg>
        <span className="absolute inset-0 border-l-2 border-dashed border-line lg:hidden" />
        <span
          className={cn(
            "absolute top-1/2 left-1/2 flex size-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gradient-to-b from-[#f3d68f] to-[#c8963f] text-maroon shadow-[0_10px_25px_-8px_rgba(200,150,63,0.8)] ring-2 ring-white",
            flying ? "coin-fly" : "opacity-0",
          )}
        >
          <IconCoin size={18} weight="bold" />
        </span>
      </div>

      <MiniPhone label="Family phone">
        <div className="px-5 pt-14 text-kohl">
          <p className="text-[12px] text-ash">Shagun received</p>
          <p key={total} className="anim-unfold text-[34px] leading-tight font-bold tracking-tight tabular-nums">
            {inr(total)}
          </p>
          <p className="flex items-center gap-1 text-[11px] text-ash">
            <IconLock size={11} />
            Only the family sees amounts
          </p>
          <ul className="mt-5 space-y-1">
            {entries.map((e) => (
              <li
                key={e.id}
                className={cn(
                  "flex items-center gap-2.5 rounded-xl px-2.5 py-2.5 transition-colors duration-[1500ms]",
                  e.fresh ? "anim-unfold bg-gold-soft/80" : "bg-transparent",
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
