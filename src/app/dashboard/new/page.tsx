import type { Metadata } from "next";
import Link from "next/link";
import { IconArrowLeft } from "@/components/icons";
import { requireUser } from "@/lib/auth/current-user";
import { CreateEventForm } from "./create-event-form";

export const metadata: Metadata = { title: "New invite" };
export const instant = false;

export default async function NewEventPage() {
  await requireUser();
  return (
    <main className="paper min-h-dvh">
      <div className="mx-auto max-w-xl px-5 pt-6 pb-2">
        <Link href="/dashboard" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-maroon">
          <IconArrowLeft size={18} />
          My invites
        </Link>
        <h1 className="mt-3 font-display text-4xl font-semibold text-maroon">New invite</h1>
        <p className="mt-1 text-ash">Takes about 2 minutes.</p>
      </div>
      <div className="mx-auto max-w-xl px-5 pb-6">
        <CreateEventForm />
      </div>
    </main>
  );
}
