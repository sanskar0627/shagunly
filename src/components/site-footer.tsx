import Link from "next/link";
import { IconGitHub, IconGlobe, IconLinkedIn, IconX } from "@/components/icons";
import { Coin } from "@/components/logo";

const MAKER_LINKS = [
  { href: "https://sanskarshukla.com", label: "Website", Icon: IconGlobe },
  { href: "https://github.com/sanskar0627", label: "GitHub", Icon: IconGitHub },
  { href: "https://linkedin.com/in/sanskar2003", label: "LinkedIn", Icon: IconLinkedIn },
  { href: "https://x.com/sanskar0627", label: "X", Icon: IconX },
];

const PRODUCT_LINKS = [
  { href: "/login?next=/dashboard/new", label: "Create an invite" },
  { href: "/demo", label: "See a sample invite" },
  { href: "/#how", label: "How it works" },
  { href: "/#faq", label: "Questions" },
  { href: "/login", label: "Sign in" },
];

const CEREMONIES = ["Wedding", "Griha Pravesh", "Naamkaran", "Annaprashan", "Mundan", "Birthday", "Prayer meet"];

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-maroon-ink text-ivory/75">
      <div className="mx-auto max-w-6xl px-6 pt-16 pb-10">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5">
              <Coin className="size-9" />
              <span className="font-display text-3xl font-semibold text-ivory">Shagunly</span>
            </Link>
            <p className="mt-4 max-w-sm leading-relaxed">
              Invites, RSVPs, blessings and shagun for every Indian ceremony. Guests pay your UPI directly, we only keep the
              record.
            </p>
            <p className="mt-3 font-hindi text-lg text-gold-soft/90">आपका आशीर्वाद ही सबसे बड़ा तोहफ़ा है।</p>
          </div>
          <nav aria-label="Product">
            <h2 className="font-display text-xl text-ivory">Product</h2>
            <ul className="mt-4 space-y-2.5">
              {PRODUCT_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="transition-colors hover:text-gold">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className="font-display text-xl text-ivory">Ceremonies</h2>
            <ul className="mt-4 space-y-2.5">
              {CEREMONIES.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-6 border-t border-ivory/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm">
            Designed and built in Bhopal by{" "}
            <a href="https://sanskarshukla.com" target="_blank" rel="noreferrer" className="font-semibold text-ivory underline decoration-gold/50 underline-offset-4 hover:decoration-gold">
              Sanskar Shukla
            </a>
          </p>
          <ul className="flex items-center gap-2">
            {MAKER_LINKS.map(({ href, label, Icon }) => (
              <li key={href}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex size-11 items-center justify-center rounded-full border border-ivory/15 text-ivory/80 transition hover:border-gold hover:text-gold"
                >
                  <Icon size={18} />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-6 text-xs text-ivory/40">© 2026 Shagunly. Made with care for every family occasion.</p>
      </div>
      <p
        aria-hidden
        className="pointer-events-none -mb-[0.22em] text-center font-display text-[22vw] leading-none font-bold text-ivory/[0.04] md:text-[16rem]"
      >
        Shagunly
      </p>
    </footer>
  );
}
