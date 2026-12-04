import "server-only";
import { io } from "next/cache";
import { cookies } from "next/headers";
import { sealData, unsealData } from "iron-session";

const HOST_COOKIE = "shagunly_session";
const GUEST_COOKIE = "shagunly_guest";
const HOST_TTL = 60 * 60 * 24 * 60;
const GUEST_TTL = 60 * 60 * 24 * 365;

function password() {
  const value = process.env.SESSION_PASSWORD;
  if (!value || value.length < 32) throw new Error("SESSION_PASSWORD must be at least 32 characters");
  return value;
}

const cookieOptions = (maxAge: number) => ({
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
  maxAge,
});

export type HostSession = { userId?: string };
export type GuestSession = Record<string, string>;

export async function readHostSession(): Promise<HostSession> {
  const raw = (await cookies()).get(HOST_COOKIE)?.value;
  if (!raw) return {};
  await io();
  return unsealData<HostSession>(raw, { password: password(), ttl: HOST_TTL }).catch(() => ({}));
}

export async function writeHostSession(session: HostSession) {
  const sealed = await sealData(session, { password: password(), ttl: HOST_TTL });
  (await cookies()).set(HOST_COOKIE, sealed, cookieOptions(HOST_TTL));
}

export async function clearHostSession() {
  (await cookies()).delete(HOST_COOKIE);
}

export async function readGuestSession(): Promise<GuestSession> {
  const raw = (await cookies()).get(GUEST_COOKIE)?.value;
  if (!raw) return {};
  await io();
  return unsealData<GuestSession>(raw, { password: password(), ttl: GUEST_TTL }).catch(() => ({}));
}

export async function rememberGuest(eventId: string, guestId: string) {
  const current = await readGuestSession();
  const entries = Object.entries({ ...current, [eventId]: guestId }).slice(-20);
  const sealed = await sealData(Object.fromEntries(entries), { password: password(), ttl: GUEST_TTL });
  (await cookies()).set(GUEST_COOKIE, sealed, cookieOptions(GUEST_TTL));
}
