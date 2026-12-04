import { cn } from "@/lib/cn";

export function Coin({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "inline-flex size-8 items-center justify-center rounded-[10px] bg-maroon font-hindi text-[19px] leading-none font-bold text-gold",
        className,
      )}
    >
      <span className="translate-y-[1px]">श</span>
    </span>
  );
}

export function Logo({ className, tone = "maroon" }: { className?: string; tone?: "maroon" | "ivory" }) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <Coin />
      <span className={cn("text-[21px] font-bold tracking-[-0.03em]", tone === "maroon" ? "text-kohl" : "text-ivory")}>
        Shagunly
      </span>
    </span>
  );
}
