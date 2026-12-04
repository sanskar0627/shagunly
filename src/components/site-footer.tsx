import Link from "next/link";
import { CurrentYear } from "@/components/current-year";
import { IconGitHub, IconGlobe, IconLinkedIn, IconX } from "@/components/icons";
import { BrandMark } from "@/components/brand-mark";

const MAKER_LINKS = [
  { href: "https://sanskarshukla.com", label: "Website", Icon: IconGlobe },
  { href: "https://github.com/sanskar0627", label: "GitHub", Icon: IconGitHub },
  { href: "https://linkedin.com/in/sanskar2003", label: "LinkedIn", Icon: IconLinkedIn },
  { href: "https://x.com/sanskar0627", label: "X", Icon: IconX },
];

const COLUMNS = [
  {
    title: "Product",
    links: [
      { href: "/login?next=/dashboard/new", label: "Create an invite" },
      { href: "/demo", label: "Sample invite" },
      { href: "/#how", label: "How it works" },
      { href: "/#faq", label: "FAQ" },
    ],
  },
  {
    title: "Ceremonies",
    links: [
      { href: "/#ceremonies", label: "Wedding" },
      { href: "/#ceremonies", label: "Griha Pravesh" },
      { href: "/#ceremonies", label: "Naamkaran" },
      { href: "/#ceremonies", label: "Birthday" },
      { href: "/#ceremonies", label: "Prayer meet" },
    ],
  },
  {
    title: "Account",
    links: [
      { href: "/login", label: "Sign in" },
      { href: "/dashboard", label: "My invites" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-maroon-ink text-ivory/70">
      <div className="mx-auto max-w-6xl px-5 pt-16 sm:px-6">
        <div className="grid gap-12 md:grid-cols-[1.6fr_repeat(3,1fr)]">
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5" aria-label="Shagunly home">
              <BrandMark className="size-9" />
              <span className="text-2xl font-bold tracking-[-0.03em] text-ivory">Shagunly</span>
            </Link>
            <p className="mt-4 max-w-xs leading-relaxed">Invites, RSVPs, blessings and shagun for every Indian family ceremony.</p>
            <p className="mt-3 font-hindi text-lg text-gold-soft/90">आपका आशीर्वाद ही सबसे बड़ा तोहफ़ा है।</p>
          </div>
          {COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className="text-sm font-semibold text-ivory">{col.title}</h2>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="transition-colors hover:text-gold">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-16 flex flex-col gap-6 border-t border-ivory/10 py-8 lg:flex-row lg:items-center lg:justify-between">
          <p className="text-sm">
            © <CurrentYear /> Shagunly. Made by{" "}
            <a href="https://sanskarshukla.com" target="_blank" rel="noreferrer" className="font-semibold text-ivory transition-colors hover:text-gold">
              Sanskar Shukla
            </a>
            .
          </p>
          <ul className="flex flex-wrap gap-2">
            {MAKER_LINKS.map(({ href, label, Icon }) => (
              <li key={href}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-full bg-ivory/[0.06] px-4 text-sm font-medium text-ivory/85 ring-1 ring-ivory/10 transition hover:bg-ivory/10 hover:text-ivory hover:ring-ivory/25"
                >
                  <Icon size={16} weight="fill" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p
        aria-hidden
        className="pointer-events-none -mb-[0.2em] text-center text-[24vw] leading-none font-bold tracking-[-0.05em] text-ivory/[0.035] md:text-[15rem]"
      >
        Shagunly
      </p>
    </footer>
  );
}
