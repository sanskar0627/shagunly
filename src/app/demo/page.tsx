import type { Metadata } from "next";
import Link from "next/link";
import { InviteCard } from "@/app/[slug]/invite-card";
import { IconArrowLeft, IconBlessing, IconCoin, IconGift } from "@/components/icons";
import { buttonClass } from "@/components/ui/button";
import { DEMO_EVENT as EVENT, DEMO_FUNCTIONS as FUNCTIONS } from "@/lib/demo";

export const metadata: Metadata = { title: "Sample invite" };

const NEXT = [
  { Icon: IconBlessing, title: "RSVP and bless", body: "Name, number, how many people and which functions. Then a blessing in their own words." },
  { Icon: IconCoin, title: "Shagun, gently", body: "After RSVP they see ₹101, ₹501 or ₹1,100. Their UPI app opens and pays you directly." },
  { Icon: IconGift, title: "Wishlist", body: "They can gift an item, chip in with others, or say they will bring it." },
];

export default function DemoPage() {
  return (
    <main className="min-h-dvh bg-stone">
      <div className="mx-auto max-w-5xl px-5 py-6 sm:px-6">
        <Link href="/" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-maroon">
          <IconArrowLeft size={18} />
          Shagunly
        </Link>
        <div className="mt-4 grid gap-10 lg:grid-cols-[minmax(0,26rem)_1fr] lg:items-start lg:gap-16">
          <div className="anim-unfold mx-auto w-full max-w-md">
            <InviteCard event={EVENT} functions={FUNCTIONS} />
          </div>
          <div className="lg:sticky lg:top-10">
            <h1 className="text-4xl leading-tight font-bold text-kohl sm:text-5xl">
              This is what your guests open.
            </h1>
            <p className="mt-3 text-lg text-kohl/70">
              One tap from WhatsApp, no app, no login. Below the invite, each guest can do three things.
            </p>
            <ul className="mt-8 space-y-6">
              {NEXT.map(({ Icon, title, body }) => (
                <li key={title} className="flex gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-maroon text-gold">
                    <Icon size={20} weight="bold" />
                  </span>
                  <span>
                    <span className="block text-2xl font-semibold text-kohl">{title}</span>
                    <span className="mt-1 block leading-relaxed text-kohl/70">{body}</span>
                  </span>
                </li>
              ))}
            </ul>
            <Link href="/login?next=/dashboard/new" className={buttonClass("primary", "mt-10 w-full text-lg sm:w-auto sm:px-10")}>
              Make one for your family
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
