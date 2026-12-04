import { z } from "zod";
import { LANGUAGES, OCCASIONS } from "@/lib/db/schema";
import { isValidUpiId } from "@/lib/upi";

const istDateTime = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/, "Pick a date and time")
  .transform((value) => new Date(`${value}:00+05:30`));

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .optional()
    .transform((v) => (v ? v : null));

export const functionInput = z.object({
  name: z.string().trim().min(1).max(60),
  startsAt: z
    .string()
    .optional()
    .transform((v) => (v && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(v) ? new Date(`${v}:00+05:30`) : null)),
  venue: optionalText(200),
});

export const createEventInput = z
  .object({
    occasion: z.enum(OCCASIONS),
    title: z.string().trim().min(2, "Add the names for the invite").max(80),
    hostNames: z.string().trim().min(2, "Add who is inviting").max(80),
    message: optionalText(500),
    startsAt: istDateTime,
    venue: optionalText(200),
    mapUrl: z
      .string()
      .trim()
      .max(500)
      .optional()
      .transform((v) => (v ? v : null))
      .refine((v) => !v || /^https?:\/\//.test(v), "Paste a full Google Maps link"),
    language: z.enum(LANGUAGES),
    functions: z.array(functionInput).max(12),
    shagunEnabled: z.boolean(),
    upiId: optionalText(120),
    upiName: optionalText(60),
    wishlistEnabled: z.boolean(),
  })
  .superRefine((data, ctx) => {
    if (data.shagunEnabled && (!data.upiId || !isValidUpiId(data.upiId))) {
      ctx.addIssue({ code: "custom", path: ["upiId"], message: "Enter a valid UPI ID like name@okhdfcbank" });
    }
  });

export type CreateEventInput = z.input<typeof createEventInput>;
