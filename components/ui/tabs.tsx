"use client";

import * as RadixTabs from "@radix-ui/react-tabs";
import { cn } from "@/lib/utils";

export const Tabs = RadixTabs.Root;

export function TabsList({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <RadixTabs.List className={cn("flex items-center gap-1 border-b border-[var(--border-subtle)]", className)}>
      {children}
    </RadixTabs.List>
  );
}

export function TabsTrigger({ className, children, value }: { className?: string; children: React.ReactNode; value: string }) {
  return (
    <RadixTabs.Trigger
      value={value}
      className={cn(
        "relative px-3 py-2 text-[13px] font-medium text-[var(--text-tertiary)] transition-colors data-[state=active]:text-[var(--text-primary)] hover:text-[var(--text-primary)]",
        "data-[state=active]:after:absolute data-[state=active]:after:bottom-[-1px] data-[state=active]:after:left-0 data-[state=active]:after:right-0 data-[state=active]:after:h-[2px] data-[state=active]:after:bg-[var(--accent-500)] data-[state=active]:after:rounded-full",
        className,
      )}
    >
      {children}
    </RadixTabs.Trigger>
  );
}

export const TabsContent = RadixTabs.Content;
