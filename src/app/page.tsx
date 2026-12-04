import Link from "next/link";
import { Ceremonies } from "@/components/landing/ceremonies";
import { Faq } from "@/components/landing/faq";
import { HeroPhones } from "@/components/landing/hero-phones";
import { ScrollStory } from "@/components/landing/story/scroll-story";
import { TryShagun } from "@/components/landing/try-shagun";
import { SiteFooter } from "@/components/site-footer";
import { ScrollTopOnLoad } from "@/components/scroll-top-on-load";
import { SiteHeader } from "@/components/site-header";
import { buttonClass } from "@/components/ui/button";

export default function Home() {
  return (
    <>
      <ScrollTopOnLoad />
      <SiteHeader />
      <main>
        <section className="overflow-hidden">
          <div className="mx-auto grid max-w-6xl items-center gap-4 px-5 pt-14 pb-6 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:gap-8 lg:pt-20 lg:pb-16">
            <div className="text-center lg:text-left">
              <h1 className="text-[2.75rem] leading-[1.02] font-bold tracking-[-0.035em] text-kohl sm:text-6xl lg:text-[4.25rem]">
                One link for your invite, RSVPs and shagun.
              </h1>
              <p className="mt-4 font-hindi text-xl font-medium text-maroon sm:text-2xl">निमंत्रण, आशीर्वाद और शगुन, एक ही लिंक में।</p>
              <p className="mx-auto mt-5 max-w-md text-lg leading-relaxed text-ash lg:mx-0">
                Share it on WhatsApp. Guests reply in a tap and send shagun straight to your UPI.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
                <Link href="/login?next=/dashboard/new" className={buttonClass("primary", "px-7 text-[17px]")}>
                  Create your invite, free
                </Link>
                <Link href="/demo" className={buttonClass("outline", "px-7 text-[17px]")}>
                  See a sample
                </Link>
              </div>
              <p className="mt-4 text-sm text-ash">Takes 2 minutes. No app for guests.</p>
            </div>
            <HeroPhones />
          </div>
        </section>

        <ScrollStory />

        <section id="ceremonies" className="scroll-mt-20 overflow-hidden py-20 lg:py-28">
          <Ceremonies />
        </section>

        <section className="bg-stone">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 lg:py-28">
            <div className="mx-auto max-w-xl text-center">
              <h2 className="text-4xl leading-tight font-bold sm:text-5xl">Try giving shagun.</h2>
              <p className="mt-3 text-lg text-ash">Pick an amount and pay. Watch it land in the family&apos;s register.</p>
            </div>
            <div className="mt-14">
              <TryShagun />
            </div>
          </div>
        </section>

        <section id="faq" className="scroll-mt-20">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:py-28">
            <h2 className="text-4xl leading-tight font-bold sm:text-5xl">Questions families ask</h2>
            <Faq />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
