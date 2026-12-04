import "server-only";
import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";
import { db, schema } from "@/lib/db";
import { readHostSession } from "./session";

export async function getCurrentUser() {
  const { userId } = await readHostSession();
  if (!userId) return null;
  const user = await db.query.users.findFirst({ where: eq(schema.users.id, userId) });
  return user ?? null;
}

export async function requireUser() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  return user;
}
