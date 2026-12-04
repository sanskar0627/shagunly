import Link from "next/link";
import { IconGitHub, IconGlobe, IconLinkedIn, IconX } from "@/components/icons";
import { Logo } from "@/components/logo";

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
      { href: "/login?next=/dashboard/new", label: "Wedding" },
      { href: "/login?next=/dashboard/new", label: "Griha Pravesh" },
      { href: "/login?next=/dashboard/new", label: "Naamkaran" },
      { href: "/login?next=/dashboard/new", label: "Birthday" },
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
    <footer className="border-t border-line bg-stone">
      <div className="mx-auto max-w-6xl px-5 pt-14 pb-8 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.5fr_repeat(3,1fr)]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-ash">
              Invites, RSVPs, blessings and shagun for every Indian family ceremony.
            </p>
          </div>
          {COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className="text-sm font-semibold text-kohl">{col.title}</h2>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="text-[15px] text-ash transition-colors hover:text-kohl">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-14 flex flex-col-reverse gap-5 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-ash">© 2026 Shagunly. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <p className="text-sm text-ash">
              Made by{" "}
              <a href="https://sanskarshukla.com" target="_blank" rel="noreferrer" className="font-medium text-kohl hover:text-maroon">
                Sanskar Shukla
              </a>
            </p>
            <ul className="flex items-center gap-1">
              {MAKER_LINKS.map(({ href, label, Icon }) => (
                <li key={href}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="flex size-9 items-center justify-center rounded-lg text-ash transition-colors hover:bg-white hover:text-kohl"
                  >
                    <Icon size={18} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
