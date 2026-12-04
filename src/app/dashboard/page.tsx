import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/logo";
import { IconChevron, IconPlus } from "@/components/icons";
import { buttonClass } from "@/components/ui/button";
import { requireUser } from "@/lib/auth/current-user";
import { formatEventDate } from "@/lib/dates";
import { getHostEvents } from "@/lib/events/queries";
import { OCCASION_CONFIG } from "@/lib/occasions";
import { signOut } from "../login/actions";

export const metadata: Metadata = { title: "My invites" };
export const instant = false;

export default async function DashboardPage() {
  const user = await requireUser();
  const events = await getHostEvents(user.id);
  return (
    <main className="paper min-h-dvh">
      <header className="mx-auto flex max-w-xl items-center justify-between px-5 py-5">
        <Logo />
        <form action={signOut}>
          <button className="text-sm font-semibold text-ash">Sign out</button>
        </form>
      </header>
      <section className="mx-auto max-w-xl px-5 pb-10">
        <h1 className="font-display text-4xl font-semibold text-maroon">My invites</h1>
        <p className="mt-1 text-ash">Signed in as +91 {user.phone}</p>
        <Link href="/dashboard/new" className={buttonClass("primary", "mt-6 w-full")}>
          <IconPlus size={20} />
          Create new invite
        </Link>
        <div className="mt-6 space-y-3">
          {events.length === 0 && (
            <p className="rounded-2xl border border-dashed border-gold/60 p-6 text-center text-ash">
              No invites yet. Create your first one in 2 minutes.
            </p>
          )}
          {events.map((event) => {
            const config = OCCASION_CONFIG[event.occasion];
            return (
              <Link
                key={event.id}
                href={`/dashboard/${event.id}`}
                className="flex items-center gap-4 rounded-2xl border border-gold/40 bg-white/80 p-4 transition hover:border-gold hover:bg-white active:scale-[0.99]"
              >
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-maroon font-display text-2xl font-semibold text-gold">
                  {event.title.charAt(0)}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-display text-2xl font-semibold text-maroon">{event.title}</span>
                  <span className="block text-sm text-ash">
                    {config.label.en}, {formatEventDate(event.startsAt)}
                  </span>
                </span>
                <IconChevron size={20} className="text-maroon/60" />
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}
