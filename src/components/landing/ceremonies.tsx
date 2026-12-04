"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

const CEREMONIES = [
  { name: "Shaadi", hindi: "शुभ विवाह", title: "Priya & Rahul", host: "The Sharma and Verma families" },
  { name: "Griha Pravesh", hindi: "गृह प्रवेश", title: "Our new home", host: "The Agarwal family" },
  { name: "Naamkaran", hindi: "नामकरण संस्कार", title: "Baby Aarav", host: "Neha and Karan Mehta" },
  { name: "Mundan", hindi: "मुंडन संस्कार", title: "Vihaan's Mundan", host: "The Tiwari family" },
  { name: "Annaprashan", hindi: "अन्नप्राशन", title: "Kiara's first bite", host: "The Banerjee family" },
  { name: "Birthday", hindi: "जन्मदिन", title: "Dadi turns 80", host: "Her grandchildren" },
];

export function Ceremonies() {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % CEREMONIES.length), 2400);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-6 lg:grid-cols-[1.2fr_1fr]">
      <div>
        <h2 className="text-5xl leading-[1.02] font-semibold tracking-[-0.045em] text-kohl sm:text-6xl lg:text-7xl">
          Made for the
          <span className="relative block h-[1.08em] overflow-hidden text-maroon">
            {CEREMONIES.map((c, n) => (
              <span
                key={c.name}
                aria-hidden={n !== i}
                className={cn(
                  "absolute inset-x-0 top-0 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  n === i ? "translate-y-0 opacity-100" : n === (i - 1 + CEREMONIES.length) % CEREMONIES.length ? "-translate-y-full opacity-0" : "translate-y-full opacity-0",
                )}
              >
                {c.name}.
              </span>
            ))}
          </span>
        </h2>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-ash">
          Each ceremony gets its own wording in Hindi and English, its own functions and its own card.
        </p>
        <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2">
          {CEREMONIES.map((c, n) => (
            <button
              key={c.name}
              type="button"
              onClick={() => setI(n)}
              className={cn("text-[15px] transition-colors", n === i ? "font-semibold text-kohl" : "text-ash hover:text-kohl")}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      <div className="relative mx-auto h-[400px] w-full max-w-[340px]">
        {CEREMONIES.map((c, n) => (
          <div
            key={c.name}
            aria-hidden={n !== i}
            className={cn(
              "absolute inset-0 rounded-[26px] bg-maroon p-2 shadow-[0_50px_100px_-40px_rgba(42,11,18,0.6)] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
              n === i ? "translate-y-0 scale-100 opacity-100" : "translate-y-4 scale-[0.97] opacity-0",
            )}
          >
            <div className="flex h-full flex-col items-center justify-center rounded-[20px] border border-gold/60 bg-ivory px-6 text-center">
              <p className="font-card-hindi text-[15px] text-kohl/70">{c.hindi}</p>
              <p className="mt-3 font-card text-[13px] text-maroon/80 italic">{c.host}</p>
              <p className="mt-2 font-card text-[40px] leading-[1.02] font-bold text-maroon">{c.title}</p>
              <div className="foil-rule mx-auto my-5 w-28" />
              <p className="font-card text-[18px] font-semibold text-kohl">Sunday, 14 February</p>
              <p className="text-[12px] text-ash">Bhopal</p>
              <span className="mt-6 rounded-full bg-maroon px-6 py-2 text-[13px] font-semibold text-ivory">RSVP</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
