import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "gold" | "outline" | "ghost";

const VARIANTS: Record<Variant, string> = {
  primary: "bg-maroon text-ivory hover:bg-maroon-deep shadow-sm",
  gold: "bg-gold text-kohl hover:brightness-95 shadow-sm",
  outline: "border border-maroon/30 text-maroon bg-white/60 hover:bg-white",
  ghost: "text-maroon hover:bg-maroon/5",
};

export function buttonClass(variant: Variant = "primary", className?: string) {
  return cn(
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 text-base font-semibold transition active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none",
    VARIANTS[variant],
    className,
  );
}

export function Button({
  variant = "primary",
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return <button className={buttonClass(variant, className)} {...props} />;
}
