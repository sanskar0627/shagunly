"use client";

import { useState } from "react";
import { Button, buttonClass } from "@/components/ui/button";

export function ShareCard({ url, message }: { url: string; message: string }) {
  const [copied, setCopied] = useState(false);
  const whatsapp = `https://wa.me/?text=${encodeURIComponent(message)}`;

  async function copy() {
    await navigator.clipboard.writeText(url).catch(() => undefined);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  async function share() {
    if (navigator.share) {
      await navigator.share({ text: message }).catch(() => undefined);
    } else {
      await copy();
    }
  }

  return (
    <section className="rounded-3xl bg-maroon p-5 text-ivory shadow-lg">
      <p className="text-sm font-semibold tracking-wide text-gold uppercase">Your invite link</p>
      <p className="mt-2 truncate font-mono text-base">{url.replace(/^https?:\/\//, "")}</p>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <a href={whatsapp} target="_blank" rel="noreferrer" className={buttonClass("gold", "col-span-2 text-lg")}>
          Share on WhatsApp
        </a>
        <Button variant="outline" className="border-ivory/40 bg-transparent text-ivory hover:bg-white/10" onClick={copy}>
          {copied ? "Copied ✓" : "Copy link"}
        </Button>
        <Button variant="outline" className="border-ivory/40 bg-transparent text-ivory hover:bg-white/10" onClick={share}>
          More apps
        </Button>
      </div>
    </section>
  );
}
