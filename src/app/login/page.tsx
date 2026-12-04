import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { IconCheck } from "@/components/icons";
import { Logo } from "@/components/logo";
import { firebaseConfigured } from "@/lib/auth/firebase-token";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  return (
    <main className="velvet flex min-h-dvh flex-col lg:flex-row">
      <section className="px-6 pt-8 pb-10 text-ivory lg:flex lg:w-1/2 lg:flex-col lg:justify-between lg:p-14">
        <Link href="/" aria-label="Shagunly home">
          <Logo tone="ivory" />
        </Link>
        <div className="mt-10 hidden lg:block">
          <h1 className="font-display text-6xl leading-[1.02] font-semibold">Welcome to the family register.</h1>
          <ul className="mt-8 space-y-3 text-lg text-ivory/75">
            {["Your invites, RSVPs and blessings in one place", "Every shagun recorded, UPI and cash", "Free for families"].map((t) => (
              <li key={t} className="flex items-center gap-3">
                <IconCheck size={18} className="text-gold" />
                {t}
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-10 hidden font-hindi text-xl text-gold-soft lg:block">आपका आशीर्वाद ही सबसे बड़ा तोहफ़ा है।</p>
      </section>
      <section className="flex flex-1 items-start justify-center rounded-t-[32px] bg-ivory px-5 pt-10 pb-16 lg:items-center lg:rounded-none lg:rounded-l-[40px]">
        <div className="anim-unfold w-full max-w-sm">
          <h2 className="font-display text-4xl font-semibold text-maroon">Sign in</h2>
          <p className="mt-2 mb-8 text-ash">Use your mobile number. We will send a 6 digit code.</p>
          <Suspense fallback={<div className="h-40" />}>
            <LoginForm searchParams={searchParams} firebaseEnabled={firebaseConfigured()} />
          </Suspense>
          <p className="mt-8 text-sm text-ash">Guests never need to sign in. Only the family hosting the event does.</p>
        </div>
      </section>
    </main>
  );
}
