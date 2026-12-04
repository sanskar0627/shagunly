import Link from "next/link";
import { Logo } from "@/components/logo";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-6">
        <Link href="/" aria-label="Shagunly home">
          <Logo />
        </Link>
        <nav className="flex items-center gap-1">
          <Link href="/#how" className="hidden h-10 items-center rounded-lg px-3 text-[15px] text-kohl/70 hover:text-kohl md:inline-flex">
            How it works
          </Link>
          <Link href="/demo" className="hidden h-10 items-center rounded-lg px-3 text-[15px] text-kohl/70 hover:text-kohl md:inline-flex">
            Sample invite
          </Link>
          <Link href="/#faq" className="hidden h-10 items-center rounded-lg px-3 text-[15px] text-kohl/70 hover:text-kohl md:inline-flex">
            FAQ
          </Link>
          <Link href="/login" className="inline-flex h-10 items-center rounded-lg px-3 text-[15px] font-medium text-kohl">
            Sign in
          </Link>
          <Link href="/login?next=/dashboard/new" className="ml-1 inline-flex h-10 items-center rounded-lg bg-maroon px-4 text-[15px] font-semibold text-ivory transition hover:bg-maroon-deep">
            Create invite
          </Link>
        </nav>
      </div>
    </header>
  );
}
