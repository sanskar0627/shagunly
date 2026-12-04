"use server";

import { redirect } from "next/navigation";
import { db, schema } from "@/lib/db";
import { firebaseConfigured, verifyFirebasePhoneToken } from "@/lib/auth/firebase-token";
import { clearHostSession, writeHostSession } from "@/lib/auth/session";
import { normalizeIndianPhone } from "@/lib/phone";

export type LoginResult = { error: string } | undefined;

async function signInPhone(local: string, next: string) {
  const [user] = await db
    .insert(schema.users)
    .values({ phone: local })
    .onConflictDoUpdate({ target: schema.users.phone, set: { phone: local } })
    .returning();
  await writeHostSession({ userId: user.id });
  redirect(next.startsWith("/") && !next.startsWith("//") ? next : "/dashboard");
}

export async function signInWithFirebase(idToken: string, next: string): Promise<LoginResult> {
  let local: string | null;
  try {
    local = normalizeIndianPhone(await verifyFirebasePhoneToken(idToken));
  } catch {
    return { error: "Could not verify the OTP. Please try again." };
  }
  if (!local) return { error: "Only Indian mobile numbers are supported right now." };
  await signInPhone(local, next);
}

export async function signInWithDevOtp(phone: string, code: string, next: string): Promise<LoginResult> {
  if (process.env.NODE_ENV === "production" || firebaseConfigured()) {
    return { error: "Dev login is disabled." };
  }
  const local = normalizeIndianPhone(phone);
  if (!local) return { error: "Enter a valid 10 digit mobile number." };
  if (code !== "123456") return { error: "Wrong OTP. In dev mode the OTP is 123456." };
  await signInPhone(local, next);
}

export async function signOut() {
  await clearHostSession();
  redirect("/");
}
