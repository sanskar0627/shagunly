"use client";

import { useState, useSyncExternalStore } from "react";
import { cn } from "@/lib/cn";
import { Phone } from "./phone";
import { CreateScreen, RsvpScreen, ShareScreen, ThankScreen } from "./walkthrough-screens";

const STEPS = [
  {
    title: "Create in two minutes",
    body: "Pick the ceremony, add names, date, venue and each function. Hindi, English or both.",
    Screen: CreateScreen,
    tint: "bg-white",
  },
  {
    title: "Drop one link in the family group",
    body: "It opens with a beautiful preview right inside WhatsApp. No app to install, no login, even for Dadi.",
    Screen: ShareScreen,
    tint: "bg-[#efe7de]",
  },
  {
    title: "Guests RSVP, bless and give shagun",
    body: "Each guest picks the functions they will attend, writes a blessing, and can send shagun to your UPI.",
    Screen: RsvpScreen,
    tint: "bg-white",
  },
  {
    title: "Confirm and say thank you",
    body: "Tick shagun as it reaches your bank, add cash envelopes, and thank everyone on WhatsApp in one tap.",
    Screen: ThankScreen,
    tint: "bg-white",
  },
];

const DURATION = 6000;

function subscribeMotion(cb: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

export function Walkthrough() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = useSyncExternalStore(
    subscribeMotion,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => true,
  );
  const auto = !reduced && !paused;
  const { Screen, tint } = STEPS[active];

  return (
    <div
      className="grid items-center gap-12 lg:grid-cols-[1fr_auto] lg:gap-20"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <ol className="space-y-1">
        {STEPS.map((step, i) => {
          const on = i === active;
          return (
            <li key={step.title}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-current={on ? "step" : undefined}
                className={cn("group w-full py-4 text-left transition-colors", on ? "text-kohl" : "text-kohl/35 hover:text-kohl/60")}
              >
                <span className="flex items-baseline gap-4">
                  <span className="w-5 shrink-0 text-sm font-semibold tabular-nums">{i + 1}</span>
                  <span className="text-2xl font-bold tracking-tight sm:text-[28px]">{step.title}</span>
                </span>
                <span
                  className={cn(
                    "grid pl-9 transition-[grid-template-rows,opacity] duration-500 ease-out",
                    on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                  )}
                >
                  <span className="overflow-hidden">
                    <span className="block max-w-md pt-2 text-[17px] leading-relaxed text-ash">{step.body}</span>
                  </span>
                </span>
                <span className="mt-4 ml-9 block h-[2px] overflow-hidden rounded-full bg-line">
                  {on ? (
                    <span
                      key={`${active}-${auto}`}
                      className="block h-full origin-left bg-maroon"
                      style={
                        auto
                          ? { animation: `walk-progress ${DURATION}ms linear forwards` }
                          : { transform: "scaleX(1)" }
                      }
                      onAnimationEnd={() => setActive((active + 1) % STEPS.length)}
                    />
                  ) : null}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
      <div className="order-first mx-auto lg:order-none">
        <Phone label={`Step ${active + 1}: ${STEPS[active].title}`} screenClassName={tint}>
          <div key={active} className="anim-unfold">
            <Screen />
          </div>
        </Phone>
      </div>
    </div>
  );
}
