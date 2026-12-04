"use client";

import { useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { IconArrowLeft, IconArrowRight } from "@/components/icons";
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
  { en: "Wedding", hi: "विवाह", line: "Haldi to vidaai, every function in one invite", Scene: WeddingScene },
  { en: "Griha Pravesh", hi: "गृह प्रवेश", line: "Welcome family to your new home", Scene: GrihaPraveshScene },
  { en: "Naamkaran", hi: "नामकरण", line: "Bless the little one with a name", Scene: NaamkaranScene },
  { en: "Annaprashan", hi: "अन्नप्राशन", line: "Baby's first bite, with everyone's blessings", Scene: AnnaprashanScene },
  { en: "Mundan", hi: "मुंडन", line: "A small puja, the whole family invited", Scene: MundanScene },
  { en: "Birthday", hi: "जन्मदिन", line: "From first birthdays to Dadi's 80th", Scene: BirthdayScene },
  { en: "Prayer meet", hi: "श्रद्धांजलि सभा", line: "A quiet invite, no gifts, only prayers", Scene: PrayerScene },
];

export function Ceremonies() {
  const rail = useRef<HTMLUListElement>(null);
  const [on, setOn] = useState<string | null>(null);
  const scroll = (dir: number) => rail.current?.scrollBy({ left: dir * 300, behavior: "smooth" });

  return (
    <div>
      <div className="mx-auto flex max-w-6xl items-end justify-between gap-6 px-5 sm:px-6">
        <div>
          <h2 className="text-4xl leading-tight font-bold sm:text-5xl">Every ceremony, its own feel.</h2>
          <p className="mt-3 text-lg text-ash">Tap a card.</p>
        </div>
        <div className="hidden shrink-0 gap-2 md:flex">
          <button
            type="button"
            onClick={() => scroll(-1)}
            aria-label="Previous ceremonies"
            className="flex size-11 items-center justify-center rounded-full bg-stone text-kohl transition hover:bg-line"
          >
            <IconArrowLeft size={18} />
          </button>
          <button
            type="button"
            onClick={() => scroll(1)}
            aria-label="Next ceremonies"
            className="flex size-11 items-center justify-center rounded-full bg-stone text-kohl transition hover:bg-line"
          >
            <IconArrowRight size={18} />
          </button>
        </div>
      </div>
      <ul
        ref={rail}
        className="rail-pad no-scrollbar mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-2"
      >
        {CEREMONIES.map(({ en, hi, line, Scene }) => (
          <li key={en} className="w-[240px] shrink-0 snap-start sm:w-[260px]">
            <button
              type="button"
              onClick={() => setOn(on === en ? null : en)}
              onMouseLeave={() => setOn((v) => (v === en ? null : v))}
              aria-label={`${en}: play animation`}
              className={cn(
                "cer block aspect-[240/280] w-full overflow-hidden rounded-[28px] shadow-[0_1px_0_rgba(0,0,0,0.04)] transition-shadow duration-500 hover:shadow-[0_30px_60px_-30px_rgba(42,11,18,0.35)]",
                on === en && "is-on",
              )}
            >
              <Scene />
            </button>
            <p className="mt-4 flex items-baseline gap-2">
              <span className="text-lg font-bold">{en}</span>
              <span className="font-hindi text-ash">{hi}</span>
            </p>
            <p className="mt-1 text-[15px] leading-snug text-ash">{line}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
