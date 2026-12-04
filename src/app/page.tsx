import { Ceremonies } from "@/components/landing/ceremonies";
import { Faq } from "@/components/landing/faq";
import { Hero } from "@/components/landing/hero";
import { ScrollStory } from "@/components/landing/story/scroll-story";
import { TryShagun } from "@/components/landing/try-shagun";
import { SiteFooter } from "@/components/site-footer";
import { ScrollTopOnLoad } from "@/components/scroll-top-on-load";
import { SiteHeader } from "@/components/site-header";

export default function Home() {
  return (
    <>
      <ScrollTopOnLoad />
      <SiteHeader />
      <main>
        <Hero />

        <ScrollStory />

        <section>
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 lg:py-28">
            <div className="mx-auto max-w-xl text-center">
              <h2 className="text-5xl leading-[1.02] font-semibold tracking-[-0.045em] sm:text-6xl">Try giving shagun.</h2>
              <p className="mt-5 text-lg text-ash">Pick an amount and pay. Watch it land in the family&apos;s register.</p>
            </div>
            <div className="mt-14">
              <TryShagun />
            </div>
          </div>
        </section>

        <section id="ceremonies" className="scroll-mt-20 overflow-hidden bg-stone py-24 lg:py-36">
          <Ceremonies />
        </section>

        <section id="faq" className="scroll-mt-20 border-t border-line">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:py-28">
            <h2 className="text-4xl leading-[1.05] font-semibold tracking-[-0.04em] sm:text-5xl">Questions families ask</h2>
            <Faq />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
