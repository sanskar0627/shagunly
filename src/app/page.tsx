import Link from "next/link";
import { Faq } from "@/components/landing/faq";
import { HeroEnvelope } from "@/components/landing/hero-envelope";
import { IconCheck, IconLock } from "@/components/icons";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { buttonClass } from "@/components/ui/button";

const BEFORE = [
  "Shagun screenshots lost across ten WhatsApp chats",
  "A paper diary that nobody can find next year",
  "Guessing how many people will come to each function",
  "Feeling awkward about saying what the family needs",
];

const AFTER = [
  "Every UPI and cash shagun in one register",
  "Your lena-dena record, safe and ready to download",
  "Real headcount for haldi, sangeet and the main day",
  "A gentle wishlist guests open only after they RSVP",
];

const STEPS = [
  { title: "Create your invite", body: "Pick the ceremony, add names, date, venue and functions. Hindi, English or both. About two minutes." },
  { title: "Share one link on WhatsApp", body: "Send it to family groups. It opens instantly with a beautiful preview, no app and no login." },
  { title: "Guests RSVP and bless you", body: "They choose which functions they will attend, leave a blessing, and can send shagun to your UPI." },
  { title: "Confirm and say thank you", body: "Tick off shagun as it reaches your bank, add cash envelopes, and send thank-you messages in one tap." },
];

const PRINCIPLES = [
  { title: "Blessing comes first", body: "Guests can bless you without paying. Shagun is an option, never a demand." },
  { title: "Amounts stay private", body: "Only the host family sees who gave how much. No public totals, no comparison." },
  { title: "Shagun ends in one", body: "Suggested amounts are ₹101, ₹501 and ₹1,100, the way families have always given." },
  { title: "The right tone for sad days", body: "Prayer meets get a quiet theme with no gifts, no wishlist and no celebration." },
];

