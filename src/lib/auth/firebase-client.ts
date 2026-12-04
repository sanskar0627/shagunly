"use client";

import { initializeApp, getApps } from "firebase/app";
import {
  getAuth,
  RecaptchaVerifier,
  signInWithPhoneNumber,
  type ConfirmationResult,
} from "firebase/auth";

function auth() {
  const app =
    getApps()[0] ??
    initializeApp({
      apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
      authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
      projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
      appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
    });
  const instance = getAuth(app);
  instance.languageCode = "en";
  return instance;
}

let verifier: RecaptchaVerifier | null = null;

export async function sendOtp(e164: string, containerId: string): Promise<ConfirmationResult> {
  const instance = auth();
  verifier ??= new RecaptchaVerifier(instance, containerId, { size: "invisible" });
  return signInWithPhoneNumber(instance, e164, verifier);
}
