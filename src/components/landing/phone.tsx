import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

function StatusBar() {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 z-30 flex h-11 items-center justify-between bg-gradient-to-b from-white via-white/90 to-white/0 px-6 pt-1 text-[12px] font-semibold text-kohl">
      <span className="tabular-nums">9:41</span>
      <span className="flex items-center gap-1">
        <svg width="16" height="10" viewBox="0 0 16 10" aria-hidden>
          <rect x="0" y="6" width="3" height="4" rx="0.8" fill="currentColor" />
          <rect x="4.3" y="4" width="3" height="6" rx="0.8" fill="currentColor" />
          <rect x="8.6" y="2" width="3" height="8" rx="0.8" fill="currentColor" />
          <rect x="12.9" y="0" width="3" height="10" rx="0.8" fill="currentColor" />
        </svg>
        <svg width="22" height="11" viewBox="0 0 22 11" aria-hidden>
          <rect x="0.5" y="0.5" width="18" height="10" rx="3" fill="none" stroke="currentColor" opacity="0.45" />
          <rect x="2" y="2" width="13" height="7" rx="1.6" fill="currentColor" />
          <rect x="19.5" y="3.5" width="1.6" height="4" rx="0.8" fill="currentColor" opacity="0.45" />
        </svg>
      </span>
    </div>
  );
}

export function Phone({
  children,
  bottomBar,
  className,
  label,
  screenClassName,
}: {
  children: ReactNode;
  bottomBar?: ReactNode;
  className?: string;
  label: string;
  screenClassName?: string;
}) {
  return (
    <div
      className={cn(
        "w-[270px] rounded-[46px] bg-[#1b1416] p-[9px] shadow-[0_40px_80px_-30px_rgba(42,11,18,0.45),0_0_0_1px_rgba(0,0,0,0.06)]",
        className,
      )}
    >
      <div className={cn("relative h-[560px] overflow-hidden rounded-[38px] bg-white", screenClassName)}>
        <div className="pointer-events-none absolute top-2.5 left-1/2 z-40 h-[22px] w-[84px] -translate-x-1/2 rounded-full bg-[#1b1416]" />
        <StatusBar />
        <div
          className="no-scrollbar absolute inset-0 overflow-y-auto overscroll-contain pt-11"
          role="region"
          aria-label={label}
          tabIndex={0}
        >
          {children}
          <div className={bottomBar ? "h-24" : "h-8"} />
        </div>
        {bottomBar ? <div className="absolute inset-x-0 bottom-0 z-30">{bottomBar}</div> : null}
        <div className="pointer-events-none absolute bottom-1.5 left-1/2 z-40 h-[4px] w-[96px] -translate-x-1/2 rounded-full bg-kohl/80" />
      </div>
    </div>
  );
}
