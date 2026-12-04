"use client";

import { use, useRef, useState, useTransition } from "react";
import type { ConfirmationResult } from "firebase/auth";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/field";
import { normalizeIndianPhone, toE164 } from "@/lib/phone";
import { signInWithDevOtp, signInWithFirebase } from "./actions";

export function LoginForm({
  searchParams,
  firebaseEnabled,
}: {
  searchParams: Promise<{ next?: string }>;
  firebaseEnabled: boolean;
}) {
  const { next = "/dashboard" } = use(searchParams);
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [error, setError] = useState<string>();
  const [pending, startTransition] = useTransition();
  const confirmation = useRef<ConfirmationResult | null>(null);

  function requestOtp() {
    setError(undefined);
    const local = normalizeIndianPhone(phone);
    if (!local) return setError("Enter a valid 10 digit mobile number.");
    if (!firebaseEnabled) return setStep("otp");
    startTransition(async () => {
      try {
        const { sendOtp } = await import("@/lib/auth/firebase-client");
        confirmation.current = await sendOtp(toE164(local), "recaptcha");
        setStep("otp");
      } catch {
        setError("Could not send OTP. Check the number and try again.");
      }
    });
  }

  function verifyOtp() {
    setError(undefined);
    if (!/^\d{6}$/.test(code)) return setError("Enter the 6 digit OTP.");
    startTransition(async () => {
      if (!firebaseEnabled) {
        try {
          const result = await signInWithDevOtp(phone, code, next);
          if (result) setError(result.error);
        } catch {
          setError("Could not reach the server. Check your connection and try again.");
        }
        return;
      }
      try {
        const credential = await confirmation.current?.confirm(code);
        const token = await credential?.user.getIdToken();
        if (!token) return setError("Wrong OTP. Please try again.");
        const result = await signInWithFirebase(token, next);
        if (result) setError(result.error);
      } catch {
        setError("Wrong OTP. Please try again.");
      }
    });
  }

  return (
    <div className="space-y-5">
      {step === "phone" ? (
        <>
          <Field label="Mobile number" error={error}>
            <div className="flex gap-2">
              <span className="inline-flex min-h-12 items-center rounded-xl border border-maroon/20 bg-ivory-deep px-3 font-semibold text-kohl/70">
                +91
              </span>
              <Input
                inputMode="numeric"
                autoComplete="tel-national"
                placeholder="98765 43210"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && requestOtp()}
                autoFocus
              />
            </div>
          </Field>
          <Button className="w-full" onClick={requestOtp} disabled={pending}>
            {pending ? "Sending OTP…" : "Get OTP"}
          </Button>
        </>
      ) : (
        <>
          <Field
            label={`OTP sent to +91 ${normalizeIndianPhone(phone)}`}
            error={error}
            hint={firebaseEnabled ? undefined : "Dev mode: the OTP is 123456"}
          >
            <Input
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={6}
              placeholder="6 digit OTP"
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
              onKeyDown={(e) => e.key === "Enter" && verifyOtp()}
              autoFocus
              className="tracking-[0.4em] text-center text-lg"
            />
          </Field>
          <Button className="w-full" onClick={verifyOtp} disabled={pending}>
            {pending ? "Verifying…" : "Verify and continue"}
          </Button>
          <Button variant="ghost" className="w-full" onClick={() => setStep("phone")}>
            Change number
          </Button>
        </>
      )}
      <div id="recaptcha" />
    </div>
  );
}
