import Image from "next/image";
import Link from "next/link";
import { IconCheck, IconCoin } from "@/components/icons";
import { buttonClass } from "@/components/ui/button";
import { PHOTOS } from "@/lib/photos";

export function Hero() {
  return (
    <section className="px-3 pt-3 sm:px-4">
      <div className="relative isolate mx-auto max-w-[88rem] overflow-hidden rounded-[28px] bg-kohl sm:rounded-[36px]">
        <Image
          src={PHOTOS.haldiShower}
          alt="A bride laughing as family shower her with flowers and water at her haldi"
          fill
          priority
          sizes="100vw"
          className="anim-hero-photo -z-10 object-cover object-[70%_30%]"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#1e070d] via-[#1e070d]/55 to-[#1e070d]/10 lg:bg-gradient-to-r lg:from-[#1e070d]/90 lg:via-[#1e070d]/45 lg:to-transparent" />

        <div className="grid min-h-[min(88svh,760px)] items-end gap-10 px-6 pt-40 pb-8 sm:px-12 sm:pb-12 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:px-16 lg:py-20">
          <div className="anim-rise-1 max-w-xl text-ivory">
            <h1 className="text-[2.6rem] leading-[1.02] font-bold tracking-[-0.035em] sm:text-6xl lg:text-[4.4rem]">
              Invite the family. Keep every blessing.
            </h1>
            <p className="mt-4 font-hindi text-xl text-gold-soft sm:text-2xl">निमंत्रण, आशीर्वाद और शगुन, एक ही लिंक में।</p>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-ivory/80">
              One WhatsApp link for the invite, RSVPs and shagun straight to your UPI.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/login?next=/dashboard/new" className={buttonClass("gold", "px-7 text-[17px]")}>
                Create your invite, free
              </Link>
              <Link
                href="/demo"
                className="inline-flex min-h-12 items-center justify-center rounded-xl bg-white/10 px-7 text-[17px] font-semibold text-ivory ring-1 ring-white/25 backdrop-blur-md transition hover:bg-white/20"
              >
                See a sample
              </Link>
            </div>
          </div>

          <div className="relative hidden h-[460px] lg:block" aria-hidden>
            <div className="anim-rise-2 absolute top-6 right-4 w-[270px] rotate-[3deg] rounded-[22px] bg-maroon p-1.5 shadow-2xl">
              <div className="rounded-[17px] border border-gold/60 bg-ivory px-5 py-6 text-center">
                <p className="font-card text-[14px] text-maroon/80 italic">The Sharma and Verma families</p>
                <p className="mt-1 font-card-hindi text-[13px] text-kohl/70">शुभ विवाह में सादर आमंत्रित</p>
                <p className="mt-3 font-card text-[34px] leading-none font-bold text-maroon">Priya &amp; Rahul</p>
                <div className="foil-rule mx-auto my-4 w-32" />
                <p className="font-card text-[17px] font-semibold text-kohl">Sunday, 14 February</p>
                <p className="text-[11px] text-ash">Sagar Lawns, Bhopal</p>
                <span className="mt-4 inline-flex rounded-full bg-maroon px-5 py-2 text-[12px] font-semibold text-ivory">RSVP</span>
              </div>
            </div>
            <div className="anim-chip-1 absolute top-[340px] right-[230px] flex w-[250px] items-center gap-3 rounded-2xl bg-white/95 p-3 shadow-2xl backdrop-blur">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-maroon text-gold">
                <IconCoin size={18} weight="bold" />
              </span>
              <span className="text-[13px] leading-tight text-kohl">
                <span className="block font-semibold">Sunita Sharma sent ₹501</span>
                <span className="text-ash">Straight to your UPI</span>
              </span>
            </div>
            <div className="anim-chip-2 absolute right-[40px] bottom-6 flex items-center gap-2.5 rounded-full bg-white/95 py-2 pr-4 pl-2 shadow-2xl backdrop-blur">
              <span className="flex size-7 items-center justify-center rounded-full bg-[#2fbf71] text-white">
                <IconCheck size={14} weight="bold" />
              </span>
              <span className="text-[13px] font-semibold text-kohl">142 families coming</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
