"use client";

import { useEffect, type ReactNode } from "react";

export function Sheet({
  open,
  onClose,
  title,
  closeLabel,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  closeLabel: string;
  children: ReactNode;
}) {
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center" role="dialog" aria-modal="true" aria-label={title}>
      <button className="anim-backdrop absolute inset-0 bg-kohl/55 backdrop-blur-[2px]" onClick={onClose} aria-label={closeLabel} />
      <div className="anim-sheet relative max-h-[92dvh] w-full max-w-md overflow-y-auto rounded-t-[28px] bg-ivory px-5 pt-3 pb-[max(2rem,env(safe-area-inset-bottom))] shadow-2xl sm:rounded-[28px]">
        <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-maroon/20" />
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-3xl font-semibold text-maroon">{title}</h2>
          <button onClick={onClose} className="min-h-12 px-2 text-sm font-semibold text-ash">
            {closeLabel}
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
