"use client";

import { useState } from "react";
import { IconCheck, IconCopy, IconShare, IconWhatsApp } from "@/components/icons";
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
    <section className="velvet rounded-3xl p-5 text-ivory shadow-lg">
      <p className="text-sm text-gold-soft">Your invite link</p>
      <p className="mt-1 truncate font-display text-2xl font-semibold">{url.replace(/^https?:\/\//, "")}</p>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <a href={whatsapp} target="_blank" rel="noreferrer" className={buttonClass("gold", "col-span-2 text-lg")}>
          <IconWhatsApp size={20} />
          Share on WhatsApp
        </a>
        <Button variant="inverse" onClick={copy}>
          {copied ? <IconCheck size={18} /> : <IconCopy size={18} />}
          {copied ? "Copied" : "Copy link"}
        </Button>
        <Button variant="inverse" onClick={share}>
          <IconShare size={18} />
          More apps
        </Button>
      </div>
    </section>
  );
}
