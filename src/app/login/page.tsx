import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Logo } from "@/components/logo";
import { Card } from "@/components/ui/card";
import { firebaseConfigured } from "@/lib/auth/firebase-token";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  return (
    <main className="paper flex min-h-dvh flex-col items-center px-5 py-10">
      <Link href="/">
        <Logo />
      </Link>
      <Card className="mt-10 w-full max-w-sm">
        <h1 className="font-display text-3xl font-semibold text-maroon">Welcome</h1>
        <p className="mt-1 mb-6 text-ash">Sign in with your mobile number to create and manage invites.</p>
        <Suspense fallback={<div className="h-40" />}>
          <LoginForm
            searchParams={searchParams}
            firebaseEnabled={firebaseConfigured()}
          />
        </Suspense>
      </Card>
    </main>
  );
}
