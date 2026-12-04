import Link from "next/link";
import { buttonClass } from "@/components/ui/button";
import { LiveLink } from "./live-link";

export function Hero() {
  return (
    <section className="overflow-hidden px-5 pt-16 pb-24 sm:px-6 sm:pt-24 lg:pb-32">
      <div className="anim-rise-1 mx-auto max-w-4xl text-center">
        <h1 className="text-[2.9rem] leading-[0.98] font-semibold tracking-[-0.045em] text-kohl sm:text-7xl lg:text-[5.6rem]">
          Invites, RSVPs and shagun.
          <br />
          <span className="text-ash/70">One link.</span>
        </h1>
        <p className="mx-auto mt-7 max-w-xl text-lg leading-relaxed text-ash sm:text-xl">
          Share it on WhatsApp. Family replies in a tap and sends shagun straight to your UPI.
        </p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/login?next=/dashboard/new" className={buttonClass("primary", "px-7 text-[17px]")}>
            Create your invite, free
          </Link>
          <Link href="/demo" className={buttonClass("ghost", "px-7 text-[17px]")}>
            See a sample
          </Link>
        </div>
      </div>
      <div className="anim-rise-2 mt-16 sm:mt-20">
        <LiveLink />
      </div>
    </section>
  );
}
