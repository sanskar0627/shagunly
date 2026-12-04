import Link from "next/link";
import { Coin, Logo } from "@/components/logo";
import { buttonClass } from "@/components/ui/button";
import { OCCASION_LIST } from "@/lib/occasions";

const STEPS = [
  { title: "Create in 2 minutes", body: "Pick the ceremony, add names, date and venue. Hindi, English or both." },
  { title: "Share one link", body: "Send it on WhatsApp. Guests open it instantly, no app, no login." },
  { title: "RSVP, blessings, shagun", body: "Guests RSVP, leave blessings and send shagun straight to your UPI." },
  { title: "Your lena-dena diary", body: "See who came and who gave, confirm amounts, and keep the record forever." },
];

export default function Home() {
  return (
    <main className="paper min-h-dvh">
      <header className="mx-auto flex max-w-xl items-center justify-between px-5 py-5">
        <Logo />
        <Link href="/login" className="text-sm font-semibold text-maroon">
          Sign in
        </Link>
      </header>

      <section className="mx-auto max-w-xl px-5 pt-6 pb-10 text-center">
        <Coin className="mx-auto size-14" />
        <h1 className="mt-5 font-display text-5xl leading-[1.05] font-semibold text-maroon">
          Invite, bless and give shagun, in one link
        </h1>
        <p className="mt-3 font-hindi text-xl text-kohl/80">हर शुभ अवसर के लिए एक सुंदर निमंत्रण</p>
        <p className="mt-4 text-lg text-kohl/75">
          Beautiful invites for weddings, griha pravesh, naamkaran and every Indian ceremony. Guests RSVP and
          send shagun by UPI, straight to your bank.
        </p>
        <Link href="/login?next=/dashboard/new" className={buttonClass("primary", "mt-8 w-full text-lg")}>
          Create your invite, free
        </Link>
        <p className="mt-3 text-sm text-ash">Shagunly never touches your money. Guests pay your UPI directly.</p>
      </section>

      <section className="mx-auto max-w-xl px-5 pb-10">
        <div className="foil-rule mb-8" />
        <div className="flex flex-wrap justify-center gap-2">
          {OCCASION_LIST.map((o) => (
            <span
              key={o.key}
              className="rounded-full border border-gold/50 bg-white/70 px-3 py-1.5 text-sm text-kohl/80"
            >
              {o.emoji} {o.label.en} · <span className="font-hindi">{o.label.hi}</span>
            </span>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-xl space-y-4 px-5 pb-16">
        {STEPS.map((step, i) => (
          <div key={step.title} className="flex gap-4 rounded-2xl border border-gold/40 bg-white/70 p-5">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-maroon font-display text-lg text-gold">
              {i + 1}
            </span>
            <div>
              <h2 className="font-display text-2xl font-semibold text-maroon">{step.title}</h2>
              <p className="mt-1 text-kohl/75">{step.body}</p>
            </div>
          </div>
        ))}
      </section>

      <footer className="bg-maroon px-5 py-8 text-center text-ivory/80">
        <Logo tone="ivory" className="justify-center" />
        <p className="mt-3 font-hindi text-gold-soft">आपका आशीर्वाद ही सबसे बड़ा तोहफ़ा है।</p>
      </footer>
    </main>
  );
}
