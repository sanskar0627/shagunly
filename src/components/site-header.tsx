import Link from "next/link";
import { Logo } from "@/components/logo";

export function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-40">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-6">
        <Link href="/" aria-label="Shagunly home">
          <Logo tone="ivory" />
        </Link>
        <nav className="flex items-center gap-1 sm:gap-3">
          <Link href="/#how" className="hidden min-h-11 items-center px-3 text-sm text-ivory/80 hover:text-ivory sm:inline-flex">
            How it works
          </Link>
          <Link href="/demo" className="hidden min-h-11 items-center px-3 text-sm text-ivory/80 hover:text-ivory sm:inline-flex">
            Sample invite
          </Link>
          <Link href="/login" className="inline-flex min-h-11 items-center px-3 text-sm font-semibold text-ivory">
            Sign in
          </Link>
        </nav>
      </div>
    </header>
  );
}
