"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "danger" | "outline";
type Size = "sm" | "md" | "lg" | "icon";

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-[var(--accent-500)] text-white hover:bg-[var(--accent-600)] active:bg-[var(--accent-700)] shadow-[var(--shadow-sm)]",
  secondary:
    "bg-[var(--surface-hover)] text-[var(--text-primary)] hover:bg-[var(--surface-active)] border border-[var(--border-default)]",
  outline:
    "bg-transparent text-[var(--text-primary)] border border-[var(--border-default)] hover:bg-[var(--surface-hover)]",
  ghost: "bg-transparent text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)]",
  danger: "bg-[var(--priority-p1)] text-white hover:brightness-110",
};

const sizeClasses: Record<Size, string> = {
  sm: "h-7 px-2.5 text-[13px] gap-1.5 rounded-[var(--radius-sm)]",
  md: "h-8 px-3 text-[13px] gap-2 rounded-[var(--radius-sm)]",
  lg: "h-10 px-4 text-[14px] gap-2 rounded-[var(--radius-md)]",
  icon: "h-8 w-8 rounded-[var(--radius-sm)] justify-center",
};

export function Button({
  className,
  variant = "secondary",
  size = "md",
  children,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; size?: Size }) {
  return (
    <button
      className={cn(
        "inline-flex items-center font-medium transition-colors duration-[var(--duration-fast)] ease-[var(--ease-standard)] disabled:opacity-40 disabled:pointer-events-none select-none whitespace-nowrap",
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
