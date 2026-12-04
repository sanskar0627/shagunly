const FAQS = [
  {
    q: "Is it free?",
    a: "Yes. Creating an invite, collecting RSVPs, blessings and shagun is free. Premium designs and extras will come later as a small one-time price per event.",
  },
  {
    q: "Do my guests need to install an app?",
    a: "No. They tap the link in WhatsApp and the invite opens in their browser. No sign up, no password. It works on any Android phone or iPhone.",
  },
  {
    q: "Is my money safe? Does Shagunly hold it?",
    a: "Shagunly never touches your money. When a guest gives shagun, their own UPI app (GPay, PhonePe, Paytm) pays your UPI ID directly. We only keep the record of who gave what, which you confirm.",
  },
  {
    q: "Will guests feel we are asking for money?",
    a: "No. The shagun option only appears after a guest RSVPs, in gentle words: your blessings are the greatest gift. Guests can bless you without paying anything.",
  },
  {
    q: "Who can see how much someone gave?",
    a: "Only you. Amounts are never shown to other guests.",
  },
  {
    q: "What about cash envelopes at the venue?",
    a: "Add them in your dashboard in a few seconds. They go into the same register as UPI shagun, so your lena-dena record is complete.",
  },
  {
    q: "Can I use it for a prayer meet?",
    a: "Yes. Prayer meet invites use a quiet grey theme with no shagun, wishlist or celebration. Guests can share a prayer or a memory for the family.",
  },
];

export function Faq() {
  return (
    <div className="divide-y divide-maroon/10 border-y border-maroon/10">
      {FAQS.map((item) => (
        <details key={item.q} className="group py-1">
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-3 text-lg font-semibold text-kohl [&::-webkit-details-marker]:hidden">
            {item.q}
            <span className="relative size-4 shrink-0 text-maroon" aria-hidden>
              <span className="absolute inset-x-0 top-1/2 h-[1.5px] -translate-y-1/2 bg-current" />
              <span className="absolute inset-y-0 left-1/2 w-[1.5px] -translate-x-1/2 bg-current transition-transform duration-300 group-open:rotate-90 group-open:opacity-0" />
            </span>
          </summary>
          <p className="max-w-2xl pb-6 leading-relaxed text-kohl/70">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
