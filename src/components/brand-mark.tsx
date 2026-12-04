import { SHA_PATH, shaTransform } from "@/lib/brand-mark";
import { cn } from "@/lib/cn";

export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={cn("size-8", className)} aria-hidden>
      <rect width="64" height="64" rx="16" fill="#5E0F22" />
      <path d={SHA_PATH} transform={shaTransform(64, 40)} fill="#E0B15A" />
    </svg>
  );
}
