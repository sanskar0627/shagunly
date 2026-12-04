import { Ceremonies } from "@/components/landing/ceremonies";
import { Faq } from "@/components/landing/faq";
import { Hero } from "@/components/landing/hero";
import { Moments } from "@/components/landing/moments";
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

        <section className="py-20 lg:py-28">
          <Moments />
        </section>

        <section id="faq" className="scroll-mt-20 border-t border-line">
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
