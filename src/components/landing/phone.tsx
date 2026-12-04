import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Phone({ children, className, label }: { children: ReactNode; className?: string; label: string }) {
  return (
    <div
      className={cn(
        "w-[270px] rounded-[46px] bg-[#1b1416] p-[9px] shadow-[0_40px_80px_-30px_rgba(42,11,18,0.45),0_0_0_1px_rgba(0,0,0,0.06)]",
        className,
      )}
    >
      <div className="relative h-[560px] overflow-hidden rounded-[38px] bg-stone">
        <div className="pointer-events-none absolute top-2.5 left-1/2 z-30 h-[22px] w-[84px] -translate-x-1/2 rounded-full bg-[#1b1416]" />
        <div
          className="no-scrollbar absolute inset-0 overflow-y-auto overscroll-contain"
          role="region"
          aria-label={label}
          tabIndex={0}
        >
          {children}
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-14 bg-gradient-to-t from-stone to-transparent" />
      </div>
    </div>
  );
}
