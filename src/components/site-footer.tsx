import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";
import { CurrentYear } from "@/components/current-year";
import { IconGitHub, IconGlobe, IconLinkedIn, IconX } from "@/components/icons";
import { buttonClass } from "@/components/ui/button";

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
    <footer className="overflow-hidden bg-maroon-ink text-ivory/70">
      <div className="mx-auto max-w-6xl px-5 pt-20 sm:px-6 lg:pt-24">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-10">
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5" aria-label="Shagunly home">
              <BrandMark className="size-9" />
              <span className="text-2xl font-bold tracking-[-0.03em] text-ivory">Shagunly</span>
            </Link>
            <p className="mt-8 max-w-md text-4xl leading-[1.08] font-bold tracking-tight text-ivory sm:text-5xl">
              Your family&apos;s next celebration starts here.
            </p>
            <Link href="/login?next=/dashboard/new" className={buttonClass("gold", "mt-8 px-7 text-[17px]")}>
              Create your invite
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:pt-1">
            {COLUMNS.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <h2 className="text-sm font-semibold text-ivory">{col.title}</h2>
                <ul className="mt-5 space-y-3">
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
        </div>

        <div className="mt-20 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm">
            © <CurrentYear /> Shagunly. Made by{" "}
            <a href="https://sanskarshukla.com" target="_blank" rel="noreferrer" className="font-semibold text-ivory transition-colors hover:text-gold">
              Sanskar Shukla
            </a>
          </p>
          <ul className="flex flex-wrap gap-2">
            {MAKER_LINKS.map(({ href, label, Icon }) => (
              <li key={href}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-full bg-ivory/[0.06] px-4 text-sm font-medium text-ivory/85 transition hover:bg-ivory/[0.12] hover:text-ivory"
                >
                  <Icon size={16} weight="fill" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <svg viewBox="0 0 1000 236" className="mt-10 block w-full" aria-hidden>
          <text
            x="0"
            y="168"
            textLength="1000"
            lengthAdjust="spacingAndGlyphs"
            className="fill-ivory/[0.06]"
            style={{ font: "700 236px var(--font-anek), sans-serif", letterSpacing: "-0.04em" }}
          >
            Shagunly
          </text>
        </svg>
      </div>
    </footer>
  );
}
