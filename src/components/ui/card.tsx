import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("rounded-2xl border border-gold/40 bg-white/80 p-5 shadow-[0_1px_0_rgba(224,177,90,0.4)]", className)}
      {...props}
    />
  );
}
