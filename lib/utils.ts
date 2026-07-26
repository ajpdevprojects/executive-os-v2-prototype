import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(d: Date | null): string {
  if (!d) return "—";
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export function formatDateTime(d: Date | null): string {
  if (!d) return "—";
  return d.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export function formatRelative(d: Date | null, now = new Date()): string {
  if (!d) return "—";
  const diffMs = d.getTime() - now.getTime();
  const diffMin = Math.round(diffMs / 60000);
  const diffHr = Math.round(diffMin / 60);
  const diffDay = Math.round(diffHr / 24);
  if (Math.abs(diffMin) < 60) return diffMin === 0 ? "now" : diffMin > 0 ? `in ${diffMin}m` : `${-diffMin}m ago`;
  if (Math.abs(diffHr) < 24) return diffHr > 0 ? `in ${diffHr}h` : `${-diffHr}h ago`;
  if (Math.abs(diffDay) <= 7) return diffDay > 0 ? `in ${diffDay}d` : `${-diffDay}d ago`;
  return formatDate(d);
}

export function initials(name: string): string {
  return name
    .split(" ")
    .map((p) => p[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}
