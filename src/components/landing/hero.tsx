import Image from "next/image";
import Link from "next/link";
import { IconCheck, IconCoin } from "@/components/icons";
import { buttonClass } from "@/components/ui/button";
import { PHOTOS } from "@/lib/photos";

export function Hero() {
  return (
    <section className="overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 pt-12 pb-20 sm:px-6 lg:grid-cols-[1fr_0.95fr] lg:gap-10 lg:pt-16 lg:pb-28">
        <div className="anim-rise-1">
          <h1 className="text-[2.7rem] leading-[1.02] font-bold tracking-[-0.035em] text-kohl sm:text-6xl lg:text-[4.2rem]">
            Invite the family. Keep every blessing.
          </h1>
          <p className="mt-5 font-hindi text-xl text-maroon sm:text-2xl">निमंत्रण, आशीर्वाद और शगुन, एक ही लिंक में।</p>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-ash">
            One WhatsApp link for the invite, RSVPs and shagun straight to your UPI.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/login?next=/dashboard/new" className={buttonClass("primary", "px-7 text-[17px]")}>
              Create your invite, free
            </Link>
            <Link href="/demo" className={buttonClass("outline", "px-7 text-[17px]")}>
              See a sample
            </Link>
          </div>
          <p className="mt-6 text-sm text-ash">No app for guests. Money goes to your UPI, never through us.</p>
        </div>

        <div className="anim-rise-2 relative mx-auto w-full max-w-[460px] lg:mr-0">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] bg-gold-soft">
            <Image
              src={PHOTOS.haldiSmile}
              alt="A bride smiling at her haldi, framed by marigold garlands"
              fill
              priority
              sizes="(min-width: 1024px) 460px, 92vw"
              className="anim-hero-photo object-cover object-[50%_30%]"
            />
          </div>

          <div className="anim-chip-1 absolute -top-4 -right-2 flex items-center gap-3 rounded-2xl bg-white p-3 pr-4 shadow-[0_24px_50px_-20px_rgba(42,11,18,0.45)] ring-1 ring-line sm:-right-10">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-maroon text-gold">
              <IconCoin size={18} weight="bold" />
            </span>
            <span className="text-[13px] leading-tight text-kohl">
              <span className="block font-semibold">Sunita Sharma sent ₹501</span>
              <span className="text-ash">Straight to your UPI</span>
            </span>
          </div>

          <div className="anim-chip-2 absolute bottom-24 -left-2 flex items-center gap-2.5 rounded-full bg-white py-2 pr-4 pl-2 shadow-[0_24px_50px_-20px_rgba(42,11,18,0.45)] ring-1 ring-line sm:-left-12">
            <span className="flex size-7 items-center justify-center rounded-full bg-[#2fbf71] text-white">
              <IconCheck size={14} weight="bold" />
            </span>
            <span className="text-[13px] font-semibold text-kohl">142 families coming</span>
          </div>

          <div className="anim-chip-3 absolute -right-2 -bottom-8 w-[210px] rotate-[3deg] rounded-[20px] bg-maroon p-1.5 shadow-[0_30px_60px_-20px_rgba(42,11,18,0.55)] sm:-right-8">
            <div className="rounded-[15px] border border-gold/60 bg-ivory px-4 py-4 text-center">
              <p className="font-card-hindi text-[11px] text-kohl/70">शुभ विवाह</p>
              <p className="mt-1 font-card text-[26px] leading-none font-bold text-maroon">Priya &amp; Rahul</p>
              <div className="foil-rule mx-auto my-2.5 w-20" />
              <p className="font-card text-[14px] font-semibold text-kohl">Sunday, 14 February</p>
              <span className="mt-3 inline-flex rounded-full bg-maroon px-4 py-1.5 text-[11px] font-semibold text-ivory">RSVP</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
