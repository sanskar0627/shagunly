import { BrandMark } from "@/components/brand-mark";
import { cn } from "@/lib/cn";

export function Coin({ className }: { className?: string }) {
  return <BrandMark className={className} />;
}

export function Logo({ className, tone = "maroon" }: { className?: string; tone?: "maroon" | "ivory" }) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <BrandMark />
      <span className={cn("text-[21px] font-bold tracking-[-0.03em]", tone === "maroon" ? "text-kohl" : "text-ivory")}>
        Shagunly
      </span>
    </span>
  );
}
