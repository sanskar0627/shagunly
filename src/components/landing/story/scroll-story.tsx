"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { CreateScene, RegisterScene, RsvpScene, ShagunScene, ShareScene } from "./screens";
import { SCENES, clamp, sceneOpacity } from "./timeline";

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

const FOCUS = [
  { from: 0.055, to: 0.17, zoom: 1.32, x: 50, y: 62 },
  { from: 0.46, to: 0.575, zoom: 1.28, x: 50, y: 45 },
  { from: 0.615, to: 0.665, zoom: 1.22, x: 50, y: 42 },
  { from: 0.685, to: 0.775, zoom: 1.3, x: 50, y: 82 },
  { from: 0.835, to: 0.96, zoom: 1.24, x: 50, y: 24 },
];

const SCREENS = [CreateScene, ShareScene, RsvpScene, ShagunScene, RegisterScene];

const SCREEN_W = 280;
const SCREEN_H = 600;
const FRAME_W = SCREEN_W + 20;
const FRAME_H = SCREEN_H + 20;

const smooth = (t: number) => t * t * (3 - 2 * t);

function focusAt(p: number) {
  const ramp = 0.025;
  for (const f of FOCUS) {
    if (p > f.from - ramp && p < f.to + ramp) {
      const t = Math.min(clamp((p - (f.from - ramp)) / ramp), clamp((f.to + ramp - p) / ramp));
      return { zoom: 1 + (f.zoom - 1) * smooth(t), x: f.x, y: f.y };
    }
  }
  return { zoom: 1, x: 50, y: 50 };
}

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
      setP(clamp(-rect.top / (rect.height - vh)));
      setEnter(clamp(rect.top / vh));
      setFit(Math.min(1.12, (vh - 72) / FRAME_H, (window.innerWidth - 32) / FRAME_W));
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
    const target = tap && root ? root.querySelector<HTMLElement>(`[data-tap="${tap.id}"]`) : null;
    if (!root || !target) {
      setFinger(null);
      return;
    }
    const r = root.getBoundingClientRect();
    const t = target.getBoundingClientRect();
    const scale = r.width / SCREEN_W;
    setFinger({ x: (t.left + t.width / 2 - r.left) / scale, y: (t.top + t.height / 2 - r.top) / scale });
  }, [tap, p]);

  const focus = focusAt(p);
  const entryZoom = 1 + smooth(enter) * 1.4;
  const exit = smooth(clamp((p - 0.965) / 0.035));
  const zoom = fit * entryZoom * focus.zoom * (1 - exit * 0.12);
  const originX = enter > 0 ? 50 : focus.x;
  const originY = enter > 0 ? 18 : focus.y;

  return (
    <section ref={section} id="how" className="relative h-[560vh] bg-stone" aria-label="How Shagunly works">
      <div className="sticky top-0 h-svh overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_55%_at_50%_50%,rgba(224,177,90,0.18),transparent_70%)]" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            style={{
              width: FRAME_W,
              height: FRAME_H,
              transform: `scale(${zoom})`,
              transformOrigin: `${originX}% ${originY}%`,
              transition: "transform-origin 0.4s ease",
              willChange: "transform",
            }}
          >
            <div className="h-full w-full rounded-[52px] bg-[#1b1416] p-[10px] shadow-[0_60px_120px_-40px_rgba(42,11,18,0.55),inset_0_0_0_1px_rgba(255,255,255,0.08)]">
              <div ref={screen} className="relative h-full w-full overflow-hidden rounded-[42px] bg-white">
                <div className="absolute top-3 left-1/2 z-40 h-[26px] w-[92px] -translate-x-1/2 rounded-full bg-[#1b1416]" />
                <div className="pointer-events-none absolute inset-x-0 top-0 z-30 flex h-11 items-center justify-between px-7 pt-1 text-[12px] font-semibold text-kohl">
                  <span>9:41</span>
                  <span className="h-2.5 w-4 rounded-[3px] bg-kohl/80" />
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
                        "absolute inset-0 rounded-full bg-kohl/25 ring-2 ring-white/80 transition-transform duration-150",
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
        <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-1.5" aria-hidden>
          {SCENES.map((s) => {
            const t = clamp((p - s.from) / (s.to - s.from));
            return (
              <span key={s.caption} className="h-1 w-8 overflow-hidden rounded-full bg-kohl/10">
                <span className="block h-full origin-left bg-maroon" style={{ transform: `scaleX(${t})` }} />
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
}
