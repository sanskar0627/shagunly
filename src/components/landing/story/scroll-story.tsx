"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { CreateScene, RegisterScene, RsvpScene, ShagunScene, ShareScene } from "./screens";
import { SCENES, clamp, sceneOpacity, seg } from "./timeline";

const TAPS = [
  { id: "create-wedding", at: 0.045 },
  { id: "create-name", at: 0.065 },
  { id: "create-date", at: 0.132 },
  { id: "create-submit", at: 0.178 },
  { id: "rsvp-coming", at: 0.49 },
  { id: "rsvp-plus", at: 0.53 },
  { id: "rsvp-send", at: 0.565 },
  { id: "shagun-501", at: 0.625 },
  { id: "shagun-pay", at: 0.665 },
  { id: "register-thank", at: 0.922 },
];

const SCREENS = [CreateScene, ShareScene, RsvpScene, ShagunScene, RegisterScene];

const SCREEN_W = 280;
const SCREEN_H = 600;

export function ScrollStory() {
  const section = useRef<HTMLElement>(null);
  const screen = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);
  const [enter, setEnter] = useState(1);
  const [fit, setFit] = useState(1);
  const [finger, setFinger] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = section.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const total = rect.height - vh;
      setP(clamp(-rect.top / total));
      setEnter(clamp(rect.top / vh));
      const reserve = window.innerWidth < 1024 ? 190 : 110;
      setFit(Math.min(1, (vh - reserve) / (SCREEN_H + 20)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const tap = TAPS.find((t) => p > t.at - 0.028 && p < t.at + 0.014);
  const pressing = tap ? p >= tap.at && p < tap.at + 0.012 : false;

  useLayoutEffect(() => {
    const root = screen.current;
    if (!tap || !root) {
      setFinger(null);
      return;
    }
    const target = root.querySelector<HTMLElement>(`[data-tap="${tap.id}"]`);
    if (!target) {
      setFinger(null);
      return;
    }
    const r = root.getBoundingClientRect();
    const t = target.getBoundingClientRect();
    const scale = r.width / SCREEN_W;
    setFinger({ x: (t.left + t.width / 2 - r.left) / scale, y: (t.top + t.height / 2 - r.top) / scale });
  }, [tap, p]);

  const active = SCENES.findIndex((s) => p >= s.from && p < s.to);
  const tilt = enter;

  return (
    <section ref={section} id="how" className="relative h-[520vh] scroll-mt-0 bg-stone" aria-label="How Shagunly works">
      <div className="sticky top-0 flex h-svh flex-col items-center justify-center gap-6 overflow-hidden px-5 lg:flex-row lg:gap-24">
        <div className="w-full max-w-sm text-center lg:text-left">
          <div className="hidden gap-1.5 lg:flex">
            {SCENES.map((s) => (
              <span key={s.caption} className="h-1 w-10 overflow-hidden rounded-full bg-line">
                <span className="block h-full origin-left bg-maroon" style={{ transform: `scaleX(${seg(p, s.from, s.to)})` }} />
              </span>
            ))}
          </div>
          <div className="relative mt-0 h-[76px] lg:mt-8 lg:h-[150px]">
            {SCENES.map((s, i) => (
              <div
                key={s.caption}
                className="absolute inset-0 transition-all duration-500 ease-out"
                style={{
                  opacity: i === Math.max(active, 0) ? 1 : 0,
                  transform: `translateY(${i === Math.max(active, 0) ? 0 : i < active ? -16 : 16}px)`,
                }}
                aria-hidden={i !== active}
              >
                <p className="text-[28px] leading-[1.05] font-bold tracking-tight text-kohl lg:text-[52px]">{s.caption}</p>
                <p className="mt-2 font-hindi text-base text-maroon lg:text-xl">{s.hi}</p>
              </div>
            ))}
          </div>
        </div>

        <div style={{ width: (SCREEN_W + 20) * fit, height: (SCREEN_H + 20) * fit }} className="shrink-0">
          <div
            className="origin-top-left"
            style={{
              transform: `scale(${fit}) perspective(1400px) rotateX(${tilt * 22}deg) rotateY(${-tilt * 16}deg) translateY(${tilt * 40}px)`,
              width: SCREEN_W + 20,
              height: SCREEN_H + 20,
            }}
          >
            <div className="h-full w-full rounded-[52px] bg-[#1b1416] p-[10px] shadow-[0_50px_100px_-30px_rgba(42,11,18,0.5),inset_0_0_0_1px_rgba(255,255,255,0.08)]">
              <div ref={screen} className="relative h-full w-full overflow-hidden rounded-[42px] bg-white">
                <div className="absolute top-3 left-1/2 z-40 h-[26px] w-[92px] -translate-x-1/2 rounded-full bg-[#1b1416]" />
                <div className="pointer-events-none absolute inset-x-0 top-0 z-30 flex h-11 items-center justify-between px-7 pt-1 text-[12px] font-semibold text-kohl">
                  <span>9:41</span>
                  <span className="flex items-center gap-1">
                    <span className="h-2.5 w-4 rounded-[3px] bg-kohl/80" />
                  </span>
                </div>
                {SCREENS.map((Screen, i) => {
                  const o = sceneOpacity(p, SCENES[i].from, SCENES[i].to);
                  if (o <= 0) return null;
                  return (
                    <div key={i} className="absolute inset-0" style={{ opacity: o }}>
                      <Screen p={p} />
                    </div>
                  );
                })}
                {finger ? (
                  <span
                    aria-hidden
                    className="pointer-events-none absolute z-50 size-10 -translate-x-1/2 -translate-y-1/2"
                    style={{ left: finger.x, top: finger.y }}
                  >
                    <span
                      className={cn(
                        "absolute inset-0 rounded-full bg-kohl/25 ring-2 ring-white/80 backdrop-blur-[1px] transition-transform duration-150",
                        pressing ? "scale-75" : "scale-100",
                      )}
                    />
                    {pressing ? <span className="absolute inset-0 animate-ping rounded-full bg-maroon/30" /> : null}
                  </span>
                ) : null}
                <div className="absolute bottom-2 left-1/2 z-40 h-[5px] w-[110px] -translate-x-1/2 rounded-full bg-kohl/80" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
