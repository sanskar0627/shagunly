"use client";

import { useEffect, useRef, useState } from "react";
import { IconBlessing, IconCheck, IconCoin, IconCopy, IconWhatsApp } from "@/components/icons";
import { cn } from "@/lib/cn";

type Kind = "rsvp" | "shagun" | "blessing";
type Event = { name: string; kind: Kind; detail: string; value: number };
type Row = Event & { id: number };

const STREAM: Event[] = [
  { name: "Sunita Sharma", kind: "rsvp", detail: "Coming with 3", value: 3 },
  { name: "Verma uncle", kind: "shagun", detail: "Sent shagun by UPI", value: 1100 },
  { name: "Neha Joshi", kind: "blessing", detail: "Bahut bahut badhai ho!", value: 1 },
  { name: "Dadi ji", kind: "shagun", detail: "Sent shagun by UPI", value: 5100 },
  { name: "Arjun Kapoor", kind: "rsvp", detail: "Coming with 4", value: 4 },
  { name: "Meera bua", kind: "blessing", detail: "Jodi salamat rahe", value: 1 },
  { name: "Rohit Singh", kind: "shagun", detail: "Sent shagun by UPI", value: 501 },
  { name: "Iyer family", kind: "rsvp", detail: "Coming with 5", value: 5 },
];

const START = { coming: 131, blessings: 36, shagun: 40300 };

const ICON = {
  rsvp: <IconCheck size={15} weight="bold" />,
  shagun: <IconCoin size={15} weight="bold" />,
  blessing: <IconBlessing size={15} />,
};

const TONE = {
  rsvp: "bg-[#e7f6ee] text-[#1f8a54]",
  shagun: "bg-maroon text-gold",
  blessing: "bg-gold-soft text-maroon",
};

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

function Tween({ value, format }: { value: number; format?: (n: number) => string }) {
  const [shown, setShown] = useState(value);
  const from = useRef(value);
  useEffect(() => {
    const start = performance.now();
    const a = from.current;
    let frame = requestAnimationFrame(function step(now) {
      const t = Math.min(1, (now - start) / 700);
      const e = 1 - Math.pow(1 - t, 3);
      setShown(Math.round(a + (value - a) * e));
      if (t < 1) frame = requestAnimationFrame(step);
      else from.current = value;
    });
    return () => cancelAnimationFrame(frame);
  }, [value]);
  return <>{format ? format(shown) : shown.toLocaleString("en-IN")}</>;
}

export function LiveLink() {
  const root = useRef<HTMLDivElement>(null);
  const cursor = useRef(3);
  const nextId = useRef(3);
  const [rows, setRows] = useState<Row[]>(() => STREAM.slice(0, 3).reverse().map((e, i) => ({ ...e, id: i })));
  const [totals, setTotals] = useState(START);
  const [fresh, setFresh] = useState<Kind | null>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: ReturnType<typeof setInterval> | undefined;
    let fade: ReturnType<typeof setTimeout> | undefined;
    const tick = () => {
      const e = STREAM[cursor.current % STREAM.length];
      cursor.current += 1;
      const id = nextId.current++;
      setRows((r) => [{ ...e, id }, ...r].slice(0, 4));
      setTotals((t) => ({
        coming: t.coming + (e.kind === "rsvp" ? e.value : 0),
        blessings: t.blessings + (e.kind === "blessing" ? 1 : 0),
        shagun: t.shagun + (e.kind === "shagun" ? e.value : 0),
      }));
      setFresh(e.kind);
      clearTimeout(fade);
      fade = setTimeout(() => setFresh(null), 1200);
    };
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !timer) timer = setInterval(tick, 2200);
      if (!entry.isIntersecting && timer) {
        clearInterval(timer);
        timer = undefined;
      }
    });
    io.observe(el);
    return () => {
      io.disconnect();
      if (timer) clearInterval(timer);
      clearTimeout(fade);
    };
  }, []);

  const stats: { kind: Kind; label: string; node: React.ReactNode }[] = [
    { kind: "rsvp", label: "Coming", node: <Tween value={totals.coming} /> },
    { kind: "blessing", label: "Blessings", node: <Tween value={totals.blessings} /> },
    { kind: "shagun", label: "Shagun", node: <Tween value={totals.shagun} format={inr} /> },
  ];

  return (
    <div
      ref={root}
      className="mx-auto w-full max-w-[60rem] overflow-hidden rounded-[28px] bg-white text-left shadow-[0_50px_120px_-50px_rgba(30,7,13,0.45)] ring-1 ring-line"
    >
      <div className="flex flex-wrap items-center gap-3 border-b border-line px-5 py-4 sm:px-6">
        <div className="flex min-w-0 flex-1 items-center gap-2.5 rounded-full bg-stone px-4 py-2.5">
          <span className="relative flex size-2">
            <span className="absolute inset-0 animate-ping rounded-full bg-[#2fbf71]/60" />
            <span className="relative size-2 rounded-full bg-[#2fbf71]" />
          </span>
          <span className="truncate text-[15px] font-medium text-kohl">shagunly.in/priya-rahul</span>
          <IconCopy size={16} className="ml-auto shrink-0 text-ash" />
        </div>
        <span className="hidden items-center gap-2 text-sm text-ash sm:flex">
          <IconWhatsApp size={18} className="text-[#25d366]" />
          Shared in 4 family groups
        </span>
      </div>

      <div className="grid md:grid-cols-[1.35fr_1fr]">
        <ul className="relative h-[292px] overflow-hidden px-3 py-3 sm:px-4">
          {rows.map((r, i) => (
            <li
              key={r.id}
              className="live-row flex items-center gap-3.5 rounded-2xl px-3 py-3 transition-opacity duration-500"
              style={{ opacity: 1 - i * 0.2 }}
            >
              <span className={cn("flex size-10 shrink-0 items-center justify-center rounded-full", TONE[r.kind])}>{ICON[r.kind]}</span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[15px] font-semibold text-kohl">{r.name}</span>
                <span className="block truncate text-[14px] text-ash">{r.detail}</span>
              </span>
              {r.kind === "shagun" ? (
                <span className="text-[15px] font-semibold text-kohl tabular-nums">{inr(r.value)}</span>
              ) : (
                <span className="text-xs text-ash">{i === 0 ? "now" : `${i * 2}m`}</span>
              )}
            </li>
          ))}
          <span className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white to-transparent" />
        </ul>

        <dl className="grid grid-cols-3 border-t border-line md:grid-cols-1 md:border-t-0 md:border-l">
          {stats.map((s) => (
            <div key={s.kind} className="flex flex-col justify-center px-4 py-5 sm:px-6 md:py-0 md:not-last:border-b md:not-last:border-line">
              <dt className="text-[13px] text-ash">{s.label}</dt>
              <dd
                className={cn(
                  "mt-1 font-display text-2xl font-semibold tracking-[-0.03em] text-kohl tabular-nums transition-colors duration-700 sm:text-[2rem]",
                  fresh === s.kind && "text-maroon",
                )}
              >
                {s.node}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
