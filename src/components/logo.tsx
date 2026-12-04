import { cn } from "@/lib/cn";

export function Coin({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={cn("size-8", className)} aria-hidden>
      <circle cx="24" cy="24" r="22" fill="#E0B15A" />
      <circle cx="24" cy="24" r="17" fill="none" stroke="#5E0F22" strokeWidth="1.5" />
      <path
        d="M24 12c3 4 6 6.5 6 10.5a6 6 0 0 1-12 0c0-4 3-6.5 6-10.5Z"
        fill="#5E0F22"
      />
      <rect x="22.5" y="29" width="3" height="7" rx="1.5" fill="#5E0F22" />
    </svg>
  );
}

export function Logo({ className, tone = "maroon" }: { className?: string; tone?: "maroon" | "ivory" }) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <Coin />
      <span
        className={cn(
          "font-display text-2xl font-semibold tracking-wide",
          tone === "maroon" ? "text-maroon" : "text-ivory",
        )}
      >
        Shagunly
      </span>
    </span>
  );
}