const CEREMONIES = [
  ["Wedding", "विवाह"],
  ["Griha Pravesh", "गृह प्रवेश"],
  ["Naamkaran", "नामकरण"],
  ["Annaprashan", "अन्नप्राशन"],
  ["Mundan", "मुंडन"],
  ["Birthday", "जन्मदिन"],
  ["Prayer meet", "श्रद्धांजलि सभा"],
];

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="velvet relative overflow-hidden text-ivory">
          <div className="mx-auto grid max-w-6xl items-center gap-6 px-5 pt-28 pb-16 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:pt-36 lg:pb-28">
            <div className="anim-hero-copy text-center lg:text-left">
              <h1 className="font-display text-[3.1rem] leading-[0.98] font-semibold tracking-[-0.01em] text-ivory sm:text-7xl lg:text-[5.4rem]">
                The whole ceremony, in one link.
              </h1>
              <p className="mt-4 font-hindi text-xl text-gold-soft sm:text-2xl">निमंत्रण, आशीर्वाद और शगुन, एक ही लिंक में।</p>
              <p className="mx-auto mt-6 max-w-lg text-lg leading-relaxed text-ivory/75 lg:mx-0">
                Send a beautiful invite on WhatsApp. Guests RSVP, bless you and send shagun straight to your UPI. You keep a
                lena-dena record that lasts.
              </p>
              <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
                <Link href="/login?next=/dashboard/new" className={buttonClass("gold", "w-full px-8 text-lg sm:w-auto")}>
                  Create your invite
                </Link>
                <Link
                  href="/demo"
                  className="inline-flex min-h-12 w-full items-center justify-center rounded-xl border border-ivory/25 px-6 font-semibold text-ivory transition hover:bg-white/5 sm:w-auto"
                >
                  See what guests see
                </Link>
              </div>
              <ul className="mt-7 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-ivory/65 lg:justify-start">
                {["Free for families", "No app for guests", "Money goes to your UPI"].map((t) => (
                  <li key={t} className="flex items-center gap-1.5">
                    <IconCheck size={15} className="text-gold" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <HeroEnvelope />
          </div>
        </section>

        <section className="paper">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 lg:py-28">
            <h2 className="max-w-2xl font-display text-4xl leading-tight font-semibold text-maroon sm:text-5xl">
              Shagun deserves better than a paper diary.
            </h2>
            <div className="mt-12 grid gap-10 md:grid-cols-2 md:gap-16">
              <div>
                <h3 className="text-sm font-semibold text-ash">How it goes today</h3>
                <ul className="mt-5 space-y-4">
                  {BEFORE.map((t) => (
                    <li key={t} className="flex gap-3 text-lg text-kohl/55 line-through decoration-maroon/25">
                      <span className="mt-3 h-px w-4 shrink-0 bg-kohl/30" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-maroon">With Shagunly</h3>
                <ul className="mt-5 space-y-4">
                  {AFTER.map((t) => (
                    <li key={t} className="flex gap-3 text-lg text-kohl">
                      <IconCheck size={20} className="mt-1 shrink-0 text-maroon" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="how" className="scroll-mt-10 bg-ivory-deep/60">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 lg:py-28">
            <h2 className="font-display text-4xl font-semibold text-maroon sm:text-5xl">How it works</h2>
            <p className="mt-3 max-w-xl text-lg text-kohl/70">From invite to thank-you, in four steps.</p>
            <ol className="relative mt-14 grid gap-10 md:grid-cols-4 md:gap-8">
              <span aria-hidden className="absolute top-5 left-5 hidden h-px w-[calc(100%-2.5rem)] bg-gradient-to-r from-gold via-gold/60 to-transparent md:block" />
              <span aria-hidden className="absolute top-5 bottom-5 left-5 w-px bg-gradient-to-b from-gold via-gold/60 to-transparent md:hidden" />
              {STEPS.map((step, i) => (
                <li key={step.title} className="relative flex gap-5 md:block">
                  <span className="relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full bg-maroon font-display text-xl font-semibold text-gold ring-8 ring-ivory-deep">
                    {i + 1}
                  </span>
                  <div className="md:mt-6">
                    <h3 className="font-display text-2xl font-semibold text-kohl">{step.title}</h3>
                    <p className="mt-2 leading-relaxed text-kohl/70">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="paper">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:py-28">
            <div>
              <h2 className="font-display text-4xl leading-tight font-semibold text-maroon sm:text-5xl">
                Designed around how families give.
              </h2>
              <p className="mt-4 max-w-md text-lg leading-relaxed text-kohl/70">
                Asking for money feels wrong. So Shagunly never asks. It makes giving feel like what it is, a blessing.
              </p>
            </div>
            <dl className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
              {PRINCIPLES.map((p) => (
                <div key={p.title} className="border-t border-gold pt-5">
                  <dt className="font-display text-2xl font-semibold text-kohl">{p.title}</dt>
                  <dd className="mt-2 leading-relaxed text-kohl/70">{p.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="bg-maroon-deep text-ivory">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 lg:py-28">
            <h2 className="max-w-xl font-display text-4xl leading-tight font-semibold sm:text-5xl">For every shubh avsar, and the hard days too.</h2>
            <ul className="mt-12 divide-y divide-ivory/10 border-y border-ivory/10">
              {CEREMONIES.map(([en, hi]) => (
                <li key={en} className="flex items-baseline justify-between gap-4 py-4 sm:py-5">
                  <span className="font-display text-3xl text-ivory sm:text-5xl">{en}</span>
                  <span className="font-hindi text-lg text-gold-soft/80 sm:text-2xl">{hi}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="paper">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 lg:py-28">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <div>
                <span className="flex size-12 items-center justify-center rounded-full bg-maroon text-gold">
                  <IconLock size={22} />
                </span>
                <h2 className="mt-6 font-display text-4xl leading-tight font-semibold text-maroon sm:text-5xl">
                  Your money never passes through us.
                </h2>
                <p className="mt-4 max-w-md text-lg leading-relaxed text-kohl/70">
                  Guests pay with their own UPI app, straight to your UPI ID. Shagunly only keeps the record, and you confirm every
                  entry.
                </p>
              </div>
              <div className="rounded-3xl border border-gold/50 bg-white/70 p-6 sm:p-8">
                <div className="flex items-center justify-between gap-3 text-center">
                  <div className="flex-1">
                    <p className="font-display text-2xl font-semibold text-kohl">Guest</p>
                    <p className="text-sm text-ash">GPay, PhonePe, Paytm</p>
                  </div>
                  <div className="flex flex-1 flex-col items-center">
                    <span className="text-sm font-semibold text-maroon">₹501</span>
                    <span className="mt-1 h-px w-full bg-maroon" />
                  </div>
                  <div className="flex-1">
                    <p className="font-display text-2xl font-semibold text-kohl">You</p>
                    <p className="text-sm text-ash">Your bank account</p>
                  </div>
                </div>
                <div className="mt-6 rounded-2xl bg-ivory-deep p-4 text-center text-sm text-kohl/75">
                  Shagunly sits beside the payment, not in the middle. It records who gave, and you tick it when it arrives.
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="faq" className="scroll-mt-10 bg-ivory">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:py-28">
            <h2 className="font-display text-4xl leading-tight font-semibold text-maroon sm:text-5xl">Questions families ask</h2>
            <Faq />
          </div>
        </section>

        <section className="velvet text-center text-ivory">
          <div className="mx-auto max-w-3xl px-5 py-20 sm:px-6 lg:py-28">
            <h2 className="font-display text-5xl leading-[1.02] font-semibold sm:text-6xl">Your family&apos;s next shubh din starts here.</h2>
            <p className="mt-4 text-lg text-ivory/70">Make your invite in two minutes. Free, in Hindi and English.</p>
            <Link href="/login?next=/dashboard/new" className={buttonClass("gold", "mt-9 w-full px-10 text-lg sm:w-auto")}>
              Create your invite
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
