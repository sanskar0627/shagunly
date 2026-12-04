import Link from "next/link";
import { Logo } from "@/components/logo";
import { buttonClass } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="paper flex min-h-dvh flex-col items-center justify-center px-6 text-center">
      <Logo />
      <h1 className="mt-8 font-display text-4xl font-semibold text-maroon">Invite not found</h1>
      <p className="mt-2 text-ash">Please check the link with the family who shared it.</p>
      <p className="mt-1 font-hindi text-ash">कृपया परिवार से सही लिंक माँगें।</p>
      <Link href="/" className={buttonClass("outline", "mt-8")}>
        Go to Shagunly
      </Link>
    </main>
  );
}
