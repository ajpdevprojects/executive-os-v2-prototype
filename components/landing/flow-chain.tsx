import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function FlowChain({ items, className }: { items: string[]; className?: string }) {
  return (
    <ol className={cn("flex flex-wrap items-center gap-x-1.5 gap-y-3", className)}>
      {items.map((item, i) => (
        <li key={item} className="flex items-center gap-1.5">
          <span className="inline-flex items-center rounded-[var(--radius-full)] border border-[var(--border-default)] bg-[var(--surface-raised)] px-3.5 py-1.5 text-[13px] font-medium text-[var(--text-secondary)] whitespace-nowrap">
            {item}
          </span>
          {i < items.length - 1 && (
            <ChevronRight size={14} className="shrink-0 text-[var(--text-disabled)]" aria-hidden="true" />
          )}
        </li>
      ))}
    </ol>
  );
}
