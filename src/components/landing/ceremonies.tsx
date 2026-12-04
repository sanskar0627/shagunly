"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";
import {
  AnnaprashanScene,
  BirthdayScene,
  GrihaPraveshScene,
  MundanScene,
  NaamkaranScene,
  PrayerScene,
  WeddingScene,
} from "./ceremony-scenes";

const CEREMONIES = [
  { en: "Wedding", hi: "विवाह", line: "Haldi to vidaai, every function", Scene: WeddingScene },
  { en: "Griha Pravesh", hi: "गृह प्रवेश", line: "Welcome family to your new home", Scene: GrihaPraveshScene },
  { en: "Naamkaran", hi: "नामकरण", line: "Bless the little one with a name", Scene: NaamkaranScene },
  { en: "Annaprashan", hi: "अन्नप्राशन", line: "Baby's first bite", Scene: AnnaprashanScene },
  { en: "Mundan", hi: "मुंडन", line: "A small puja, the whole family", Scene: MundanScene },
  { en: "Birthday", hi: "जन्मदिन", line: "First birthdays to Dadi's 80th", Scene: BirthdayScene },
  { en: "Prayer meet", hi: "श्रद्धांजलि सभा", line: "Quiet, with no gifts", Scene: PrayerScene },
];

export function Ceremonies() {
  const [on, setOn] = useState<string | null>(null);

  return (
    <div>
      <div className="mx-auto max-w-6xl px-5 text-center sm:px-6">
        <h2 className="text-4xl leading-tight font-bold sm:text-5xl">Every ceremony, its own feel.</h2>
        <p className="mt-3 text-lg text-ash">Hover or tap a card to see it come alive.</p>
      </div>
      <div className="marquee group/m relative mt-12">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent sm:w-32" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent sm:w-32" />
        <ul className="marquee-track flex w-max gap-5 group-hover/m:[animation-play-state:paused]">
          {[...CEREMONIES, ...CEREMONIES].map(({ en, hi, line, Scene }, i) => {
            const key = `${en}-${i}`;
            return (
              <li key={key} className="w-[230px] shrink-0 sm:w-[260px]" aria-hidden={i >= CEREMONIES.length}>
                <button
                  type="button"
                  tabIndex={i >= CEREMONIES.length ? -1 : 0}
                  onClick={() => setOn(on === key ? null : key)}
                  onMouseLeave={() => setOn((v) => (v === key ? null : v))}
                  aria-label={`${en}: play animation`}
                  className={cn(
                    "cer block aspect-[240/280] w-full overflow-hidden rounded-[28px] transition-[transform,box-shadow] duration-500 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-30px_rgba(42,11,18,0.4)]",
                    on === key && "is-on",
                  )}
                >
                  <Scene />
                </button>
                <p className="mt-4 flex items-baseline gap-2">
                  <span className="text-lg font-bold">{en}</span>
                  <span className="font-hindi text-ash">{hi}</span>
                </p>
                <p className="mt-0.5 text-[15px] text-ash">{line}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
