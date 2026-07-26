import type { LucideIcon } from "lucide-react";

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
}: {
  icon: LucideIcon;
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16 text-center animate-fade-in">
      <div className="flex h-11 w-11 items-center justify-center rounded-[var(--radius-lg)] bg-[var(--surface-hover)] text-[var(--text-tertiary)]">
        <Icon size={20} strokeWidth={1.75} />
      </div>
      <div className="space-y-1">
        <p className="text-[13px] font-medium text-[var(--text-primary)]">{title}</p>
        {description && <p className="text-[12px] text-[var(--text-tertiary)] max-w-xs">{description}</p>}
      </div>
      {action}
    </div>
  );
}

export function Skeleton({ className = "h-4 w-full" }: { className?: string }) {
  return <div className={`animate-pulse rounded-[var(--radius-xs)] bg-[var(--surface-hover)] ${className}`} />;
}
