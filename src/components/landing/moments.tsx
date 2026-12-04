import Image from "next/image";
import type { ReactNode } from "react";
import { IconBlessing, IconCheck, IconCoin, IconWhatsApp } from "@/components/icons";
import { cn } from "@/lib/cn";
import { PHOTOS } from "@/lib/photos";

function Chip({ icon, title, sub, className }: { icon: ReactNode; title: string; sub: string; className?: string }) {
  return (
    <div className={cn("absolute flex items-center gap-3 rounded-2xl bg-white/95 p-3 pr-4 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.45)] backdrop-blur", className)}>
      <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-maroon text-gold">{icon}</span>
      <span className="text-[13px] leading-tight text-kohl">
        <span className="block font-semibold">{title}</span>
        <span className="text-ash">{sub}</span>
      </span>
    </div>
  );
}

function Photo({ src, alt, className, sizes, children }: { src: string; alt: string; className?: string; sizes: string; children?: ReactNode }) {
  return (
    <figure className={cn("group relative overflow-hidden rounded-[28px] bg-stone", className)}>
      <Image src={src} alt={alt} fill sizes={sizes} className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
      {children}
    </figure>
  );
}

export function Moments() {
  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-6">
      <div className="max-w-2xl">
        <h2 className="text-4xl leading-tight font-bold sm:text-5xl">Made for moments like these.</h2>
        <p className="mt-3 text-lg text-ash">You stay with your family. Shagunly keeps track of the rest.</p>
      </div>
      <div className="mt-12 grid gap-4 lg:grid-cols-12 lg:grid-rows-[300px_300px]">
        <Photo src={PHOTOS.mandap} alt="A couple seated under a floral mandap during their wedding ceremony" sizes="(min-width: 1024px) 60vw, 100vw" className="h-[420px] lg:col-span-7 lg:row-span-2 lg:h-auto">
          <Chip className="bottom-5 left-5" icon={<IconCheck size={16} weight="bold" />} title="386 people coming" sub="Haldi, Sangeet and Shaadi" />
        </Photo>
        <Photo src={PHOTOS.familyPuja} alt="Parents with their baby at a home puja" sizes="(min-width: 1024px) 40vw, 100vw" className="h-[300px] lg:col-span-5 lg:h-auto">
          <Chip className="bottom-4 left-4" icon={<IconBlessing size={16} />} title="48 blessings for baby Aarav" sub="Naamkaran" />
        </Photo>
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5">
          <Photo src={PHOTOS.diyas} alt="Lit clay diyas on a tray with flower petals" sizes="(min-width: 1024px) 20vw, 50vw" className="h-[260px] lg:h-auto">
            <Chip className="right-3 bottom-3 left-3" icon={<IconWhatsApp size={16} />} title="Sent on WhatsApp" sub="Griha Pravesh" />
          </Photo>
          <Photo src={PHOTOS.henna} alt="Two hands with bridal henna holding each other" sizes="(min-width: 1024px) 20vw, 50vw" className="h-[260px] lg:h-auto">
            <Chip className="right-3 bottom-3 left-3" icon={<IconCoin size={16} weight="bold" />} title="₹1,100 from Bua" sub="Mehendi" />
          </Photo>
        </div>
      </div>
    </div>
  );
}
