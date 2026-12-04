import Link from "next/link";
import { Faq } from "@/components/landing/faq";
import { HeroPhones } from "@/components/landing/hero-phones";
import { IconArrowRight, IconCheck, IconLock } from "@/components/icons";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { buttonClass } from "@/components/ui/button";

const STEPS = [
  { title: "Create your invite", body: "Pick the ceremony, add names, date, venue and functions. Hindi, English or both." },
  { title: "Share one link", body: "Send it to family groups on WhatsApp. It opens instantly, with no app and no login." },
  { title: "Guests reply and bless", body: "They RSVP for each function, leave a blessing, and can send shagun to your UPI." },
  { title: "Confirm and thank", body: "Tick shagun as it reaches your bank, add cash envelopes, and send thank-yous." },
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

function RsvpMock() {
  return (
    <div className="mx-auto w-full max-w-sm rounded-3xl bg-white p-6 shadow-[0_30px_60px_-30px_rgba(42,11,18,0.3)] ring-1 ring-line">
      <p className="text-xl font-bold">Will you join us?</p>
      <div className="mt-4 grid grid-cols-3 gap-2 text-sm font-medium">
        <span className="rounded-xl bg-maroon py-2.5 text-center text-ivory">Coming</span>
        <span className="rounded-xl py-2.5 text-center ring-1 ring-line">Maybe</span>
        <span className="rounded-xl py-2.5 text-center ring-1 ring-line">Can&apos;t come</span>
      </div>
      <p className="mt-5 text-sm text-ash">How many people?</p>
      <p className="text-3xl font-bold">4</p>
      <p className="mt-4 text-sm text-ash">Which ceremonies?</p>
      <div className="mt-2 flex flex-wrap gap-2 text-sm font-medium">
        {["Haldi", "Sangeet", "Shaadi"].map((f) => (
          <span key={f} className="inline-flex items-center gap-1 rounded-full bg-maroon/8 px-3 py-1.5 text-maroon ring-1 ring-maroon/25">
            <IconCheck size={14} weight="bold" />
            {f}
          </span>
        ))}
      </div>
    </div>
  );
}

function ShagunMock() {
  return (
    <div className="mx-auto w-full max-w-sm rounded-3xl bg-white p-6 shadow-[0_30px_60px_-30px_rgba(42,11,18,0.3)] ring-1 ring-line">
      <p className="text-sm text-ash">After they RSVP, guests see</p>
      <p className="mt-1 font-hindi text-lg font-semibold">आपका आशीर्वाद ही सबसे बड़ा तोहफ़ा है।</p>
      <div className="mt-5 grid grid-cols-3 gap-2 text-center font-semibold tabular-nums">
        <span className="rounded-xl py-3 ring-1 ring-line">₹101</span>
        <span className="rounded-xl bg-maroon py-3 text-ivory">₹501</span>
        <span className="rounded-xl py-3 ring-1 ring-line">₹1,100</span>
      </div>
      <span className="mt-4 flex h-12 items-center justify-center rounded-xl bg-kohl font-semibold text-white">Pay with UPI app</span>
      <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-ash">
        <IconLock size={13} />
        Only the family sees amounts
      </p>
    </div>
  );
}

function RegisterMock() {
  const rows = [
    ["Sunita Sharma", "UPI", "₹501"],
    ["Mausi ji, Indore", "Cash", "₹2,100"],
    ["Verma uncle", "UPI", "₹1,100"],
    ["Neha and Arjun", "Wishlist", "₹1,500"],
  ];
  return (
    <div className="mx-auto w-full max-w-sm overflow-hidden rounded-3xl bg-white shadow-[0_30px_60px_-30px_rgba(42,11,18,0.3)] ring-1 ring-line">
      <div className="flex items-baseline justify-between px-6 pt-6 pb-4">
        <p className="text-xl font-bold">Shagun register</p>
        <p className="font-bold tabular-nums text-maroon">₹5,201</p>
      </div>
      <ul className="divide-y divide-line border-t border-line">
        {rows.map(([n, m, a]) => (
          <li key={n} className="flex items-center justify-between px-6 py-3">
            <span>
              <span className="block text-[15px] font-medium">{n}</span>
              <span className="text-xs text-ash">{m}</span>
            </span>
            <span className="font-semibold tabular-nums">{a}</span>
          </li>
        ))}
      </ul>
      <p className="bg-stone px-6 py-3 text-sm font-medium text-maroon">Download your register</p>
    </div>
  );
}

const FEATURES = [
  {
    title: "Guests reply in seconds",
    body: "No app, no sign up. Guests open the link from WhatsApp, say who is coming and for which functions. You get a real headcount for every function, not a guess.",
    points: ["Works on any phone, even older Android", "Hindi and English, guests switch in one tap"],
    Mock: RsvpMock,
  },
  {
    title: "Shagun, without the awkward ask",
    body: "The gift option appears only after someone RSVPs, in gentle words. Guests can bless you without paying. When they do give, their UPI app pays your UPI ID directly.",
    points: ["Suggested amounts end in one: ₹101, ₹501, ₹1,100", "Wishlist with gift it, chip in, or I'll bring it"],
    Mock: ShagunMock,
  },
  {
    title: "A register that remembers",
    body: "Every UPI shagun and cash envelope in one list. Confirm what reached you, send thank-yous on WhatsApp, and keep the record for the next time you give.",
    points: ["Cash envelopes logged in seconds at the venue", "Only you see who gave how much"],
    Mock: RegisterMock,
  },
];

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="overflow-hidden">
          <div className="mx-auto grid max-w-6xl items-center gap-4 px-5 pt-14 pb-6 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:gap-8 lg:pt-20 lg:pb-16">
            <div className="text-center lg:text-left">
              <Link
                href="/demo"
                className="inline-flex items-center gap-2 rounded-full bg-stone px-3 py-1.5 text-sm text-kohl/80 ring-1 ring-line transition hover:ring-kohl/20"
              >
                See a sample wedding invite
                <IconArrowRight size={14} />
              </Link>
              <h1 className="mt-6 text-[2.75rem] leading-[1.02] font-bold tracking-[-0.035em] text-kohl sm:text-6xl lg:text-[4.25rem]">
                One link for your invite, RSVPs and shagun.
              </h1>
              <p className="mt-4 font-hindi text-xl font-medium text-maroon sm:text-2xl">निमंत्रण, आशीर्वाद और शगुन, एक ही लिंक में।</p>
              <p className="mx-auto mt-5 max-w-lg text-lg leading-relaxed text-ash lg:mx-0">
                Share a beautiful invite on WhatsApp. Guests reply in a tap, send blessings, and give shagun straight to your UPI.
                Every rupee lands in one register you can keep.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
                <Link href="/login?next=/dashboard/new" className={buttonClass("primary", "px-7 text-[17px]")}>
                  Create your invite, free
                </Link>
                <Link href="/demo" className={buttonClass("outline", "px-7 text-[17px]")}>
                  See what guests see
                </Link>
              </div>
              <p className="mt-5 text-sm text-ash">No app for guests. Shagunly never holds your money.</p>
            </div>
            <HeroPhones />
          </div>
        </section>

        <section className="border-y border-line bg-stone">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-8 gap-y-3 px-5 py-6 text-[15px] text-ash sm:px-6">
            {CEREMONIES.map(([en, hi]) => (
              <span key={en} className="whitespace-nowrap">
                <span className="font-medium text-kohl">{en}</span> <span className="font-hindi">{hi}</span>
              </span>
            ))}
          </div>
        </section>

        <section id="how" className="scroll-mt-20">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 lg:py-28">
            <h2 className="max-w-xl text-4xl leading-tight font-bold sm:text-5xl">From invite to thank-you, in four steps.</h2>
            <ol className="mt-12 grid gap-px overflow-hidden rounded-2xl bg-line ring-1 ring-line sm:grid-cols-2 lg:grid-cols-4">
              {STEPS.map((step, i) => (
                <li key={step.title} className="bg-white p-6">
                  <span className="text-sm font-semibold text-maroon tabular-nums">Step {i + 1}</span>
                  <h3 className="mt-3 text-xl font-bold">{step.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ash">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="bg-stone">
          <div className="mx-auto max-w-6xl space-y-24 px-5 py-20 sm:px-6 lg:space-y-32 lg:py-28">
            {FEATURES.map(({ title, body, points, Mock }, i) => (
              <div key={title} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
                <div className={i % 2 ? "lg:order-2" : undefined}>
                  <h2 className="text-3xl leading-tight font-bold sm:text-4xl">{title}</h2>
                  <p className="mt-4 max-w-md text-lg leading-relaxed text-ash">{body}</p>
                  <ul className="mt-6 space-y-3">
                    {points.map((p) => (
                      <li key={p} className="flex gap-3 text-[16px]">
                        <IconCheck size={20} weight="bold" className="mt-0.5 shrink-0 text-maroon" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
                <Mock />
              </div>
            ))}
          </div>
        </section>

        <section>
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 sm:px-6 lg:grid-cols-2 lg:py-28">
            <div>
              <span className="flex size-11 items-center justify-center rounded-xl bg-maroon text-gold">
                <IconLock size={22} weight="bold" />
              </span>
              <h2 className="mt-6 text-4xl leading-tight font-bold sm:text-5xl">Your money never passes through us.</h2>
              <p className="mt-4 max-w-md text-lg leading-relaxed text-ash">
                Guests pay with their own UPI app, straight to your UPI ID. Shagunly only keeps the record, and you confirm every
                entry.
              </p>
            </div>
            <div className="rounded-3xl bg-stone p-6 ring-1 ring-line sm:p-8">
              <div className="flex items-center gap-3">
                <div className="flex-1 rounded-2xl bg-white p-4 ring-1 ring-line">
                  <p className="font-bold">Guest&apos;s UPI app</p>
                  <p className="text-sm text-ash">GPay, PhonePe, Paytm</p>
                </div>
                <IconArrowRight size={22} className="shrink-0 text-maroon" />
                <div className="flex-1 rounded-2xl bg-white p-4 ring-1 ring-line">
                  <p className="font-bold">Your bank</p>
                  <p className="text-sm text-ash">Through your UPI ID</p>
                </div>
              </div>
              <p className="mt-4 text-[15px] leading-relaxed text-ash">
                Shagunly sits beside the payment, never in the middle. No wallet, no payout delays, no fees on shagun.
              </p>
            </div>
          </div>
        </section>

        <section id="faq" className="scroll-mt-20 border-t border-line">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:py-28">
            <h2 className="text-4xl leading-tight font-bold sm:text-5xl">Questions families ask</h2>
            <Faq />
          </div>
        </section>

        <section className="px-5 pb-20 sm:px-6 lg:pb-28">
          <div className="mx-auto max-w-6xl rounded-[32px] bg-maroon px-6 py-16 text-center text-ivory sm:py-20">
            <h2 className="mx-auto max-w-2xl text-4xl leading-tight font-bold sm:text-5xl">Make your family&apos;s invite in two minutes.</h2>
            <p className="mt-4 text-lg text-ivory/70">Free for families. Hindi and English.</p>
            <Link href="/login?next=/dashboard/new" className={buttonClass("gold", "mt-8 px-8 text-[17px]")}>
              Create your invite
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
